(function () {
  "use strict";

  const STORAGE_KEY = "osasco_2026_study_state_v1";
  const DB = window.OSASCO_DB;

  const defaultState = {
    theme: "dark",
    cargo: "AMBOS",
    reviews: {},      // { [topicId]: { count, lastReviewedAt, nextReviewAt } }
    savedVideos: {},  // { [topicId]: [ { id, title, url, watched } ] }
    errorIds: [],     // [ questionId ]
    history: [],      // [ { date, mode, score, passed, total, correct } ]
    customQuestions: []
  };

  let state = loadState();
  let selectedTopicId = null;
  let activeSim = null;
  let simTimerInterval = null;

  // ---------- Persistência Segura ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed
      };
    } catch (e) {
      console.warn("Falha ao ler localStorage, usando estado em memória:", e);
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Falha ao salvar no localStorage:", e);
    }
  }

  // ---------- Utilitários ----------
  function getAllQuestions() {
    return [...DB.questions, ...(state.customQuestions || [])];
  }

  function isCargoAllowed(itemCargo, selectedCargo) {
    if (selectedCargo === "AMBOS") return true;
    return itemCargo === "AMBOS" || itemCargo === selectedCargo;
  }

  function getFilteredTopics() {
    return DB.topics.filter((t) => isCargoAllowed(t.cargo, state.cargo));
  }

  function getSubjectById(id) {
    return DB.subjects.find((s) => s.id === id) || { id, name: id, channels: [] };
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDateBR(isoStr) {
    if (!isoStr) return "—";
    const d = new Date(isoStr);
    return d.toLocaleDateString("pt-BR");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Tema e Navegação ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));

    const targetView = document.getElementById(`view-${viewName}`);
    const targetBtn = document.querySelector(`.nav-btn[data-view="${viewName}"]`);
    if (targetView) targetView.classList.add("active");
    if (targetBtn) targetBtn.classList.add("active");

    const titles = {
      painel: "Painel de Desempenho",
      revisao: "Revisão Espaçada & Vídeos",
      pegadinhas: "Radar de Pegadinhas Avança SP",
      simulados: "Simulados Estilo Banca",
      erros: "Caderno de Erros Automático",
      dados: "Backup & Importação de Questões"
    };
    document.getElementById("topbarTitle").textContent = titles[viewName] || "";
    document.getElementById("sidebar").classList.remove("open");

    if (viewName === "painel") renderDashboard();
    if (viewName === "revisao") renderRevisionList();
    if (viewName === "pegadinhas") renderTraps();
    if (viewName === "simulados") updateSimSetupUI();
    if (viewName === "erros") renderErrorNotebook();
  }

  // ---------- Contagem Regressiva ----------
  function updateCountdown() {
    const examDate = new Date(DB.examInfo.dateISO).getTime();
    const now = Date.now();
    const diff = examDate - now;
    const pill = document.getElementById("countdownPill");

    if (diff <= 0) {
      pill.textContent = "Dia da Prova! (14/02/2027)";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    pill.textContent = `Faltam ${days} dias e ${hours}h para 14/02/2027`;
  }

  // ---------- VIEW 1: PAINEL ----------
  function renderDashboard() {
    const topics = getFilteredTopics();
    const allQ = getAllQuestions().filter((q) => isCargoAllowed(q.cargo, state.cargo));
    const reviewedCount = topics.filter((t) => state.reviews[t.id]).length;
    const dueCount = topics.filter((t) => {
      const r = state.reviews[t.id];
      return !r || new Date(r.nextReviewAt).getTime() <= Date.now();
    }).length;

    const totalAnswered = state.history.reduce((acc, h) => acc + h.total, 0);
    const totalCorrect = state.history.reduce((acc, h) => acc + h.correct, 0);
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    document.getElementById("navErrorCount").textContent = state.errorIds.length;

    document.getElementById("kpiCards").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Tópicos Revisados</div>
        <div class="kpi-value">${reviewedCount} / ${topics.length}</div>
        <div class="kpi-sub">${dueCount} pendente(s) de revisão hoje</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Questões no Banco</div>
        <div class="kpi-value">${allQ.length}</div>
        <div class="kpi-sub">${state.customQuestions.length} importada(s) por você</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Taxa de Acerto Geral</div>
        <div class="kpi-value">${accuracy}%</div>
        <div class="kpi-sub">${totalCorrect} acertos em ${totalAnswered} resolvidas</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Caderno de Erros</div>
        <div class="kpi-value">${state.errorIds.length}</div>
        <div class="kpi-sub">Questões aguardando superação</div>
      </div>
    `;

    // Progresso por matéria
    const subjContainer = document.getElementById("subjectStatsList");
    subjContainer.innerHTML = "";
    DB.subjects.forEach((subj) => {
      const subjTopics = topics.filter((t) => t.subjectId === subj.id);
      if (subjTopics.length === 0) return;
      const done = subjTopics.filter((t) => state.reviews[t.id]).length;
      const pct = Math.round((done / subjTopics.length) * 100);

      const row = document.createElement("div");
      row.className = "progress-row";
      row.innerHTML = `
        <div class="progress-header">
          <span>${escapeHTML(subj.name)}</span>
          <span>${done}/${subjTopics.length} tópicos (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      `;
      subjContainer.appendChild(row);
    });

    // Sugestão do que estudar hoje
    const dueTopics = topics.filter((t) => {
      const r = state.reviews[t.id];
      return !r || new Date(r.nextReviewAt).getTime() <= Date.now();
    });

    const suggestionBox = document.getElementById("studySuggestionBox");
    if (dueTopics.length > 0) {
      const next = dueTopics[0];
      const subj = getSubjectById(next.subjectId);
      suggestionBox.innerHTML = `
        <div class="alert alert-warning">
          <strong>Prioridade de Hoje:</strong> ${escapeHTML(next.title)} (${escapeHTML(subj.name)})
          <div class="mt-1">
            <button class="btn btn-primary btn-sm" data-open-topic="${next.id}">Estudar Tópico Agora</button>
          </div>
        </div>
      `;
      suggestionBox.querySelector("[data-open-topic]").addEventListener("click", () => {
        selectedTopicId = next.id;
        switchView("revisao");
      });
    } else {
      suggestionBox.innerHTML = `
        <div class="alert alert-success">
          Todos os tópicos carregados estão em dia! Faça um simulado para testar retenção.
        </div>
      `;
    }

    // Pontos fracos
    const weakBox = document.getElementById("weakPointsBox");
    if (state.errorIds.length > 0) {
      weakBox.innerHTML = `
        <p>Você possui <strong>${state.errorIds.length} questão(ões)</strong> no Caderno de Erros.</p>
        <button class="btn btn-secondary btn-sm" id="dashGoErrors">Revisar Erros Agora</button>
      `;
      document.getElementById("dashGoErrors").addEventListener("click", () => switchView("erros"));
    } else {
      weakBox.innerHTML = `<p class="muted">Nenhum erro pendente registrado até o momento.</p>`;
    }
  }

  // ---------- VIEW 2: REVISÃO ESPAÇADA & VÍDEOS ----------
  function populateFilters() {
    const revSubj = document.getElementById("revSubjectFilter");
    const trapSubj = document.getElementById("trapSubjectFilter");
    const simSubj = document.getElementById("simSubjectSelect");
    const simTopic = document.getElementById("simTopicSelect");

    const subjOptions = `<option value="ALL">Todas as Matérias</option>` +
      DB.subjects.map((s) => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join("");

    revSubj.innerHTML = subjOptions;
    trapSubj.innerHTML = subjOptions;
    simSubj.innerHTML = DB.subjects.map((s) => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join("");

    simTopic.innerHTML = getFilteredTopics()
      .map((t) => `<option value="${t.id}">[${t.cargo}] ${escapeHTML(t.title)}</option>`)
      .join("");
  }

  function renderRevisionList() {
    const subjFilter = document.getElementById("revSubjectFilter").value;
    const statusFilter = document.getElementById("revStatusFilter").value;
    const search = document.getElementById("revSearchInput").value.trim().toLowerCase();

    let topics = getFilteredTopics();
    if (subjFilter !== "ALL") {
      topics = topics.filter((t) => t.subjectId === subjFilter);
    }
    if (statusFilter === "DUE") {
      topics = topics.filter((t) => {
        const r = state.reviews[t.id];
        return !r || new Date(r.nextReviewAt).getTime() <= Date.now();
      });
    } else if (statusFilter === "DONE") {
      topics = topics.filter((t) => Boolean(state.reviews[t.id]));
    }
    if (search) {
      topics = topics.filter((t) => t.title.toLowerCase().includes(search));
    }

    const listEl = document.getElementById("topicListContainer");
    listEl.innerHTML = "";

    if (topics.length === 0) {
      listEl.innerHTML = `<p class="muted">Nenhum tópico encontrado com os filtros atuais.</p>`;
      return;
    }

    if (!selectedTopicId || !topics.some((t) => t.id === selectedTopicId)) {
      selectedTopicId = topics[0].id;
    }

    topics.forEach((topic) => {
      const rev = state.reviews[topic.id];
      const subj = getSubjectById(topic.subjectId);
      const isDue = !rev || new Date(rev.nextReviewAt).getTime() <= Date.now();

      const btn = document.createElement("button");
      btn.className = `topic-item ${topic.id === selectedTopicId ? "active" : ""}`;
      btn.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="tag tag-${topic.cargo}">${topic.cargo}</span>
          <small class="muted">${rev ? (isDue ? "⏰ Revisar hoje" : `✅ Próx: ${formatDateBR(rev.nextReviewAt)}`) : "🆕 Não estudado"}</small>
        </div>
        <strong>${escapeHTML(topic.title)}</strong>
        <small class="muted">${escapeHTML(subj.name)}</small>
      `;
      btn.addEventListener("click", () => {
        selectedTopicId = topic.id;
        renderRevisionList();
      });
      listEl.appendChild(btn);
    });

    const activeTopic = topics.find((t) => t.id === selectedTopicId);
    if (activeTopic) renderTopicDetail(activeTopic);
  }

  function markTopicReviewed(topicId) {
    const current = state.reviews[topicId] || { count: 0 };
    const nextCount = current.count + 1;
    // Revisão espaçada: 1º estudo -> +1 dia; 2º -> +7 dias; 3º+ -> +30 dias
    const daysToAdd = nextCount === 1 ? 1 : nextCount === 2 ? 7 : 30;
    const nextDate = new Date(Date.now() + daysToAdd * 24 * 60 * 60 * 1000).toISOString();

    state.reviews[topicId] = {
      count: nextCount,
      lastReviewedAt: new Date().toISOString(),
      nextReviewAt: nextDate
    };
    saveState();
    renderRevisionList();
  }

  function renderTopicDetail(topic) {
    const detailEl = document.getElementById("topicDetailContainer");
    const subj = getSubjectById(topic.subjectId);
    const rev = state.reviews[topic.id];
    const savedVids = state.savedVideos[topic.id] || [];

    const intervalLabel = !rev
      ? "Marcar como Revisado (+1 dia)"
      : rev.count === 1
      ? "Concluir 2ª Revisão (+7 dias)"
      : "Concluir Revisão (+30 dias)";

    const searchLinksHTML = subj.channels
      .map((ch) => {
        const q = encodeURIComponent(`${ch.name} ${topic.title}`);
        const searchUrl = `https://www.youtube.com/results?search_query=${q}`;
        return `<a class="btn btn-secondary btn-sm" href="${searchUrl}" target="_blank" rel="noopener noreferrer">▶ ${escapeHTML(ch.name)} (${escapeHTML(ch.tag)})</a>`;
      })
      .join("");

    const savedVideosHTML = savedVids.length === 0
      ? `<p class="muted" style="font-size:0.85rem;">Nenhum link específico salvo para este tópico ainda.</p>`
      : savedVids
          .map(
            (v, idx) => `
          <div class="saved-video-item">
            <div>
              <a href="${escapeHTML(v.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:600;">
                ${v.watched ? "✅" : "🎬"} ${escapeHTML(v.title || v.url)}
              </a>
            </div>
            <div class="btn-group">
              <button class="btn btn-secondary btn-sm" data-toggle-vid="${idx}">${v.watched ? "Assistido" : "Marcar Assistido"}</button>
              <button class="btn btn-danger btn-sm" data-del-vid="${idx}">Excluir</button>
            </div>
          </div>
        `
          )
          .join("");

    detailEl.innerHTML = `
      <div class="card-header">
        <div>
          <span class="tag tag-${topic.cargo}">${topic.cargo}</span>
          <span class="muted ml-1">${escapeHTML(subj.name)}</span>
          <h2 style="margin-top:0.35rem;">${escapeHTML(topic.title)}</h2>
        </div>
        <div class="btn-group">
          <button id="btnMarkReviewed" class="btn btn-success">${intervalLabel}</button>
          <button id="btnQuizTopic" class="btn btn-primary">Treinar Questões do Tópico</button>
        </div>
      </div>

      ${rev ? `<div class="alert alert-success">Revisões concluídas: <strong>${rev.count}</strong> • Próxima revisão agendada: <strong>${formatDateBR(rev.nextReviewAt)}</strong></div>` : ""}

      <div class="topic-section">
        <h3>Resumo Direto (Foco Avança SP)</h3>
        <div class="summary-box">
          <ul>
            ${topic.summary.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="topic-section">
        <h3>Exemplo Resolvido</h3>
        <div class="example-box">
          <strong>Enunciado:</strong>
          <p style="white-space:pre-line;margin:0.35rem 0;">${escapeHTML(topic.example.statement)}</p>
          <strong>Resolução:</strong>
          <p style="white-space:pre-line;margin-top:0.35rem;">${escapeHTML(topic.example.solution)}</p>
        </div>
      </div>

      <div class="topic-section">
        <h3>Flashcards de Memorização (Clique para revelar)</h3>
        ${topic.flashcards
          .map(
            (fc) => `
          <div class="flashcard" tabindex="0" role="button" aria-expanded="false">
            <strong>P: ${escapeHTML(fc.q)}</strong>
            <div class="flashcard-answer" style="display:none;">R: ${escapeHTML(fc.a)}</div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="topic-section">
        <h3>Aulas no YouTube (Canais Recomendados)</h3>
        <p class="muted" style="font-size:0.88rem;">Busca direta nos canais selecionados para este tópico:</p>
        <div class="video-links-row">${searchLinksHTML}</div>

        <div class="mt-1" style="background:var(--bg);padding:0.85rem;border-radius:8px;border:1px solid var(--border);">
          <strong style="font-size:0.9rem;">Salvar vídeo específico que você encontrou:</strong>
          <div class="grid-2 mt-1">
            <input type="text" id="newVidTitle" placeholder="Título da aula (ex: Aula 02 - Crase Letícia)" />
            <input type="url" id="newVidUrl" placeholder="Cole o link do YouTube (https://...)" />
          </div>
          <button id="btnSaveVideo" class="btn btn-secondary btn-sm mt-1">Salvar Vídeo neste Tópico</button>
          <div class="mt-1">${savedVideosHTML}</div>
        </div>
      </div>
    `;

    document.getElementById("btnMarkReviewed").addEventListener("click", () => markTopicReviewed(topic.id));

    document.getElementById("btnQuizTopic").addEventListener("click", () => {
      switchView("simulados");
      document.getElementById("simModeSelect").value = "TOPICO";
      updateSimSetupUI();
      document.getElementById("simTopicSelect").value = topic.id;
      updateSimSetupUI();
    });

    detailEl.querySelectorAll(".flashcard").forEach((card) => {
      const toggle = () => {
        const ans = card.querySelector(".flashcard-answer");
        const isHidden = ans.style.display === "none";
        ans.style.display = isHidden ? "block" : "none";
        card.setAttribute("aria-expanded", String(isHidden));
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    document.getElementById("btnSaveVideo").addEventListener("click", () => {
      const title = document.getElementById("newVidTitle").value.trim();
      const url = document.getElementById("newVidUrl").value.trim();
      if (!url) return;
      if (!state.savedVideos[topic.id]) state.savedVideos[topic.id] = [];
      state.savedVideos[topic.id].push({
        id: Date.now(),
        title: title || url,
        url,
        watched: false
      });
      saveState();
      renderTopicDetail(topic);
    });

    detailEl.querySelectorAll("[data-toggle-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-toggle-vid"));
        state.savedVideos[topic.id][idx].watched = !state.savedVideos[topic.id][idx].watched;
        saveState();
        renderTopicDetail(topic);
      });
    });

    detailEl.querySelectorAll("[data-del-vid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-vid"));
        state.savedVideos[topic.id].splice(idx, 1);
        saveState();
        renderTopicDetail(topic);
      });
    });
  }

  // ---------- VIEW 3: PEGADINHAS ----------
  function renderTraps() {
    const subjFilter = document.getElementById("trapSubjectFilter").value;
    let traps = DB.traps.filter((tr) => isCargoAllowed(tr.cargo, state.cargo));
    if (subjFilter !== "ALL") {
      traps = traps.filter((tr) => tr.subjectId === subjFilter);
    }

    const container = document.getElementById("trapsContainer");
    if (traps.length === 0) {
      container.innerHTML = `<p class="muted">Nenhuma pegadinha cadastrada para este filtro.</p>`;
      return;
    }

    container.innerHTML = traps
      .map((tr) => {
        const subj = getSubjectById(tr.subjectId);
        return `
        <article class="trap-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="tag tag-TRAP">PEGADINHA</span>
            <small class="muted">${escapeHTML(subj.name)}</small>
          </div>
          <div class="trap-block">
            <strong>⚠️ A Armadilha:</strong>
            <p>${escapeHTML(tr.trap)}</p>
          </div>
          <div class="trap-block">
            <strong>📌 Exemplo:</strong>
            <p>${escapeHTML(tr.example)}</p>
          </div>
          <div class="trap-block">
            <strong>🛡️ Como não cair:</strong>
            <p>${escapeHTML(tr.howToAvoid)}</p>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // ---------- VIEW 4: SIMULADOS ----------
  function buildQuestionPool(mode) {
    const allQ = getAllQuestions().filter((q) => isCargoAllowed(q.cargo, state.cargo));

    if (mode === "PROVA_ANALISTA") {
      const pt = shuffleArray(getAllQuestions().filter((q) => q.subjectId === "portugues"));
      const mat = shuffleArray(getAllQuestions().filter((q) => q.subjectId === "matematica_rlm"));
      const esp = shuffleArray(
        getAllQuestions().filter(
          (q) =>
            (q.subjectId === "especificos_comuns" || q.subjectId === "especificos_analista") &&
            isCargoAllowed(q.cargo, "ANALISTA")
        )
      );
      const selected = [...pt.slice(0, 10), ...mat.slice(0, 10), ...esp.slice(0, 30)];
      return {
        questions: selected,
        expectedTotal: 50,
        warning:
          selected.length < 50
            ? `Atenção: O banco atual possui ${selected.length} questões para esta prova (Português: ${Math.min(pt.length, 10)}/10, Mat/RLM: ${Math.min(mat.length, 10)}/10, Específicas: ${Math.min(esp.length, 30)}/30). O simulado rodará sem repetir questões.`
            : ""
      };
    }

    if (mode === "PROVA_PROGRAMADOR") {
      const pt = shuffleArray(getAllQuestions().filter((q) => q.subjectId === "portugues"));
      const mat = shuffleArray(getAllQuestions().filter((q) => q.subjectId === "matematica_rlm"));
      const esp = shuffleArray(
        getAllQuestions().filter(
          (q) =>
            (q.subjectId === "especificos_comuns" || q.subjectId === "especificos_programador") &&
            isCargoAllowed(q.cargo, "PROGRAMADOR")
        )
      );
      const selected = [...pt.slice(0, 10), ...mat.slice(0, 10), ...esp.slice(0, 20)];
      return {
        questions: selected,
        expectedTotal: 40,
        warning:
          selected.length < 40
            ? `Atenção: O banco atual possui ${selected.length} questões para esta prova (Português: ${Math.min(pt.length, 10)}/10, Mat/RLM: ${Math.min(mat.length, 10)}/10, Específicas: ${Math.min(esp.length, 20)}/20). O simulado rodará sem repetir questões.`
            : ""
      };
    }

    if (mode === "MATERIA") {
      const subjId = document.getElementById("simSubjectSelect").value;
      const qty = Math.max(1, Number(document.getElementById("simQtyInput").value) || 10);
      const pool = shuffleArray(allQ.filter((q) => q.subjectId === subjId));
      const selected = pool.slice(0, qty);
      return {
        questions: selected,
        expectedTotal: qty,
        warning:
          pool.length < qty
            ? `Aviso: Existem apenas ${pool.length} questões disponíveis nesta matéria (você pediu ${qty}). Nenhuma questão será repetida.`
            : ""
      };
    }

    if (mode === "TOPICO") {
      const topicId = document.getElementById("simTopicSelect").value;
      const qty = Math.max(1, Number(document.getElementById("simQtyInput").value) || 10);
      const pool = shuffleArray(allQ.filter((q) => q.topicId === topicId));
      const selected = pool.slice(0, qty);
      return {
        questions: selected,
        expectedTotal: qty,
        warning:
          pool.length < qty
            ? `Aviso: Existem apenas ${pool.length} questões disponíveis neste tópico (você pediu ${qty}). Nenhuma questão será repetida.`
            : ""
      };
    }

    if (mode === "ERRADAS") {
      const pool = shuffleArray(getAllQuestions().filter((q) => state.errorIds.includes(q.id)));
      return {
        questions: pool,
        expectedTotal: pool.length,
        warning: pool.length === 0 ? "Seu Caderno de Erros está vazio! Não há questões erradas para treinar." : ""
      };
    }

    if (mode === "PEGADINHAS") {
      const pool = shuffleArray(allQ.filter((q) => q.isTrap));
      return {
        questions: pool,
        expectedTotal: pool.length,
        warning: pool.length === 0 ? "Nenhuma questão marcada como pegadinha disponível." : ""
      };
    }

    return { questions: [], expectedTotal: 0, warning: "" };
  }

  function updateSimSetupUI() {
    const mode = document.getElementById("simModeSelect").value;
    document.getElementById("simSubjectGroup").style.display = mode === "MATERIA" ? "block" : "none";
    document.getElementById("simTopicGroup").style.display = mode === "TOPICO" ? "block" : "none";
    document.getElementById("simQtyGroup").style.display = mode === "MATERIA" || mode === "TOPICO" ? "block" : "none";

    const { questions, warning } = buildQuestionPool(mode);
    const notice = document.getElementById("simAvailabilityNotice");
    if (warning) {
      notice.style.display = "block";
      notice.textContent = warning;
    } else {
      notice.style.display = "none";
    }
    document.getElementById("startSimBtn").disabled = questions.length === 0;
  }

  function startSimulation() {
    const mode = document.getElementById("simModeSelect").value;
    const { questions } = buildQuestionPool(mode);
    if (questions.length === 0) return;

    // Embaralha alternativas de cada questão preservando o mapeamento da resposta correta e explicações
    const preparedQuestions = questions.map((q) => {
      const indices = [0, 1, 2, 3, 4];
      const shuffledIndices = shuffleArray(indices);
      return {
        ...q,
        shuffledOptions: shuffledIndices.map((idx) => q.options[idx]),
        shuffledExplanations: shuffledIndices.map((idx) => q.explanations[idx]),
        correctShuffledIndex: shuffledIndices.indexOf(q.answerIndex)
      };
    });

    activeSim = {
      mode,
      questions: preparedQuestions,
      answers: new Array(preparedQuestions.length).fill(null),
      currentIndex: 0,
      secondsRemaining: DB.examInfo.durationSeconds
    };

    document.getElementById("simSetupPanel").style.display = "none";
    document.getElementById("simResultPanel").style.display = "none";
    document.getElementById("simRunnerPanel").style.display = "block";

    startSimTimer();
    renderSimQuestion();
  }

  function startSimTimer() {
    clearInterval(simTimerInterval);
    updateTimerDisplay();
    simTimerInterval = setInterval(() => {
      if (!activeSim) return;
      activeSim.secondsRemaining--;
      updateTimerDisplay();
      if (activeSim.secondsRemaining <= 0) {
        finishSimulation();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    if (!activeSim) return;
    const s = Math.max(0, activeSim.secondsRemaining);
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    document.getElementById("simTimerDisplay").textContent = `${h}:${m}:${sec}`;
  }

  function renderSimQuestion() {
    if (!activeSim) return;
    const idx = activeSim.currentIndex;
    const q = activeSim.questions[idx];
    const subj = getSubjectById(q.subjectId);
    const letters = ["A", "B", "C", "D", "E"];

    document.getElementById("simCurrentTag").textContent = `${subj.name} • ${q.source}`;
    document.getElementById("simProgressText").textContent = `Questão ${idx + 1} de ${activeSim.questions.length}`;

    // Dots de navegação
    const dotsEl = document.getElementById("simQuestionDots");
    dotsEl.innerHTML = activeSim.questions
      .map((_, i) => {
        const cls = [
          "dot-btn",
          i === idx ? "current" : "",
          activeSim.answers[i] !== null ? "answered" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button class="${cls}" data-dot="${i}">${i + 1}</button>`;
      })
      .join("");

    dotsEl.querySelectorAll("[data-dot]").forEach((b) => {
      b.addEventListener("click", () => {
        activeSim.currentIndex = Number(b.getAttribute("data-dot"));
        renderSimQuestion();
      });
    });

    // Enunciado e alternativas
    const qArea = document.getElementById("simQuestionArea");
    qArea.innerHTML = `
      <div>
        <span class="tag tag-${q.cargo}">${q.cargo}</span>
        ${q.isTrap ? `<span class="tag tag-TRAP ml-1">PEGADINHA</span>` : ""}
      </div>
      <div class="question-stem">${escapeHTML(q.stem)}</div>
      <div class="options-list">
        ${q.shuffledOptions
          .map(
            (opt, optIdx) => `
          <button class="option-btn ${activeSim.answers[idx] === optIdx ? "selected" : ""}" data-opt="${optIdx}">
            <span class="option-letter">${letters[optIdx]})</span>
            <span>${escapeHTML(opt)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    qArea.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSim.answers[idx] = Number(btn.getAttribute("data-opt"));
        renderSimQuestion();
      });
    });

    document.getElementById("simPrevBtn").disabled = idx === 0;
    document.getElementById("simNextBtn").disabled = idx === activeSim.questions.length - 1;
  }

  function finishSimulation() {
    if (!activeSim) return;
    clearInterval(simTimerInterval);

    const total = activeSim.questions.length;
    let correct = 0;
    const bySubject = {};
    const letters = ["A", "B", "C", "D", "E"];

    activeSim.questions.forEach((q, idx) => {
      const chosen = activeSim.answers[idx];
      const isRight = chosen === q.correctShuffledIndex;
      if (!bySubject[q.subjectId]) {
        bySubject[q.subjectId] = { total: 0, correct: 0 };
      }
      bySubject[q.subjectId].total++;

      if (isRight) {
        correct++;
        bySubject[q.subjectId].correct++;
        // Remove do caderno de erros se acertou
        state.errorIds = state.errorIds.filter((id) => id !== q.id);
      } else {
        // Adiciona ao caderno de erros
        if (!state.errorIds.includes(q.id)) {
          state.errorIds.push(q.id);
        }
      }
    });

    const score = Number(((correct / total) * 100).toFixed(2));
    const passed = score >= DB.examInfo.minScore;

    state.history.push({
      date: new Date().toISOString(),
      mode: activeSim.mode,
      score,
      passed,
      total,
      correct
    });
    saveState();
    document.getElementById("navErrorCount").textContent = state.errorIds.length;

    document.getElementById("simRunnerPanel").style.display = "none";
    const resultPanel = document.getElementById("simResultPanel");
    resultPanel.style.display = "block";

    const subjBreakdownHTML = Object.entries(bySubject)
      .map(([sId, st]) => {
        const s = getSubjectById(sId);
        const pct = Math.round((st.correct / st.total) * 100);
        return `<li><strong>${escapeHTML(s.name)}:</strong> ${st.correct}/${st.total} (${pct}%)</li>`;
      })
      .join("");

    const questionsReviewHTML = activeSim.questions
      .map((q, idx) => {
        const chosen = activeSim.answers[idx];
        const isRight = chosen === q.correctShuffledIndex;
        return `
        <div class="review-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>Questão ${idx + 1} — ${isRight ? "✅ Acertou" : "❌ Errou"}</strong>
            <small class="muted">${escapeHTML(q.source)}</small>
          </div>
          <p class="question-stem">${escapeHTML(q.stem)}</p>
          <div>
            ${q.shuffledOptions
              .map((opt, optIdx) => {
                const isCorrectOpt = optIdx === q.correctShuffledIndex;
                const isWrongChosen = optIdx === chosen && !isCorrectOpt;
                const cls = isCorrectOpt ? "exp-item correct" : isWrongChosen ? "exp-item wrong-chosen" : "exp-item";
                return `
                <div class="${cls}">
                  <strong>${letters[optIdx]}) ${escapeHTML(opt)}</strong>
                  ${isCorrectOpt ? " <em>(Gabarito)</em>" : ""}
                  ${isWrongChosen ? " <em>(Sua resposta)</em>" : ""}
                  <div class="muted" style="margin-top:0.25rem;">${escapeHTML(q.shuffledExplanations[optIdx])}</div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      `;
      })
      .join("");

    resultPanel.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2>Resultado do Simulado</h2>
          <button id="btnNewSim" class="btn btn-primary">Fazer Novo Simulado</button>
        </div>

        <div class="alert ${passed ? "alert-success" : "alert-warning"}">
          <strong>Nota Final: ${score} / 100</strong> — ${
      passed
        ? "APROVADO (atingiu o mínimo de 50 pontos do edital!)"
        : "ABAIXO DO MÍNIMO (mínimo exigido no edital: 50 pontos)"
    }
          <br/>Acertos: ${correct} de ${total} questões.
        </div>

        <h3 class="mt-1">Desempenho por Matéria</h3>
        <ul style="padding-left:1.25rem;margin-top:0.5rem;">${subjBreakdownHTML}</ul>
      </div>

      <div class="card mt-1">
        <h2>Gabarito Comentado Alternativa por Alternativa</h2>
        ${questionsReviewHTML}
      </div>
    `;

    document.getElementById("btnNewSim").addEventListener("click", () => {
      activeSim = null;
      resultPanel.style.display = "none";
      document.getElementById("simSetupPanel").style.display = "block";
      updateSimSetupUI();
    });
  }

  // ---------- VIEW 5: CADERNO DE ERROS ----------
  function renderErrorNotebook() {
    const listEl = document.getElementById("errorNotebookList");
    const errQuestions = getAllQuestions().filter((q) => state.errorIds.includes(q.id));
    const letters = ["A", "B", "C", "D", "E"];

    if (errQuestions.length === 0) {
      listEl.innerHTML = `<div class="alert alert-success">Parabéns! Nenhuma questão errada pendente no seu Caderno de Erros.</div>`;
      return;
    }

    listEl.innerHTML = errQuestions
      .map((q) => {
        const subj = getSubjectById(q.subjectId);
        return `
        <div class="review-question-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="tag tag-${q.cargo}">${escapeHTML(subj.name)}</span>
            <small class="muted">${escapeHTML(q.source)}</small>
          </div>
          <p class="question-stem">${escapeHTML(q.stem)}</p>
          <div class="exp-item correct">
            <strong>Gabarito: ${letters[q.answerIndex]}) ${escapeHTML(q.options[q.answerIndex])}</strong>
            <p class="mt-1">${escapeHTML(q.explanations[q.answerIndex])}</p>
          </div>
        </div>
      `;
      })
      .join("");
  }

  // ---------- VIEW 6: BACKUP & IMPORTAÇÃO ----------
  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-estudos-osasco-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        state = { ...structuredClone(defaultState), ...imported };
        saveState();
        applyTheme();
        document.getElementById("cargoSelect").value = state.cargo;
        populateFilters();
        renderDashboard();
        alert("Progresso importado com sucesso!");
      } catch (err) {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  }

  function importCustomQuestions() {
    const raw = document.getElementById("importQuestionsTextarea").value.trim();
    const feedback = document.getElementById("importFeedback");
    if (!raw) return;

    try {
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) throw new Error("O JSON deve ser um array de questões.");

      let added = 0;
      arr.forEach((q, i) => {
        if (!q.stem || !Array.isArray(q.options) || q.options.length !== 5 || typeof q.answerIndex !== "number") {
          throw new Error(`Questão na posição ${i} inválida (exige stem, 5 options e answerIndex de 0 a 4).`);
        }
        state.customQuestions.push({
          id: q.id || `custom-${Date.now()}-${i}`,
          subjectId: q.subjectId || "especificos_comuns",
          topicId: q.topicId || "com-sql",
          cargo: q.cargo || "AMBOS",
          source: q.source || "Prova Anterior Importada",
          isTrap: Boolean(q.isTrap),
          stem: q.stem,
          options: q.options,
          answerIndex: q.answerIndex,
          explanations: Array.isArray(q.explanations) && q.explanations.length === 5
            ? q.explanations
            : q.options.map((_, idx) => (idx === q.answerIndex ? "Alternativa correta conforme gabarito importado." : "Alternativa incorreta."))
        });
        added++;
      });

      saveState();
      feedback.innerHTML = `<div class="alert alert-success">${added} questão(ões) importada(s) com sucesso!</div>`;
      document.getElementById("importQuestionsTextarea").value = "";
      renderDashboard();
    } catch (err) {
      feedback.innerHTML = `<div class="alert alert-warning">Erro ao importar: ${escapeHTML(err.message)}</div>`;
    }
  }

  // ---------- Inicialização e Eventos ----------
  function init() {
    applyTheme();
    document.getElementById("cargoSelect").value = state.cargo;
    populateFilters();
    updateCountdown();
    setInterval(updateCountdown, 60000);

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
    });

    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("cargoSelect").addEventListener("change", (e) => {
      state.cargo = e.target.value;
      saveState();
      populateFilters();
      const activeView = document.querySelector(".view.active").id.replace("view-", "");
      switchView(activeView);
    });

    // Filtros Revisão e Pegadinhas
    document.getElementById("revSubjectFilter").addEventListener("change", renderRevisionList);
    document.getElementById("revStatusFilter").addEventListener("change", renderRevisionList);
    document.getElementById("revSearchInput").addEventListener("input", renderRevisionList);
    document.getElementById("trapSubjectFilter").addEventListener("change", renderTraps);

    document.getElementById("startTrapQuizBtn").addEventListener("click", () => {
      switchView("simulados");
      document.getElementById("simModeSelect").value = "PEGADINHAS";
      updateSimSetupUI();
      startSimulation();
    });

    // Simulados
    document.getElementById("simModeSelect").addEventListener("change", updateSimSetupUI);
    document.getElementById("simSubjectSelect").addEventListener("change", updateSimSetupUI);
    document.getElementById("simTopicSelect").addEventListener("change", updateSimSetupUI);
    document.getElementById("simQtyInput").addEventListener("input", updateSimSetupUI);
    document.getElementById("startSimBtn").addEventListener("click", startSimulation);

    document.getElementById("simPrevBtn").addEventListener("click", () => {
      if (activeSim && activeSim.currentIndex > 0) {
        activeSim.currentIndex--;
        renderSimQuestion();
      }
    });

    document.getElementById("simNextBtn").addEventListener("click", () => {
      if (activeSim && activeSim.currentIndex < activeSim.questions.length - 1) {
        activeSim.currentIndex++;
        renderSimQuestion();
      }
    });

    document.getElementById("simFinishBtn").addEventListener("click", () => {
      if (confirm("Deseja encerrar o simulado e ver o gabarito comentado?")) {
        finishSimulation();
      }
    });

    // Caderno de erros
    document.getElementById("practiceErrorsBtn").addEventListener("click", () => {
      switchView("simulados");
      document.getElementById("simModeSelect").value = "ERRADAS";
      updateSimSetupUI();
      startSimulation();
    });

    document.getElementById("clearErrorsBtn").addEventListener("click", () => {
      if (confirm("Limpar todas as questões do Caderno de Erros?")) {
        state.errorIds = [];
        saveState();
        renderErrorNotebook();
        renderDashboard();
      }
    });

    // Backup & Importação
    document.getElementById("exportProgressBtn").addEventListener("click", exportProgress);
    document.getElementById("importProgressInput").addEventListener("change", (e) => {
      if (e.target.files[0]) importProgress(e.target.files[0]);
    });
    document.getElementById("resetAllProgressBtn").addEventListener("click", () => {
      if (confirm("Tem certeza que deseja apagar todo o seu progresso?")) {
        state = structuredClone(defaultState);
        saveState();
        applyTheme();
        renderDashboard();
      }
    });
    document.getElementById("importQuestionsBtn").addEventListener("click", importCustomQuestions);
    document.getElementById("clearCustomQuestionsBtn").addEventListener("click", () => {
      if (confirm("Remover todas as questões importadas manualmente?")) {
        state.customQuestions = [];
        saveState();
        renderDashboard();
      }
    });

    // Navegação por teclado no simulado (Setas e teclas A-E)
    document.addEventListener("keydown", (e) => {
      if (!activeSim || document.getElementById("simRunnerPanel").style.display === "none") return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

      if (e.key === "ArrowRight" && activeSim.currentIndex < activeSim.questions.length - 1) {
        activeSim.currentIndex++;
        renderSimQuestion();
      } else if (e.key === "ArrowLeft" && activeSim.currentIndex > 0) {
        activeSim.currentIndex--;
        renderSimQuestion();
      } else {
        const keyUpper = e.key.toUpperCase();
        const map = { A: 0, B: 1, C: 2, D: 3, E: 4 };
        if (keyUpper in map) {
          activeSim.answers[activeSim.currentIndex] = map[keyUpper];
          renderSimQuestion();
        }
      }
    });

    renderDashboard();
  }

  init();
})();