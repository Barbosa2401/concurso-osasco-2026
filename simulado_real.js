/**
 * Módulo: Simulado Cronometrado Estilo Prova Real (Avança SP) + Caderno de Erros
 * - Analista de Sistema e Suporte: 50 questões estratificadas (3h30min)
 * - Programador de Computador: 40 questões estratificadas (3h00min)
 * - Sorteio aleatório sem repetição por disciplina + embaralhamento de alternativas (A-E)
 * - Persistência automática de questões erradas em localStorage para revisão direcionada
 */
(function () {
  "use strict";

  const STORAGE_WRONG_KEY = "osasco_avancasp_wrong_ids_v1";
  const STORAGE_HISTORY_KEY = "osasco_avancasp_exam_history_v1";

  // Distribuição estratificada fiel ao peso do edital da Câmara Municipal de Osasco
  const EXAM_BLUEPRINTS = {
    ANALISTA: {
      cargo: "ANALISTA",
      title: "Prova Real — Analista de Sistema e Suporte",
      subtitle: "50 questões inéditas • Distribuição proporcional ao edital Avança SP • 3h30min",
      totalQuestions: 50,
      durationSeconds: 3 * 3600 + 30 * 60, // 03:30:00
      distribution: [
        { subjectId: "portugues", count: 15, label: "Língua Portuguesa" },
        { subjectId: "matematica_rlm", count: 10, label: "Matemática e RLM" },
        { subjectId: "especificos_comuns", count: 13, label: "Conhecimentos Específicos (Base)" },
        { subjectId: "especificos_analista", count: 12, label: "Específicos Analista" }
      ]
    },
    PROGRAMADOR: {
      cargo: "PROGRAMADOR",
      title: "Prova Real — Programador de Computador",
      subtitle: "40 questões inéditas • Distribuição proporcional ao edital Avança SP • 3h00min",
      totalQuestions: 40,
      durationSeconds: 3 * 3600, // 03:00:00
      distribution: [
        { subjectId: "portugues", count: 10, label: "Língua Portuguesa" },
        { subjectId: "matematica_rlm", count: 10, label: "Matemática e RLM" },
        { subjectId: "especificos_comuns", count: 8, label: "Conhecimentos Específicos (Base)" },
        { subjectId: "especificos_programador", count: 12, label: "Específicos Programador" }
      ]
    }
  };

  // Estado da sessão atual
  const state = {
    mode: null, // "EXAM" | "REVIEW_WRONG"
    cargo: "ANALISTA",
    blueprint: null,
    questions: [], // Lista preparada com alternativas embaralhadas
    answers: {}, // { index: optionIndex }
    flagged: {}, // { index: true } (marcar para revisar antes de entregar)
    currentIndex: 0,
    secondsLeft: 0,
    timerId: null,
    finished: false,
    filterResult: "ALL" // "ALL" | "WRONG" | "CORRECT" | "BLANK"
  };

  // ===========================================================================
  // UTILITÁRIOS DE BANCO DE QUESTÕES E SORTEIO
  // ===========================================================================
  function getAllQuestions() {
    if (!window.OSASCO_DB) return [];
    if (Array.isArray(window.OSASCO_DB.questions)) {
      return window.OSASCO_DB.questions;
    }
    if (typeof window.OSASCO_DB.getQuestions === "function") {
      return window.OSASCO_DB.getQuestions();
    }
    return [];
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Embaralha as 5 alternativas (A-E) mantendo alinhadas explicações e gabarito
  function prepareQuestionInstance(q) {
    const indices = q.options.map((_, idx) => idx);
    const shuffledIndices = shuffleArray(indices);
    return {
      ...q,
      shuffledOptions: shuffledIndices.map((origIdx) => q.options[origIdx]),
      shuffledExplanations: shuffledIndices.map((origIdx) =>
        q.explanations ? q.explanations[origIdx] : ""
      ),
      shuffledAnswerIndex: shuffledIndices.indexOf(q.answerIndex)
    };
  }

  function buildStratifiedExam(cargoKey) {
    const bp = EXAM_BLUEPRINTS[cargoKey];
    const pool = getAllQuestions();
    const selected = [];
    const usedIds = new Set();

    bp.distribution.forEach((slot) => {
      const candidates = pool.filter(
        (q) =>
          q.subjectId === slot.subjectId &&
          (q.cargo === "AMBOS" || q.cargo === bp.cargo) &&
          !usedIds.has(q.id)
      );
      const picked = shuffleArray(candidates).slice(0, slot.count);
      picked.forEach((q) => {
        usedIds.add(q.id);
        selected.push(prepareQuestionInstance(q));
      });
    });

    // Caso alguma disciplina tenha menos questões que o slot, completa com elegíveis do cargo
    if (selected.length < bp.totalQuestions) {
      const fallback = shuffleArray(
        pool.filter(
          (q) =>
            (q.cargo === "AMBOS" || q.cargo === bp.cargo) && !usedIds.has(q.id)
        )
      ).slice(0, bp.totalQuestions - selected.length);
      fallback.forEach((q) => {
        usedIds.add(q.id);
        selected.push(prepareQuestionInstance(q));
      });
    }

    return selected;
  }

  // ===========================================================================
  // PERSISTÊNCIA DE QUESTÕES ERRADAS (CADERNO DE ERROS)
  // ===========================================================================
  function getWrongIds() {
    try {
      const raw = localStorage.getItem(STORAGE_WRONG_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveWrongIds(ids) {
    try {
      localStorage.setItem(STORAGE_WRONG_KEY, JSON.stringify(Array.from(new Set(ids))));
    } catch (e) {
      // Ignora falha de quota
    }
  }

  function addWrongQuestion(questionId) {
    const current = new Set(getWrongIds());
    current.add(questionId);
    saveWrongIds(Array.from(current));
    updateLauncherBadges();
  }

  function removeWrongQuestion(questionId) {
    const current = new Set(getWrongIds());
    if (current.has(questionId)) {
      current.delete(questionId);
      saveWrongIds(Array.from(current));
      updateLauncherBadges();
    }
  }

  function saveExamHistory(summary) {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(summary);
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list.slice(0, 15)));
    } catch (e) {
      // Ignora
    }
  }

  // ===========================================================================
  // CONTROLE DE CRONÔMETRO E FLUXO DA PROVA
  // ===========================================================================
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, totalSeconds);
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function startRealExam(cargoKey) {
    stopTimer();
    const bp = EXAM_BLUEPRINTS[cargoKey];
    const questions = buildStratifiedExam(cargoKey);

    if (!questions.length) {
      alert("Nenhuma questão carregada no banco de dados. Verifique os scripts em index.html.");
      return;
    }

    state.mode = "EXAM";
    state.cargo = cargoKey;
    state.blueprint = bp;
    state.questions = questions;
    state.answers = {};
    state.flagged = {};
    state.currentIndex = 0;
    state.secondsLeft = bp.durationSeconds;
    state.finished = false;
    state.filterResult = "ALL";

    renderWorkspace();

    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      const clockEl = document.getElementById("sr-clock-value");
      if (clockEl) {
        clockEl.textContent = formatTime(state.secondsLeft);
        if (state.secondsLeft <= 600) {
          clockEl.classList.add("sr-clock-danger");
        }
      }
      if (state.secondsLeft <= 0) {
        finishExam(true);
      }
    }, 1000);
  }

  function startWrongReview(cargoFilter) {
    stopTimer();
    const wrongIds = new Set(getWrongIds());
    const pool = getAllQuestions().filter((q) => {
      if (!wrongIds.has(q.id)) return false;
      if (cargoFilter && cargoFilter !== "ALL") {
        return q.cargo === "AMBOS" || q.cargo === cargoFilter;
      }
      return true;
    });

    if (!pool.length) {
      alert("Parabéns! Você não possui questões erradas pendentes neste filtro.");
      return;
    }

    state.mode = "REVIEW_WRONG";
    state.cargo = cargoFilter || "ALL";
    state.blueprint = {
      title: "Caderno de Revisão — Questões Erradas",
      subtitle: `${pool.length} questão(ões) errada(s) anteriormente • Acerte para remover da lista de erros`,
      totalQuestions: pool.length
    };
    state.questions = shuffleArray(pool).map(prepareQuestionInstance);
    state.answers = {};
    state.flagged = {};
    state.currentIndex = 0;
    state.secondsLeft = 0;
    state.finished = false;
    state.filterResult = "ALL";

    renderWorkspace();
  }

  function finishExam(byTimeout) {
    if (state.finished) return;
    stopTimer();
    state.finished = true;

    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    state.questions.forEach((q, idx) => {
      const chosen = state.answers[idx];
      if (chosen === undefined) {
        blankCount += 1;
        // Em prova real, questão deixada em branco também vai para revisão
        addWrongQuestion(q.id);
      } else if (chosen === q.shuffledAnswerIndex) {
        correctCount += 1;
        // Se estava no caderno de erros e acertou agora, limpa do caderno
        removeWrongQuestion(q.id);
      } else {
        wrongCount += 1;
        addWrongQuestion(q.id);
      }
    });

    if (state.mode === "EXAM") {
      const pct = Math.round((correctCount / state.questions.length) * 100);
      saveExamHistory({
        date: new Date().toLocaleString("pt-BR"),
        cargo: state.cargo,
        total: state.questions.length,
        correct: correctCount,
        wrong: wrongCount,
        blank: blankCount,
        percent: pct,
        timeout: Boolean(byTimeout)
      });
    }

    renderWorkspace();
  }

  // ===========================================================================
  // ESTILOS E INTERFACE (DARK MODE GLASSMORPHISM INTEGRADO)
  // ===========================================================================
  function injectStyles() {
    if (document.getElementById("simulado-real-styles")) return;
    const style = document.createElement("style");
    style.id = "simulado-real-styles";
    style.textContent = `
      .sr-launcher-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        margin: 16px 0 22px 0;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.78);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(148, 163, 184, 0.22);
        color: #f8fafc;
      }
      .sr-launcher-info h3 {
        margin: 0 0 4px 0;
        font-size: 1.05rem;
        font-weight: 700;
        color: #f8fafc;
      }
      .sr-launcher-info p {
        margin: 0;
        font-size: 0.86rem;
        color: #94a3b8;
      }
      .sr-launcher-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .sr-btn {
        cursor: pointer;
        border: 1px solid rgba(148, 163, 184, 0.28);
        border-radius: 10px;
        padding: 10px 15px;
        font-size: 0.88rem;
        font-weight: 600;
        transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: #f8fafc;
        background: rgba(30, 41, 59, 0.85);
      }
      .sr-btn:hover {
        transform: translateY(-1px);
        border-color: #38bdf8;
      }
      .sr-btn-analista {
        background: linear-gradient(135deg, #0284c7, #2563eb);
        border-color: rgba(56, 189, 248, 0.45);
      }
      .sr-btn-programador {
        background: linear-gradient(135deg, #059669, #0d9488);
        border-color: rgba(52, 211, 153, 0.45);
      }
      .sr-btn-wrong {
        background: linear-gradient(135deg, #b91c1c, #dc2626);
        border-color: rgba(248, 113, 113, 0.45);
      }
      .sr-badge {
        background: rgba(15, 23, 42, 0.75);
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 700;
      }
      #sr-workspace {
        margin: 18px 0 32px 0;
        padding: 22px;
        border-radius: 16px;
        background: rgba(15, 23, 42, 0.9);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(56, 189, 248, 0.28);
        color: #f1f5f9;
      }
      .sr-topbar {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 14px;
        padding-bottom: 16px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.2);
        margin-bottom: 18px;
      }
      .sr-clock-box {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 14px;
        border-radius: 10px;
        background: rgba(30, 41, 59, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.25);
        font-family: monospace;
        font-size: 1.15rem;
        font-weight: 700;
      }
      .sr-clock-danger {
        color: #f87171;
        animation: srPulse 1s infinite;
      }
      @keyframes srPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.55; }
      }
      .sr-layout {
        display: grid;
        grid-template-columns: 1fr 270px;
        gap: 20px;
      }
      @media (max-width: 900px) {
        .sr-layout {
          grid-template-columns: 1fr;
        }
      }
      .sr-question-card {
        background: rgba(30, 41, 59, 0.65);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 14px;
        padding: 20px;
      }
      .sr-q-meta {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 0.82rem;
        color: #94a3b8;
      }
      .sr-q-tag {
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
        padding: 3px 10px;
        border-radius: 999px;
        font-weight: 600;
      }
      .sr-q-stem {
        font-size: 1rem;
        line-height: 1.6;
        white-space: pre-line;
        margin-bottom: 18px;
        color: #f8fafc;
      }
      .sr-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .sr-option {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 10px;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.22);
        cursor: pointer;
        text-align: left;
        color: #e2e8f0;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .sr-option:hover {
        border-color: #38bdf8;
        background: rgba(30, 41, 59, 0.95);
      }
      .sr-option.selected {
        border-color: #38bdf8;
        background: rgba(2, 132, 199, 0.25);
      }
      .sr-option.correct {
        border-color: #22c55e;
        background: rgba(34, 197, 94, 0.2);
      }
      .sr-option.wrong {
        border-color: #ef4444;
        background: rgba(239, 68, 68, 0.2);
      }
      .sr-opt-letter {
        min-width: 28px;
        height: 28px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.85rem;
        background: rgba(148, 163, 184, 0.18);
      }
      .sr-opt-explanation {
        margin-top: 6px;
        font-size: 0.83rem;
        color: #cbd5e1;
        line-height: 1.45;
      }
      .sr-nav-footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 10px;
        margin-top: 18px;
      }
      .sr-grid-panel {
        background: rgba(30, 41, 59, 0.65);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 14px;
        padding: 16px;
      }
      .sr-grid-panel h4 {
        margin: 0 0 10px 0;
        font-size: 0.92rem;
        color: #cbd5e1;
      }
      .sr-bubble-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }
      .sr-bubble {
        padding: 7px 0;
        border-radius: 8px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(15, 23, 42, 0.75);
        color: #cbd5e1;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
        position: relative;
      }
      .sr-bubble.active {
        outline: 2px solid #38bdf8;
      }
      .sr-bubble.answered {
        background: rgba(2, 132, 199, 0.35);
        border-color: #38bdf8;
        color: #fff;
      }
      .sr-bubble.flagged::after {
        content: "";
        position: absolute;
        top: 2px;
        right: 2px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #f59e0b;
      }
      .sr-bubble.res-ok {
        background: rgba(34, 197, 94, 0.3);
        border-color: #22c55e;
      }
      .sr-bubble.res-err {
        background: rgba(239, 68, 68, 0.32);
        border-color: #ef4444;
      }
      .sr-summary-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 12px;
        margin-bottom: 18px;
      }
      .sr-stat-card {
        padding: 14px;
        border-radius: 12px;
        background: rgba(30, 41, 59, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.2);
        text-align: center;
      }
      .sr-stat-card strong {
        display: block;
        font-size: 1.45rem;
        margin-bottom: 4px;
      }
      .sr-filter-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 16px;
      }
    `;
    document.head.appendChild(style);
  }

  function updateLauncherBadges() {
    const badge = document.getElementById("sr-wrong-count-badge");
    if (badge) {
      badge.textContent = String(getWrongIds().length);
    }
  }

  function mountLauncherBar() {
    if (document.getElementById("sr-launcher-bar")) return;
    const bar = document.createElement("section");
    bar.id = "sr-launcher-bar";
    bar.className = "sr-launcher-bar";
    bar.innerHTML = `
      <div class="sr-launcher-info">
        <h3>Simulado Cronometrado Estilo Prova Real (Banca Avança SP)</h3>
        <p>Cada execução sorteia questões inéditas por disciplina e embaralha as alternativas (A–E).</p>
      </div>
      <div class="sr-launcher-actions">
        <button type="button" class="sr-btn sr-btn-analista" id="btn-start-analista">
          Prova Analista (50Q • 3h30)
        </button>
        <button type="button" class="sr-btn sr-btn-programador" id="btn-start-programador">
          Prova Programador (40Q • 3h00)
        </button>
        <button type="button" class="sr-btn sr-btn-wrong" id="btn-review-wrong">
          Revisar Questões Erradas <span class="sr-badge" id="sr-wrong-count-badge">${getWrongIds().length}</span>
        </button>
      </div>
    `;

    const workspace = document.createElement("div");
    workspace.id = "sr-workspace";
    workspace.style.display = "none";

    // Insere no container principal da página
    const target =
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.body;
    target.insertBefore(workspace, target.firstChild);
    target.insertBefore(bar, workspace);

    document
      .getElementById("btn-start-analista")
      .addEventListener("click", () => startRealExam("ANALISTA"));
    document
      .getElementById("btn-start-programador")
      .addEventListener("click", () => startRealExam("PROGRAMADOR"));
    document
      .getElementById("btn-review-wrong")
      .addEventListener("click", () => startWrongReview("ALL"));
  }

  function renderWorkspace() {
    const ws = document.getElementById("sr-workspace");
    if (!ws) return;
    ws.style.display = "block";

    const q = state.questions[state.currentIndex];
    const letters = ["A", "B", "C", "D", "E"];
    const answeredCount = Object.keys(state.answers).length;

    // Cabeçalho superior
    let clockHtml = "";
    if (state.mode === "EXAM" && !state.finished) {
      clockHtml = `
        <div class="sr-clock-box">
          <span>Tempo Restante:</span>
          <span id="sr-clock-value">${formatTime(state.secondsLeft)}</span>
        </div>
      `;
    }

    // Painel de resumo pós-entrega
    let summaryHtml = "";
    if (state.finished) {
      let ok = 0;
      let err = 0;
      let blank = 0;
      state.questions.forEach((item, idx) => {
        const ans = state.answers[idx];
        if (ans === undefined) blank++;
        else if (ans === item.shuffledAnswerIndex) ok++;
        else err++;
      });
      const pct = Math.round((ok / state.questions.length) * 100);
      const approved = pct >= 50;

      summaryHtml = `
        <div class="sr-summary-cards">
          <div class="sr-stat-card">
            <strong style="color:#38bdf8">${pct}%</strong>
            <span>Aproveitamento (${approved ? "Habilitado ≥50%" : "Abaixo do corte"})</span>
          </div>
          <div class="sr-stat-card">
            <strong style="color:#22c55e">${ok}</strong>
            <span>Acertos</span>
          </div>
          <div class="sr-stat-card">
            <strong style="color:#ef4444">${err}</strong>
            <span>Erros (Salvos para revisão)</span>
          </div>
          <div class="sr-stat-card">
            <strong style="color:#f59e0b">${blank}</strong>
            <span>Em Branco</span>
          </div>
        </div>
        <div class="sr-filter-bar">
          <button type="button" class="sr-btn" data-filter="ALL">Todas (${state.questions.length})</button>
          <button type="button" class="sr-btn" data-filter="WRONG">Somente Erradas / Branco (${err + blank})</button>
          <button type="button" class="sr-btn" data-filter="CORRECT">Somente Acertos (${ok})</button>
          <button type="button" class="sr-btn sr-btn-wrong" id="sr-retry-wrong-now">
            Refazer Apenas as Erradas Agora
          </button>
        </div>
      `;
    }

    // Alternativas da questão atual
    const chosen = state.answers[state.currentIndex];
    const isReviewInstant = state.mode === "REVIEW_WRONG" && chosen !== undefined;
    const showCorrection = state.finished || isReviewInstant;

    const optionsHtml = q.shuffledOptions
      .map((optText, optIdx) => {
        let cls = "sr-option";
        if (showCorrection) {
          if (optIdx === q.shuffledAnswerIndex) cls += " correct";
          else if (optIdx === chosen) cls += " wrong";
        } else if (optIdx === chosen) {
          cls += " selected";
        }

        const expHtml =
          showCorrection && q.shuffledExplanations[optIdx]
            ? `<div class="sr-opt-explanation">${q.shuffledExplanations[optIdx]}</div>`
            : "";

        return `
          <button type="button" class="${cls}" data-opt-idx="${optIdx}">
            <span class="sr-opt-letter">${letters[optIdx]}</span>
            <div>
              <div>${optText}</div>
              ${expHtml}
            </div>
          </button>
        `;
      })
      .join("");

    // Cartão de respostas (bolinhas)
    const bubblesHtml = state.questions
      .map((item, idx) => {
        if (state.finished && state.filterResult !== "ALL") {
          const ans = state.answers[idx];
          const isOk = ans === item.shuffledAnswerIndex;
          if (state.filterResult === "WRONG" && isOk) return "";
          if (state.filterResult === "CORRECT" && !isOk) return "";
        }

        let cls = "sr-bubble";
        if (idx === state.currentIndex) cls += " active";
        if (state.flagged[idx]) cls += " flagged";

        const ans = state.answers[idx];
        if (state.finished) {
          cls += ans === item.shuffledAnswerIndex ? " res-ok" : " res-err";
        } else if (ans !== undefined) {
          cls += " answered";
        }

        return `<button type="button" class="${cls}" data-jump-idx="${idx}">${idx + 1}</button>`;
      })
      .join("");

    ws.innerHTML = `
      <div class="sr-topbar">
        <div>
          <h3 style="margin:0 0 4px 0;">${state.blueprint.title}</h3>
          <span style="font-size:0.85rem;color:#94a3b8;">${state.blueprint.subtitle}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          ${clockHtml}
          ${
            !state.finished
              ? `<button type="button" class="sr-btn sr-btn-analista" id="sr-finish-btn">Entregar Prova (${answeredCount}/${state.questions.length})</button>`
              : `<button type="button" class="sr-btn sr-btn-analista" id="sr-new-exam-btn">Gerar Nova Prova Inédita</button>`
          }
          <button type="button" class="sr-btn" id="sr-close-btn">Fechar Painel</button>
        </div>
      </div>

      ${summaryHtml}

      <div class="sr-layout">
        <div class="sr-question-card">
          <div class="sr-q-meta">
            <span class="sr-q-tag">Questão ${state.currentIndex + 1} de ${state.questions.length} • ${q.subjectId.toUpperCase()}</span>
            <span>${q.isTrap ? "⚠️ Atenção: Estilo Pegadinha Avança SP" : q.source}</span>
          </div>
          <div class="sr-q-stem">${q.stem}</div>
          <div class="sr-options">${optionsHtml}</div>

          <div class="sr-nav-footer">
            <div style="display:flex;gap:8px;">
              <button type="button" class="sr-btn" id="sr-prev-btn" ${state.currentIndex === 0 ? "disabled" : ""}>← Anterior</button>
              <button type="button" class="sr-btn" id="sr-next-btn" ${state.currentIndex === state.questions.length - 1 ? "disabled" : ""}>Próxima →</button>
            </div>
            <button type="button" class="sr-btn" id="sr-flag-btn">
              ${state.flagged[state.currentIndex] ? "★ Marcada para Revisão" : "☆ Marcar para Revisar Depois"}
            </button>
          </div>
        </div>

        <aside class="sr-grid-panel">
          <h4>Cartão de Respostas (${answeredCount}/${state.questions.length})</h4>
          <div class="sr-bubble-grid">${bubblesHtml}</div>
          <p style="font-size:0.78rem;color:#94a3b8;margin-top:12px;line-height:1.4;">
            • Azul: respondida<br>
            • Ponto amarelo: marcada para revisar<br>
            • Verde/Vermelho: gabarito oficial após entrega
          </p>
        </aside>
      </div>
    `;

    bindWorkspaceEvents();
  }

  function bindWorkspaceEvents() {
    // Clique nas alternativas
    document.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.finished) return;
        const optIdx = Number(btn.getAttribute("data-opt-idx"));
        state.answers[state.currentIndex] = optIdx;

        // No modo Caderno de Erros, feedback é imediato e já atualiza o localStorage
        if (state.mode === "REVIEW_WRONG") {
          const q = state.questions[state.currentIndex];
          if (optIdx === q.shuffledAnswerIndex) {
            removeWrongQuestion(q.id);
          } else {
            addWrongQuestion(q.id);
          }
        }
        renderWorkspace();
      });
    });

    // Navegação cartão de respostas
    document.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.getAttribute("data-jump-idx"));
        renderWorkspace();
      });
    });

    // Filtros pós-resultado
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterResult = btn.getAttribute("data-filter");
        const firstMatch = state.questions.findIndex((item, idx) => {
          const ans = state.answers[idx];
          const isOk = ans === item.shuffledAnswerIndex;
          if (state.filterResult === "WRONG") return !isOk;
          if (state.filterResult === "CORRECT") return isOk;
          return true;
        });
        if (firstMatch >= 0) state.currentIndex = firstMatch;
        renderWorkspace();
      });
    });

    const prevBtn = document.getElementById("sr-prev-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          renderWorkspace();
        }
      });
    }

    const nextBtn = document.getElementById("sr-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.currentIndex < state.questions.length - 1) {
          state.currentIndex += 1;
          renderWorkspace();
        }
      });
    }

    const flagBtn = document.getElementById("sr-flag-btn");
    if (flagBtn) {
      flagBtn.addEventListener("click", () => {
        state.flagged[state.currentIndex] = !state.flagged[state.currentIndex];
        renderWorkspace();
      });
    }

    const finishBtn = document.getElementById("sr-finish-btn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        const unanswered = state.questions.length - Object.keys(state.answers).length;
        const msg =
          unanswered > 0
            ? `Você ainda tem ${unanswered} questão(ões) em branco. Deseja entregar o cartão de respostas agora?`
            : "Confirmar entrega do cartão de respostas e visualizar o gabarito comentado?";
        if (confirm(msg)) {
          finishExam(false);
        }
      });
    }

    const newExamBtn = document.getElementById("sr-new-exam-btn");
    if (newExamBtn) {
      newExamBtn.addEventListener("click", () => {
        if (state.mode === "EXAM") startRealExam(state.cargo);
        else startWrongReview(state.cargo);
      });
    }

    const retryWrongBtn = document.getElementById("sr-retry-wrong-now");
    if (retryWrongBtn) {
      retryWrongBtn.addEventListener("click", () => startWrongReview("ALL"));
    }

    const closeBtn = document.getElementById("sr-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        stopTimer();
        const ws = document.getElementById("sr-workspace");
        if (ws) ws.style.display = "none";
      });
    }
  }

  // Inicialização automática após carregamento do DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectStyles();
      mountLauncherBar();
    });
  } else {
    injectStyles();
    mountLauncherBar();
  }
})();