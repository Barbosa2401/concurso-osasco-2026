/**
 * Módulo: Sincronização Automática na Nuvem (Firebase Realtime Database)
 * Projeto: estudos-osasco-gabriel (us-central1)
 */
(function () {
  "use strict";

  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCFJDtmiAO3C_QMHJ4fsRD3WqKK2lWZ4lg",
    authDomain: "estudos-osasco-gabriel.firebaseapp.com",
    databaseURL: "https://estudos-osasco-gabriel-default-rtdb.firebaseio.com",
    projectId: "estudos-osasco-gabriel",
    storageBucket: "estudos-osasco-gabriel.firebasestorage.app",
    messagingSenderId: "584026218724",
    appId: "1:584026218724:web:cc97f5e25e4ef0cf03ccf1"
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

  function shouldSyncKey(key) {
    return SYNC_KEYS.includes(key) || key.startsWith("osasco_");
  }

  function readLocalSnapshot() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && shouldSyncKey(key)) {
        try {
          data[key] = JSON.parse(localStorage.getItem(key));
        } catch (e) {
          data[key] = localStorage.getItem(key);
        }
      }
    }
    return {
      data,
      updatedAt: Date.now()
    };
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
        updateStatus(`⚠️ Erro Firebase: ${err.code || "verifique Regras"}`, "#f87171");
      });
  }

  function hookLocalStorage() {
    const originalSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      originalSetItem(key, value);
      if (shouldSyncKey(key) && !isApplyingRemote) {
        pushLocalToCloud();
      }
    };
  }

  function initFirebaseSync() {
    createStatusPill();
    hookLocalStorage();

    if (typeof firebase === "undefined") {
      updateStatus("⚠️ SDK do Firebase não encontrado no HTML", "#f87171");
      return;
    }

    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      dbRef = firebase.database().ref(DB_NODE_PATH);
    } catch (initErr) {
      console.error("Erro init Firebase:", initErr);
      updateStatus("⚠️ Erro ao iniciar Firebase (F12)", "#f87171");
      return;
    }

    const timeoutGuard = setTimeout(() => {
      if (!connectedOnce) {
        updateStatus("⚠️ Sem resposta: confira Regras no Firebase (F12)", "#fbbf24");
      }
    }, 7000);

    dbRef.on(
      "value",
      (snapshot) => {
        connectedOnce = true;
        clearTimeout(timeoutGuard);

        const remotePayload = snapshot.val();
        if (!remotePayload || !remotePayload.data) {
          pushLocalToCloud();
          return;
        }

        const remoteData = remotePayload.data;

        isApplyingRemote = true;
        try {
          Object.keys(remoteData).forEach((key) => {
            if (shouldSyncKey(key)) {
              const value =
                typeof remoteData[key] === "string"
                  ? remoteData[key]
                  : JSON.stringify(remoteData[key]);
              localStorage.setItem(key, value);
            }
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