/**
 * Módulo: Sincronização Automática na Nuvem (Firebase Realtime Database)
 * Sincroniza questões erradas, questões dominadas e histórico de simulados
 * entre múltiplos dispositivos (casa, trabalho, Vercel) automaticamente.
 */
(function () {
  "use strict";

  // 1. COLE AQUI AS CREDENCIAIS DO SEU PROJETO FIREBASE:
  const firebaseConfig = {
    apiKey: "AIzaSyC3dJNNW39bUp7Mg1_zDxsXV33pnkHtsvo",
    authDomain: "concurso-gabriel.firebaseapp.com",
    databaseURL: "https://concurso-gabriel-default-rtdb.europe-west1.firebasedatabase.app/",
    projectId: "concurso-gabriel",
    storageBucket: "concurso-gabriel.firebasestorage.app",
    messagingSenderId: "519981434184",
    appId: "1:519981434184:web:84e52b46ccf93b2c4adf7d"
  };

  // Caminho exclusivo dos seus dados no Realtime Database
  const DB_NODE_PATH = "estudos_osasco/gabriel_2026";

  // Chaves utilizadas pelos módulos simulado_real.js e radar_aprovacao.js
  const SYNC_KEYS = [
    "osasco_avancasp_wrong_ids_v1",
    "osasco_avancasp_mastered_ids_v1",
    "osasco_avancasp_exam_history_v1"
  ];

  let dbRef = null;
  let isApplyingRemote = false;

  // Injeta selo discreto de status de sincronização no canto inferior direito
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
      background: rgba(15, 23, 42, 0.88);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #94a3b8;
      box-shadow: 0 6px 20px rgba(0,0,0,0.4);
      pointer-events: none;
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
        console.error("Erro ao salvar no Firebase:", err);
        updateStatus("⚠️ Offline (salvo localmente)", "#f87171");
      });
  }

  // Intercepta localStorage.setItem para disparar upload automático sempre que você responder algo
  function hookLocalStorage() {
    const originalSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      originalSetItem(key, value);
      if (SYNC_KEYS.includes(key) && !isApplyingRemote) {
        pushLocalToCloud();
      }
    };
  }

  // Mescla listas locais e remotas sem perder histórico
  function mergeData(localSnap, remoteSnap) {
    const mergedWrong = new Set([
      ...(localSnap.osasco_avancasp_wrong_ids_v1 || []),
      ...(remoteSnap.osasco_avancasp_wrong_ids_v1 || [])
    ]);
    const mergedMastered = new Set([
      ...(localSnap.osasco_avancasp_mastered_ids_v1 || []),
      ...(remoteSnap.osasco_avancasp_mastered_ids_v1 || [])
    ]);

    // Se a nuvem for mais recente, prevalece o estado exato da nuvem
    if ((remoteSnap.updatedAt || 0) >= (localSnap.updatedAt || 0)) {
      return {
        osasco_avancasp_wrong_ids_v1: remoteSnap.osasco_avancasp_wrong_ids_v1 || [],
        osasco_avancasp_mastered_ids_v1: remoteSnap.osasco_avancasp_mastered_ids_v1 || [],
        osasco_avancasp_exam_history_v1: remoteSnap.osasco_avancasp_exam_history_v1 || []
      };
    }

    return {
      osasco_avancasp_wrong_ids_v1: Array.from(mergedWrong),
      osasco_avancasp_mastered_ids_v1: Array.from(mergedMastered),
      osasco_avancasp_exam_history_v1:
        localSnap.osasco_avancasp_exam_history_v1 ||
        remoteSnap.osasco_avancasp_exam_history_v1 ||
        []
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
      updateStatus("⚠️ Configure firebaseConfig em firebase_sync.js", "#fbbf24");
      return;
    }

    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }

    dbRef = firebase.database().ref(DB_NODE_PATH);

    // Escuta alterações em tempo real da nuvem (sincroniza automaticamente entre dispositivos)
    dbRef.on(
      "value",
      (snapshot) => {
        const remoteData = snapshot.val();
        if (!remoteData) {
          // Primeira execução: sobe os dados locais atuais para a nuvem
          pushLocalToCloud();
          return;
        }

        const localData = readLocalSnapshot();
        const finalState = mergeData(localData, remoteData);

        isApplyingRemote = true;
        try {
          SYNC_KEYS.forEach((key) => {
            const currentRaw = localStorage.getItem(key) || "[]";
            const incomingRaw = JSON.stringify(finalState[key] || []);
            if (currentRaw !== incomingRaw) {
              localStorage.setItem(key, incomingRaw);
            }
          });
        } finally {
          isApplyingRemote = false;
        }

        // Atualiza o contador de questões erradas na barra superior, se visível
        const badge = document.getElementById("sr-wrong-count-badge");
        if (badge && Array.isArray(finalState.osasco_avancasp_wrong_ids_v1)) {
          badge.textContent = String(finalState.osasco_avancasp_wrong_ids_v1.length);
        }

        const hora = new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        });
        updateStatus(`☁️ Sincronizado (${hora})`, "#4ade80");
      },
      (error) => {
        console.error("Falha na escuta do Firebase:", error);
        updateStatus("⚠️ Erro de permissão no Firebase", "#f87171");
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFirebaseSync);
  } else {
    initFirebaseSync();
  }
})();