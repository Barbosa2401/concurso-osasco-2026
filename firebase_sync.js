/**
 * Módulo: Sincronização Automática na Nuvem (Firebase Realtime Database)
 * Com diagnóstico automático de conexão e fallback caso WebSocket seja bloqueado.
 */
(function () {
  "use strict";

  // 1. COLE AQUI AS CREDENCIAIS EXATAS DO SEU PROJETO FIREBASE:
  const firebaseConfig = {
  apiKey: "AIzaSyC3dJNNW39bUp7Mg1_zDxsXV33pnkHtsvo",
  authDomain: "concurso-gabriel.firebaseapp.com",
  databaseURL: "https://concurso-gabriel-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "concurso-gabriel",
  storageBucket: "concurso-gabriel.firebasestorage.app",
  messagingSenderId: "519981434184",
  appId: "1:519981434184:web:84e52b46ccf93b2c4adf7d"
};

  const DB_NODE_PATH = "estudos_osasco/gabriel_2026";
  const SYNC_KEYS = [
    "osasco_avancasp_wrong_ids_v1",
    "osasco_avancasp_mastered_ids_v1",
    "osasco_avancasp_exam_history_v1"
  ];

  let dbRef = null;
  let isApplyingRemote = false;
  let connectedOnce = false;

  function createStatusPill() {
    if (document.getElementById("fb-sync-pill")) return;
    const pill = document.createElement("div");
    pill.id = "fb-sync-pill";
    pill.style.cssText = `
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 9998;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 600;
      background: rgba(15, 23, 42, 0.92);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #94a3b8;
      box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    `;
    pill.textContent = "☁️ Conectando nuvem...";
    document.body.appendChild(pill);
  }

  function updateStatus(text, color) {
    const pill = document.getElementById("fb-sync-pill");
    if (pill) {
      pill.textContent = text;
      pill.style.color = color || "#38bdf8";
    }
  }

  function readLocalSnapshot() {
    const snapshot = {};
    SYNC_KEYS.forEach((key) => {
      try {
        const raw = localStorage.getItem(key);
        snapshot[key] = raw ? JSON.parse(raw) : [];
      } catch (e) {
        snapshot[key] = [];
      }
    });
    snapshot.updatedAt = Date.now();
    return snapshot;
  }

  function pushLocalToCloud() {
    if (!dbRef || isApplyingRemote) return;
    updateStatus("☁️ Salvando progresso...", "#fbbf24");
    const payload = readLocalSnapshot();
    dbRef
      .set(payload)
      .then(() => {
        const hora = new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        });
        updateStatus(`☁️ Sincronizado (${hora})`, "#4ade80");
      })
      .catch((err) => {
        console.error("Erro ao gravar no Firebase:", err);
        updateStatus(`⚠️ Erro Firebase: ${err.code || "verifique Regras/URL"}`, "#f87171");
      });
  }

  function hookLocalStorage() {
    const originalSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      originalSetItem(key, value);
      if (SYNC_KEYS.includes(key) && !isApplyingRemote) {
        pushLocalToCloud();
      }
    };
  }

  function initFirebaseSync() {
    createStatusPill();
    hookLocalStorage();

    if (
      typeof firebase === "undefined" ||
      !FIREBASE_CONFIG.apiKey ||
      FIREBASE_CONFIG.apiKey === "SUA_API_KEY_AQUI"
    ) {
      updateStatus("⚠️ Falta colar firebaseConfig em firebase_sync.js", "#fbbf24");
      return;
    }

    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      dbRef = firebase.database().ref(DB_NODE_PATH);
    } catch (initErr) {
      console.error("Erro init Firebase:", initErr);
      updateStatus("⚠️ Config Firebase inválida (F12)", "#f87171");
      return;
    }

    // Alerta claro se passar de 7 segundos sem resposta do servidor
    const timeoutGuard = setTimeout(() => {
      if (!connectedOnce) {
        updateStatus("⚠️ Sem resposta: confira databaseURL e Regras (F12)", "#fbbf24");
      }
    }, 7000);

    dbRef.on(
      "value",
      (snapshot) => {
        connectedOnce = true;
        clearTimeout(timeoutGuard);

        const remoteData = snapshot.val();
        if (!remoteData) {
          pushLocalToCloud();
          return;
        }

        const localData = readLocalSnapshot();
        const useRemote = (remoteData.updatedAt || 0) >= (localData.updatedAt || 0);

        isApplyingRemote = true;
        try {
          SYNC_KEYS.forEach((key) => {
            const merged = useRemote
              ? remoteData[key] || []
              : Array.from(new Set([...(localData[key] || []), ...(remoteData[key] || [])]));
            localStorage.setItem(key, JSON.stringify(merged));
          });
        } finally {
          isApplyingRemote = false;
        }

        const badge = document.getElementById("sr-wrong-count-badge");
        const wrongList = JSON.parse(localStorage.getItem("osasco_avancasp_wrong_ids_v1") || "[]");
        if (badge) badge.textContent = String(wrongList.length);

        const hora = new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        });
        updateStatus(`☁️ Sincronizado (${hora})`, "#4ade80");
      },
      (error) => {
        connectedOnce = true;
        clearTimeout(timeoutGuard);
        console.error("Erro Firebase Realtime Database:", error);
        updateStatus(`⚠️ Erro: ${error.code || "Permissão negada"}`, "#f87171");
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFirebaseSync);
  } else {
    initFirebaseSync();
  }
})();