window.OSASCO_DB = {
  examInfo: {
    title: "Concurso Público 01/2026 — Câmara Municipal de Osasco",
    board: "Instituto Avança SP",
    dateISO: "2027-02-14T09:00:00-03:00",
    durationSeconds: 3 * 60 * 60, // 3 horas
    minScore: 50,
    cargos: {
      ANALISTA: {
        id: "ANALISTA",
        name: "Analista de Sistemas e Suporte (09h00)",
        totalQuestions: 50,
        distribution: {
          portugues: 10,
          matematica_rlm: 10,
          especificos: 30
        }
      },
      PROGRAMADOR: {
        id: "PROGRAMADOR",
        name: "Programador de Computador (14h30)",
        totalQuestions: 40,
        distribution: {
          portugues: 10,
          matematica_rlm: 10,
          especificos: 20
        }
      }
    }
  },

  subjects: [
    {
      id: "portugues",
      name: "Língua Portuguesa",
      group: "portugues",
      channels: [
        { name: "Português com Letícia", tag: "Teoria", url: "https://www.youtube.com/channel/UCEDl2m5gow0cca41kpvSfEQ" },
        { name: "Pota Concurseiro", tag: "Questões", url: "https://www.youtube.com/channel/UCNMAObv_GOwPjemUAtJzPsw" }
      ]
    },
    {
      id: "matematica_rlm",
      name: "Matemática e RLM",
      group: "matematica_rlm",
      channels: [
        { name: "Professor Ferretto", tag: "Matemática", url: "https://www.youtube.com/@professorferretto" },
        { name: "Prof. Felippe Loureiro", tag: "RLM", url: "https://www.youtube.com/results?search_query=Prof.+Felippe+Loureiro" }
      ]
    },
    {
      id: "especificos_comuns",
      name: "Específicos — Núcleo Comum",
      group: "especificos",
      channels: [
        { name: "Bóson Treinamentos", tag: "Base Técnica", url: "https://www.youtube.com/results?search_query=Boson+Treinamentos" },
        { name: "Victor Dalton", tag: "BD / Arq / Seg", url: "https://www.youtube.com/results?search_query=Victor+Dalton+concursos" },
        { name: "Ramon Souza", tag: "Redes / Gov", url: "https://www.youtube.com/results?search_query=Ramon+Souza+TI+concursos" },
        { name: "Gabriel Pacheco", tag: "Eng. Software", url: "https://www.youtube.com/results?search_query=Gabriel+Pacheco+TI+concursos" },
        { name: "Jossandro", tag: "Programação", url: "https://www.youtube.com/results?search_query=Jossandro+programacao+concursos" }
      ]
    },
    {
      id: "especificos_analista",
      name: "Específicos — Analista de Sistemas e Suporte",
      group: "especificos",
      channels: [
        { name: "Ramon Souza", tag: "Redes / ITIL / Seg", url: "https://www.youtube.com/results?search_query=Ramon+Souza+TI+concursos" },
        { name: "Victor Dalton", tag: "Infra / Cloud", url: "https://www.youtube.com/results?search_query=Victor+Dalton+concursos" },
        { name: "Gabriel Pacheco", tag: "Eng. Software / UML", url: "https://www.youtube.com/results?search_query=Gabriel+Pacheco+TI+concursos" },
        { name: "Bóson Treinamentos", tag: "Linux / Redes", url: "https://www.youtube.com/results?search_query=Boson+Treinamentos" }
      ]
    },
    {
      id: "especificos_programador",
      name: "Específicos — Programador de Computador",
      group: "especificos",
      channels: [
        { name: "Jossandro", tag: "Algoritmos / ED", url: "https://www.youtube.com/results?search_query=Jossandro+programacao+concursos" },
        { name: "Victor Dalton", tag: "SQL / Segurança", url: "https://www.youtube.com/results?search_query=Victor+Dalton+concursos" },
        { name: "Bóson Treinamentos", tag: "SQL / POO", url: "https://www.youtube.com/results?search_query=Boson+Treinamentos" }
      ]
    }
  ],

  topics: [],
  traps: [],
  questions: [],

  registerModule: function (mod) {
    if (Array.isArray(mod.topics)) {
      this.topics.push(...mod.topics);
    }
    if (Array.isArray(mod.traps)) {
      this.traps.push(...mod.traps);
    }
    if (Array.isArray(mod.questions)) {
      this.questions.push(...mod.questions);
    }
  }
};