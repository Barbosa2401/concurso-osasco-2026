/**
 * Módulo: Radar de Aprovação (Mapa de Calor por Tópico + Sprint Relâmpago + Backup JSON)
 * Integra-se diretamente ao OSASCO_DB e ao caderno de erros do simulado_real.js
 */
(function () {
  "use strict";

  const STORAGE_WRONG_KEY = "osasco_avancasp_wrong_ids_v1";
  const STORAGE_HISTORY_KEY = "osasco_avancasp_exam_history_v1";
  const STORAGE_MASTERED_KEY = "osasco_avancasp_mastered_ids_v1";

  const sprintState = {
    questions: [],
    answers: {},
    currentIndex: 0,
    secondsLeft: 0,
    timerId: null,
    finished: false,
    title: ""
  };

  function getDB() {
    if (!window.OSASCO_DB) return { topics: [], questions: [], traps: [] };
    return {
      topics: Array.isArray(window.OSASCO_DB.topics) ? window.OSASCO_DB.topics : [],
      questions: Array.isArray(window.OSASCO_DB.questions) ? window.OSASCO_DB.questions : [],
      traps: Array.isArray(window.OSASCO_DB.traps) ? window.OSASCO_DB.traps : []
    };
  }

  function getJsonArray(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveJsonArray(key, arr) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(new Set(arr))));
    } catch (e) {
      // Ignora erro de armazenamento
    }
  }

  function markMastered(qId) {
    const mastered = new Set(getJsonArray(STORAGE_MASTERED_KEY));
    mastered.add(qId);
    saveJsonArray(STORAGE_MASTERED_KEY, Array.from(mastered));

    const wrong = new Set(getJsonArray(STORAGE_WRONG_KEY));
    if (wrong.has(qId)) {
      wrong.delete(qId);
      saveJsonArray(STORAGE_WRONG_KEY, Array.from(wrong));
    }
  }

  function markWrong(qId) {
    const wrong = new Set(getJsonArray(STORAGE_WRONG_KEY));
    wrong.add(qId);
    saveJsonArray(STORAGE_WRONG_KEY, Array.from(wrong));

    const mastered = new Set(getJsonArray(STORAGE_MASTERED_KEY));
    if (mastered.has(qId)) {
      mastered.delete(qId);
      saveJsonArray(STORAGE_MASTERED_KEY, Array.from(mastered));
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestion(q) {
    const order = shuffle(q.options.map((_, i) => i));
    return {
      ...q,
      shuffledOptions: order.map((i) => q.options[i]),
      shuffledExplanations: order.map((i) => (q.explanations ? q.explanations[i] : "")),
      shuffledAnswerIndex: order.indexOf(q.answerIndex)
    };
  }

  // ===========================================================================
  // CÁLCULO DO RAIO-X POR TÓPICO
  // ===========================================================================
  function computeTopicStats(cargoFilter) {
    const { topics, questions } = getDB();
    const wrongSet = new Set(getJsonArray(STORAGE_WRONG_KEY));
    const masteredSet = new Set(getJsonArray(STORAGE_MASTERED_KEY));

    return topics
      .filter((t) => {
        if (!cargoFilter || cargoFilter === "ALL") return true;
        return t.cargo === "AMBOS" || t.cargo === cargoFilter;
      })
      .map((topic) => {
        const topicQs = questions.filter((q) => q.topicId === topic.id);
        const total = topicQs.length;
        const wrongCount = topicQs.filter((q) => wrongSet.has(q.id)).length;
        const masteredCount = topicQs.filter((q) => masteredSet.has(q.id)).length;
        const pendingCount = Math.max(0, total - wrongCount - masteredCount);

        // Pontuação de domínio (0 a 100%)
        const masteryPct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

        return {
          ...topic,
          total,
          wrongCount,
          masteredCount,
          pendingCount,
          masteryPct
        };
      })
      .sort((a, b) => {
        // Prioriza tópicos com erros recentes e menor taxa de domínio
        if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
        return a.masteryPct - b.masteryPct;
      });
  }

  // ===========================================================================
  // SPRINT RELÂMPAGO (10 QUESTÕES • 12 MINUTOS)
  // ===========================================================================
  function stopSprintTimer() {
    if (sprintState.timerId) {
      clearInterval(sprintState.timerId);
      sprintState.timerId = null;
    }
  }

  function startSprint(options) {
    stopSprintTimer();
    const { questions } = getDB();
    const wrongSet = new Set(getJsonArray(STORAGE_WRONG_KEY));
    const masteredSet = new Set(getJsonArray(STORAGE_MASTERED_KEY));

    let pool = questions.slice();
    let title = "Sprint Relâmpago — Pontos Fracos & Pegadinhas (10Q • 12min)";

    if (options && options.topicId) {
      pool = pool.filter((q) => q.topicId === options.topicId);
      title = `Bateria Focada: ${options.topicTitle} (${pool.length}Q)`;
    } else if (options && options.onlyTraps) {
      pool = pool.filter((q) => q.isTrap);
      title = "Sprint Anti-Pegadinha Avança SP (10Q • 12min)";
    } else {
      // Prioriza erradas -> não dominadas -> pegadinhas -> demais
      const wrongPool = shuffle(pool.filter((q) => wrongSet.has(q.id)));
      const unmasteredPool = shuffle(
        pool.filter((q) => !wrongSet.has(q.id) && !masteredSet.has(q.id))
      );
      const restPool = shuffle(pool.filter((q) => masteredSet.has(q.id)));
      pool = [...wrongPool, ...unmasteredPool, ...restPool];
    }

    const limit = options && options.topicId ? pool.length : Math.min(10, pool.length);
    const chosen = shuffle(pool.slice(0, limit)).map(prepareQuestion);

    if (!chosen.length) {
      alert("Nenhuma questão disponível para este filtro.");
      return;
    }

    sprintState.questions = chosen;
    sprintState.answers = {};
    sprintState.currentIndex = 0;
    sprintState.secondsLeft = chosen.length * 72; // 1min12s por questão (ritmo real de prova)
    sprintState.finished = false;
    sprintState.title = title;

    renderModal("SPRINT");

    sprintState.timerId = setInterval(() => {
      sprintState.secondsLeft -= 1;
      const el = document.getElementById("ra-sprint-clock");
      if (el) {
        const m = String(Math.floor(Math.max(0, sprintState.secondsLeft) / 60)).padStart(2, "0");
        const s = String(Math.max(0, sprintState.secondsLeft) % 60).padStart(2, "0");
        el.textContent = `${m}:${s}`;
      }
      if (sprintState.secondsLeft <= 0) {
        finishSprint();
      }
    }, 1000);
  }

  function finishSprint() {
    if (sprintState.finished) return;
    stopSprintTimer();
    sprintState.finished = true;

    sprintState.questions.forEach((q, idx) => {
      const ans = sprintState.answers[idx];
      if (ans === q.shuffledAnswerIndex) {
        markMastered(q.id);
      } else {
        markWrong(q.id);
      }
    });

    renderModal("SPRINT");
  }

  // ===========================================================================
  // BACKUP E RESTAURAÇÃO JSON DO PROGRESSO
  // ===========================================================================
  function exportProgressJson() {
    const payload = {
      app: "Simulado Camara Municipal de Osasco - Avanca SP",
      exportedAt: new Date().toISOString(),
      wrongIds: getJsonArray(STORAGE_WRONG_KEY),
      masteredIds: getJsonArray(STORAGE_MASTERED_KEY),
      examHistory: getJsonArray(STORAGE_HISTORY_KEY)
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup_estudos_osasco_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importProgressJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = JSON.parse(String(e.target.result || "{}"));
        if (Array.isArray(data.wrongIds)) saveJsonArray(STORAGE_WRONG_KEY, data.wrongIds);
        if (Array.isArray(data.masteredIds)) saveJsonArray(STORAGE_MASTERED_KEY, data.masteredIds);
        if (Array.isArray(data.examHistory)) {
          localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(data.examHistory));
        }
        alert("Backup restaurado com sucesso! Recarregando métricas...");
        location.reload();
      } catch (err) {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  }

  // ===========================================================================
  // ESTILOS E RENDERIZAÇÃO DA BARRA + MODAL DO RADAR
  // ===========================================================================
  function injectStyles() {
    if (document.getElementById("radar-aprovacao-styles")) return;
    const style = document.createElement("style");
    style.id = "radar-aprovacao-styles";
    style.textContent = `
      .ra-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        justify-content: space-between;
        padding: 14px 20px;
        margin: 0 0 18px 0;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.72);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(168, 85, 247, 0.28);
        color: #f8fafc;
      }
      .ra-bar-title {
        font-size: 0.92rem;
        font-weight: 700;
        color: #e9d5ff;
      }
      .ra-bar-sub {
        font-size: 0.8rem;
        color: #94a3b8;
      }
      .ra-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ra-btn {
        cursor: pointer;
        border: 1px solid rgba(148, 163, 184, 0.28);
        border-radius: 10px;
        padding: 8px 13px;
        font-size: 0.84rem;
        font-weight: 600;
        color: #f8fafc;
        background: rgba(30, 41, 59, 0.88);
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .ra-btn:hover {
        border-color: #c084fc;
        transform: translateY(-1px);
      }
      .ra-btn-primary {
        background: linear-gradient(135deg, #7e22ce, #4f46e5);
        border-color: rgba(192, 132, 252, 0.45);
      }
      .ra-btn-amber {
        background: linear-gradient(135deg, #b45309, #d97706);
        border-color: rgba(251, 191, 36, 0.45);
      }
      #ra-modal-panel {
        display: none;
        margin: 0 0 24px 0;
        padding: 22px;
        border-radius: 16px;
        background: rgba(15, 23, 42, 0.92);
        backdrop-filter: blur(14px);
        border: 1px solid rgba(192, 132, 252, 0.35);
        color: #f1f5f9;
      }
      .ra-topic-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
        gap: 12px;
        margin-top: 14px;
      }
      .ra-topic-card {
        padding: 14px;
        border-radius: 12px;
        background: rgba(30, 41, 59, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.22);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
      }
      .ra-progress-track {
        width: 100%;
        height: 8px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.9);
        overflow: hidden;
      }
      .ra-progress-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.25s ease;
      }
      .ra-opt {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        width: 100%;
        text-align: left;
        padding: 11px 14px;
        margin-bottom: 8px;
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.22);
        background: rgba(30, 41, 59, 0.75);
        color: #f8fafc;
        cursor: pointer;
      }
      .ra-opt.selected { border-color: #c084fc; background: rgba(126, 34, 206, 0.25); }
      .ra-opt.correct { border-color: #22c55e; background: rgba(34, 197, 94, 0.2); }
      .ra-opt.wrong { border-color: #ef4444; background: rgba(239, 68, 68, 0.2); }
    `;
    document.head.appendChild(style);
  }

  function mountRadarBar() {
    if (document.getElementById("ra-bar")) return;

    const { questions } = getDB();
    const masteredCount = getJsonArray(STORAGE_MASTERED_KEY).length;
    const totalCount = questions.length;
    const globalPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

    const bar = document.createElement("section");
    bar.id = "ra-bar";
    bar.className = "ra-bar";
    bar.innerHTML = `
      <div>
        <div class="ra-bar-title">Radar Rumo à Nota Máxima • Domínio Geral: ${masteredCount}/${totalCount} questões (${globalPct}%)</div>
        <div class="ra-bar-sub">Identifique os tópicos abaixo de 80% no edital e elimine pegadinhas antes da prova.</div>
      </div>
      <div class="ra-actions">
        <button type="button" class="ra-btn ra-btn-primary" id="ra-open-heatmap">Raio-X dos 30 Tópicos</button>
        <button type="button" class="ra-btn ra-btn-amber" id="ra-start-sprint">Sprint Relâmpago (10Q • 12min)</button>
        <button type="button" class="ra-btn" id="ra-start-traps">Treinar Só Pegadinhas</button>
        <button type="button" class="ra-btn" id="ra-export-json">Exportar Progresso</button>
        <label class="ra-btn" style="margin:0;">
          Importar Backup <input type="file" id="ra-import-json" accept=".json" style="display:none;">
        </label>
      </div>
    `;

    const panel = document.createElement("div");
    panel.id = "ra-modal-panel";

    const target =
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.body;

    const srWorkspace = document.getElementById("sr-workspace");
    if (srWorkspace && srWorkspace.parentNode === target) {
      target.insertBefore(bar, srWorkspace);
      target.insertBefore(panel, srWorkspace);
    } else {
      target.insertBefore(panel, target.firstChild);
      target.insertBefore(bar, panel);
    }

    document.getElementById("ra-open-heatmap").addEventListener("click", () => renderModal("HEATMAP", "ALL"));
    document.getElementById("ra-start-sprint").addEventListener("click", () => startSprint({}));
    document.getElementById("ra-start-traps").addEventListener("click", () => startSprint({ onlyTraps: true }));
    document.getElementById("ra-export-json").addEventListener("click", exportProgressJson);
    document.getElementById("ra-import-json").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) importProgressJson(e.target.files[0]);
    });
  }

  function renderModal(viewType, cargoFilter) {
    const panel = document.getElementById("ra-modal-panel");
    if (!panel) return;
    panel.style.display = "block";

    if (viewType === "HEATMAP") {
      const stats = computeTopicStats(cargoFilter || "ALL");
      const history = getJsonArray(STORAGE_HISTORY_KEY);

      const historyHtml = history.length
        ? `<div style="margin-top:18px;padding-top:14px;border-top:1px solid rgba(148,163,184,0.2);">
            <h4 style="margin:0 0 8px 0;font-size:0.95rem;">Últimos Simulados Cronometrados</h4>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${history
                .slice(0, 6)
                .map(
                  (h) => `
                <div style="padding:8px 12px;border-radius:10px;background:rgba(30,41,59,0.85);border:1px solid rgba(148,163,184,0.2);font-size:0.82rem;">
                  <strong>${h.cargo}</strong> • ${h.percent}% (${h.correct}/${h.total})<br>
                  <span style="color:#94a3b8;">${h.date}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>`
        : "";

      panel.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0 0 4px 0;">Raio-X de Domínio por Tópico do Edital</h3>
            <span style="font-size:0.84rem;color:#94a3b8;">Ordenado por prioridade de estudo (tópicos com erros e menor domínio primeiro).</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="ra-btn" data-hm-cargo="ALL">Todos (30)</button>
            <button type="button" class="ra-btn" data-hm-cargo="ANALISTA">Edital Analista</button>
            <button type="button" class="ra-btn" data-hm-cargo="PROGRAMADOR">Edital Programador</button>
            <button type="button" class="ra-btn" id="ra-close-panel">Fechar</button>
          </div>
        </div>

        <div class="ra-topic-grid">
          ${stats
            .map((t) => {
              let barColor = "#ef4444";
              if (t.masteryPct >= 80) barColor = "#22c55e";
              else if (t.masteryPct >= 40) barColor = "#f59e0b";

              return `
              <div class="ra-topic-card">
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:#94a3b8;margin-bottom:4px;">
                    <span>${t.subjectId.toUpperCase()} • [${t.cargo}]</span>
                    <strong style="color:${barColor};">${t.masteryPct}% dominado</strong>
                  </div>
                  <div style="font-weight:700;font-size:0.9rem;margin-bottom:8px;">${t.title}</div>
                  <div class="ra-progress-track">
                    <div class="ra-progress-fill" style="width:${t.masteryPct}%;background:${barColor};"></div>
                  </div>
                  <div style="font-size:0.78rem;color:#cbd5e1;margin-top:6px;">
                    Dominadas: ${t.masteredCount}/${t.total} • Erradas pendentes: <strong style="color:#f87171;">${t.wrongCount}</strong>
                  </div>
                </div>
                <button type="button" class="ra-btn ra-btn-primary" data-train-topic="${t.id}" data-train-title="${t.title.replace(/"/g, "&quot;")}">
                  Treinar Este Tópico (${t.total}Q)
                </button>
              </div>`;
            })
            .join("")}
        </div>
        ${historyHtml}
      `;

      document.querySelectorAll("[data-hm-cargo]").forEach((btn) => {
        btn.addEventListener("click", () => renderModal("HEATMAP", btn.getAttribute("data-hm-cargo")));
      });
      document.querySelectorAll("[data-train-topic]").forEach((btn) => {
        btn.addEventListener("click", () =>
          startSprint({
            topicId: btn.getAttribute("data-train-topic"),
            topicTitle: btn.getAttribute("data-train-title")
          })
        );
      });
      document.getElementById("ra-close-panel").addEventListener("click", () => {
        panel.style.display = "none";
      });
      return;
    }

    // Modo SPRINT / BATERIA FOCADA
    const q = sprintState.questions[sprintState.currentIndex];
    const letters = ["A", "B", "C", "D", "E"];
    const chosen = sprintState.answers[sprintState.currentIndex];
    const m = String(Math.floor(Math.max(0, sprintState.secondsLeft) / 60)).padStart(2, "0");
    const s = String(Math.max(0, sprintState.secondsLeft) % 60).padStart(2, "0");

    let scoreBanner = "";
    if (sprintState.finished) {
      let ok = 0;
      sprintState.questions.forEach((item, i) => {
        if (sprintState.answers[i] === item.shuffledAnswerIndex) ok++;
      });
      const pct = Math.round((ok / sprintState.questions.length) * 100);
      scoreBanner = `
        <div style="padding:12px 16px;border-radius:12px;background:rgba(30,41,59,0.9);border:1px solid #38bdf8;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div><strong>Resultado da Bateria:</strong> ${ok}/${sprintState.questions.length} acertos (${pct}%) — Questões acertadas foram marcadas como dominadas!</div>
          <button type="button" class="ra-btn ra-btn-primary" id="ra-back-heatmap">Ver Raio-X Atualizado</button>
        </div>
      `;
    }

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h3 style="margin:0 0 4px 0;">${sprintState.title}</h3>
          <span style="font-size:0.84rem;color:#94a3b8;">Questão ${sprintState.currentIndex + 1} de ${sprintState.questions.length}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          ${
            !sprintState.finished
              ? `<span style="font-family:monospace;font-size:1.1rem;font-weight:700;padding:6px 12px;border-radius:8px;background:rgba(30,41,59,0.9);border:1px solid rgba(148,163,184,0.25);">⏱ <span id="ra-sprint-clock">${m}:${s}</span></span>
                 <button type="button" class="ra-btn ra-btn-primary" id="ra-finish-sprint">Finalizar Bateria</button>`
              : ""
          }
          <button type="button" class="ra-btn" id="ra-close-sprint">Fechar</button>
        </div>
      </div>

      ${scoreBanner}

      <div style="background:rgba(30,41,59,0.65);padding:18px;border-radius:14px;border:1px solid rgba(148,163,184,0.2);">
        <div style="font-size:1rem;line-height:1.6;white-space:pre-line;margin-bottom:16px;">${q.stem}</div>
        <div>
          ${q.shuffledOptions
            .map((opt, idx) => {
              let cls = "ra-opt";
              if (sprintState.finished) {
                if (idx === q.shuffledAnswerIndex) cls += " correct";
                else if (idx === chosen) cls += " wrong";
              } else if (idx === chosen) {
                cls += " selected";
              }
              const exp =
                sprintState.finished && q.shuffledExplanations[idx]
                  ? `<div style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">${q.shuffledExplanations[idx]}</div>`
                  : "";
              return `
                <button type="button" class="${cls}" data-ra-opt="${idx}">
                  <strong>${letters[idx]})</strong>
                  <div><div>${opt}</div>${exp}</div>
                </button>
              `;
            })
            .join("")}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:14px;">
          <button type="button" class="ra-btn" id="ra-sp-prev" ${sprintState.currentIndex === 0 ? "disabled" : ""}>← Anterior</button>
          <button type="button" class="ra-btn" id="ra-sp-next" ${sprintState.currentIndex === sprintState.questions.length - 1 ? "disabled" : ""}>Próxima →</button>
        </div>
      </div>
    `;

    document.querySelectorAll("[data-ra-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (sprintState.finished) return;
        sprintState.answers[sprintState.currentIndex] = Number(btn.getAttribute("data-ra-opt"));
        renderModal("SPRINT");
      });
    });

    const prev = document.getElementById("ra-sp-prev");
    if (prev) {
      prev.addEventListener("click", () => {
        if (sprintState.currentIndex > 0) {
          sprintState.currentIndex -= 1;
          renderModal("SPRINT");
        }
      });
    }

    const next = document.getElementById("ra-sp-next");
    if (next) {
      next.addEventListener("click", () => {
        if (sprintState.currentIndex < sprintState.questions.length - 1) {
          sprintState.currentIndex += 1;
          renderModal("SPRINT");
        }
      });
    }

    const fin = document.getElementById("ra-finish-sprint");
    if (fin) fin.addEventListener("click", finishSprint);

    const backHm = document.getElementById("ra-back-heatmap");
    if (backHm) backHm.addEventListener("click", () => renderModal("HEATMAP", "ALL"));

    const clsBtn = document.getElementById("ra-close-sprint");
    if (clsBtn) {
      clsBtn.addEventListener("click", () => {
        stopSprintTimer();
        panel.style.display = "none";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectStyles();
      mountRadarBar();
    });
  } else {
    injectStyles();
    mountRadarBar();
  }
})();