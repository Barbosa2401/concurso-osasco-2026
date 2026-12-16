/**
 * Módulo: Player de Videoaulas Embutido no Próprio Site
 * - Converte links externos do YouTube em reprodução interna via modal iframe (16:9)
 * - Permite colar qualquer link de vídeo/playlist do YouTube e assistir sem sair da página
 * - Inclui atalhos de videoaulas organizadas por disciplina do edital Avança SP
 */
(function () {
  "use strict";

  const PLAYLISTS_EDITAL = [
    {
      subject: "Língua Portuguesa (Avança SP)",
      title: "Crase, Concordância, Regência e Interpretação",
      query: "aula concurso crase concordancia verbal nominal banca avanca sp"
    },
    {
      subject: "Matemática e RLM",
      title: "Proposições, Tabela-Verdade, Porcentagem e Juros",
      query: "raciocinio logico proposicoes tabela verdade concurso avanca sp"
    },
    {
      subject: "Redes e Segurança da Informação",
      title: "Modelo OSI, TCP/IP, Sub-redes IPv4, Criptografia e LGPD",
      query: "redes de computadores modelo osi tcp ip subredes concurso ti"
    },
    {
      subject: "Windows Server, Linux e Suporte",
      title: "Active Directory, GPO, Comandos Linux e Backup",
      query: "active directory gpo linux comandos essenciais concurso ti"
    },
    {
      subject: "Programação, Banco de Dados e OWASP",
      title: "SQL JOINs, SOLID, Padrões GoF e Segurança Web",
      query: "sql join solid design patterns gof owasp top 10 concurso"
    }
  ];

  // Extrai ID de vídeo ou playlist de qualquer URL do YouTube
  function parseYouTubeUrl(rawUrl) {
    try {
      const url = new URL(rawUrl, window.location.href);
      const host = url.hostname.replace(/^www\./, "");

      if (host === "youtu.be") {
        const videoId = url.pathname.replace("/", "").split("/")[0];
        const listId = url.searchParams.get("list");
        if (videoId) {
          return {
            type: "video",
            embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0${listId ? `&list=${encodeURIComponent(listId)}` : ""}`
          };
        }
      }

      if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
        const videoId = url.searchParams.get("v");
        const listId = url.searchParams.get("list");
        const searchQuery = url.searchParams.get("search_query");

        if (videoId) {
          return {
            type: "video",
            embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0${listId ? `&list=${encodeURIComponent(listId)}` : ""}`
          };
        }
        if (listId) {
          return {
            type: "playlist",
            embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(listId)}&autoplay=1&rel=0`
          };
        }
        if (url.pathname.startsWith("/embed/")) {
          return {
            type: "embed",
            embedUrl: rawUrl
          };
        }
        if (searchQuery) {
          return {
            type: "search",
            query: searchQuery,
            externalUrl: rawUrl
          };
        }
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById("pv-embed-styles")) return;
    const style = document.createElement("style");
    style.id = "pv-embed-styles";
    style.textContent = `
      .pv-inline-badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-left: 8px;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        border: 1px solid rgba(239, 68, 68, 0.5);
        background: rgba(220, 38, 38, 0.22);
        color: #fca5a5;
        transition: background 0.15s ease, transform 0.15s ease;
      }
      .pv-inline-badge:hover {
        background: rgba(220, 38, 38, 0.45);
        color: #fff;
        transform: translateY(-1px);
      }
      .pv-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 20px;
        margin: 0 0 18px 0;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.78);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(239, 68, 68, 0.3);
        color: #f8fafc;
      }
      .pv-bar-form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        flex: 1;
        min-width: 260px;
        justify-content: flex-end;
      }
      .pv-input {
        flex: 1;
        min-width: 210px;
        max-width: 380px;
        padding: 9px 13px;
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: rgba(30, 41, 59, 0.9);
        color: #f8fafc;
        font-size: 0.85rem;
      }
      .pv-btn {
        cursor: pointer;
        border: 1px solid rgba(248, 113, 113, 0.45);
        border-radius: 10px;
        padding: 9px 14px;
        font-size: 0.85rem;
        font-weight: 700;
        color: #fff;
        background: linear-gradient(135deg, #dc2626, #b91c1c);
      }
      .pv-btn-secondary {
        background: rgba(30, 41, 59, 0.9);
        border-color: rgba(148, 163, 184, 0.3);
      }
      #pv-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 18px;
        background: rgba(2, 6, 23, 0.84);
        backdrop-filter: blur(8px);
      }
      .pv-modal-box {
        width: 100%;
        max-width: 920px;
        border-radius: 16px;
        background: #0f172a;
        border: 1px solid rgba(148, 163, 184, 0.28);
        padding: 18px;
        color: #f8fafc;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      }
      .pv-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
      }
      .pv-aspect-16-9 {
        position: relative;
        width: 100%;
        padding-top: 56.25%;
        border-radius: 12px;
        overflow: hidden;
        background: #020617;
      }
      .pv-aspect-16-9 iframe {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
      }
      .pv-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }
      .pv-chip {
        cursor: pointer;
        padding: 6px 11px;
        border-radius: 999px;
        font-size: 0.78rem;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(30, 41, 59, 0.85);
        color: #e2e8f0;
      }
      .pv-chip:hover {
        border-color: #f87171;
        color: #fff;
      }
    `;
    document.head.appendChild(style);
  }

  function createModal() {
    if (document.getElementById("pv-modal-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "pv-modal-overlay";
    overlay.innerHTML = `
      <div class="pv-modal-box">
        <div class="pv-modal-header">
          <div>
            <strong id="pv-modal-title" style="font-size:1rem;">Player de Videoaula — Sem Sair do Site</strong>
            <div id="pv-modal-sub" style="font-size:0.8rem;color:#94a3b8;">Cole abaixo qualquer link de vídeo ou playlist do YouTube para trocar a aula</div>
          </div>
          <div style="display:flex;gap:8px;">
            <a id="pv-external-fallback" href="#" target="_blank" rel="noopener noreferrer" class="pv-btn pv-btn-secondary" style="text-decoration:none;">Abrir no YouTube ↗</a>
            <button type="button" class="pv-btn" id="pv-close-modal">Fechar ✕</button>
          </div>
        </div>

        <div id="pv-player-container" class="pv-aspect-16-9"></div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
          <input type="text" id="pv-modal-url-input" class="pv-input" style="max-width:none;" placeholder="Cole o link do vídeo ou playlist do YouTube aqui (ex: https://www.youtube.com/watch?v=...)">
          <button type="button" class="pv-btn" id="pv-modal-load-btn">Carregar Vídeo</button>
        </div>

        <div class="pv-presets">
          ${PLAYLISTS_EDITAL.map(
            (p) =>
              `<button type="button" class="pv-chip" data-pv-query="${encodeURIComponent(p.query)}" data-pv-label="${p.subject}">▶ ${p.subject}</button>`
          ).join("")}
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeModal = () => {
      overlay.style.display = "none";
      const container = document.getElementById("pv-player-container");
      if (container) container.innerHTML = ""; // Interrompe o áudio ao fechar
    };

    document.getElementById("pv-close-modal").addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });

    document.getElementById("pv-modal-load-btn").addEventListener("click", () => {
      const val = document.getElementById("pv-modal-url-input").value.trim();
      if (val) openPlayer(val, "Videoaula Carregada");
    });

    document.querySelectorAll("[data-pv-query]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = decodeURIComponent(chip.getAttribute("data-pv-query"));
        const label = chip.getAttribute("data-pv-label");
        openPlayerBySearch(q, label);
      });
    });
  }

  function openPlayerBySearch(query, title) {
    const overlay = document.getElementById("pv-modal-overlay");
    const container = document.getElementById("pv-player-container");
    const titleEl = document.getElementById("pv-modal-title");
    const extLink = document.getElementById("pv-external-fallback");

    const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    if (titleEl) titleEl.textContent = title || "Videoaula";
    if (extLink) extLink.href = ytSearchUrl;

    // Usa o player embutido com busca dinâmica listType=search
    const embedSearchUrl = `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=1&rel=0`;
    container.innerHTML = `<iframe src="${embedSearchUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    overlay.style.display = "flex";
  }

  function openPlayer(rawUrl, customTitle) {
    const parsed = parseYouTubeUrl(rawUrl);
    const overlay = document.getElementById("pv-modal-overlay");
    const container = document.getElementById("pv-player-container");
    const titleEl = document.getElementById("pv-modal-title");
    const extLink = document.getElementById("pv-external-fallback");

    if (!parsed) {
      // Se o usuário digitou termos de busca em vez de URL, busca direto no player
      openPlayerBySearch(rawUrl, customTitle || `Busca: ${rawUrl}`);
      return;
    }

    if (parsed.type === "search") {
      openPlayerBySearch(parsed.query, customTitle || parsed.query);
      return;
    }

    if (titleEl) titleEl.textContent = customTitle || "Videoaula no Próprio Site";
    if (extLink) extLink.href = rawUrl;

    container.innerHTML = `<iframe src="${parsed.embedUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    overlay.style.display = "flex";
  }

  // Varre a página e transforma links do YouTube para abrirem no player interno
  function enhanceYouTubeLinks(rootNode) {
    const anchors = (rootNode || document).querySelectorAll(
      'a[href*="youtube.com"], a[href*="youtu.be"]'
    );

    anchors.forEach((a) => {
      if (a.id === "pv-external-fallback" || a.dataset.pvBound === "1") return;
      a.dataset.pvBound = "1";

      const href = a.getAttribute("href");
      const label = (a.textContent || "").trim() || "Videoaula do Canal";

      // Ao clicar no próprio link, abre direto no modal sem mudar de página
      a.addEventListener("click", (e) => {
        e.preventDefault();
        openPlayer(href, label);
      });

      // Adiciona indicador visual discreto de reprodução interna
      const badge = document.createElement("span");
      badge.className = "pv-inline-badge";
      badge.textContent = "▶ Assistir aqui";
      a.appendChild(badge);
    });
  }

  function mountTopVideoBar() {
    if (document.getElementById("pv-top-bar")) return;

    const bar = document.createElement("section");
    bar.id = "pv-top-bar";
    bar.className = "pv-bar";
    bar.innerHTML = `
      <div>
        <strong style="font-size:0.94rem;">Player de Videoaulas Integrado</strong>
        <div style="font-size:0.8rem;color:#94a3b8;">Clique em qualquer vídeo do site ou cole um link do YouTube para assistir aqui mesmo.</div>
      </div>
      <div class="pv-bar-form">
        <input type="text" id="pv-quick-url" class="pv-input" placeholder="Cole link do YouTube ou tema da aula...">
        <button type="button" class="pv-btn" id="pv-quick-play">▶ Assistir no Site</button>
      </div>
    `;

    const target =
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.body;

    target.insertBefore(bar, target.firstChild);

    document.getElementById("pv-quick-play").addEventListener("click", () => {
      const val = document.getElementById("pv-quick-url").value.trim();
      if (val) {
        openPlayer(val, "Player de Videoaula");
      } else {
        openPlayerBySearch("concurso publico avanca sp lingua portuguesa", "Videoaulas Avança SP");
      }
    });

    document.getElementById("pv-quick-url").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        document.getElementById("pv-quick-play").click();
      }
    });
  }

  function init() {
    injectStyles();
    createModal();
    mountTopVideoBar();
    enhanceYouTubeLinks(document);

    // Observa mudanças dinâmicas nas abas (quando você troca de disciplina/tópico no app.js)
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            enhanceYouTubeLinks(node);
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();