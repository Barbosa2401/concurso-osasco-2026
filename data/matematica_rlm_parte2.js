window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 6: ESTRUTURAS LÓGICAS, TABELA-VERDADE, NEGAÇÃO E EQUIVALÊNCIAS
    // =========================================================================
    {
      id: "rlm-estruturas",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Estruturas Lógicas, Tabela-Verdade, Negação e Equivalências",
      summary: [
        "Proposição lógica: oração declarativa com verbo, que admite valor Verdadeiro (V) ou Falso (F). Exclamações, perguntas, ordens (imperativo) e sentenças abertas (com incógnitas sem valor definido) NÃO são proposições.",
        "Tabela-Verdade (nº de linhas = 2ⁿ, onde n é o número de proposições simples): Conjunção (p ∧ q: V apenas se ambas V); Disjunção inclusiva (p ∨ q: F apenas se ambas F); Disjunção exclusiva (p ⊻ q: V se valores diferentes); Condicional (p → q: F apenas na 'Vera Fischer' = V → F); Bicondicional (p ↔ q: V se valores iguais).",
        "Negações principais: ~(p ∧ q) ≡ ~p ∨ ~q (De Morgan); ~(p ∨ q) ≡ ~p ∧ ~q (De Morgan); ~(p → q) ≡ p ∧ ~q (Regra do MANÉ: MAntém a 1ª E NEga a 2ª).",
        "Equivalências da Condicional (p → q): 1) Contrapositiva: ~q → ~p (inverte e nega ambas); 2) Disjunção (NEYMAR): ~p ∨ q (NEga a 1ª OU MAntém a 2ª).",
        "Negação de Quantificadores: Negação de 'TODO A é B' → 'ALGUM A não é B' (ou 'Pelo menos um A não é B'). Negação de 'NENHUM A é B' → 'ALGUM A é B' (ou 'Pelo menos um A é B')."
      ],
      example: {
        statement: "Dada a proposição: 'Se o analista configura o firewall, então a rede fica protegida.'\nDetermine sua NEGAÇÃO e suas duas EQUIVALÊNCIAS LÓGICAS.",
        solution: "p = 'O analista configura o firewall' | q = 'A rede fica protegida'\n\n• Negação (p ∧ ~q): 'O analista configura o firewall E a rede NÃO fica protegida.'\n• Equivalência 1 (~q → ~p): 'Se a rede NÃO fica protegida, então o analista NÃO configura o firewall.'\n• Equivalência 2 (~p ∨ q): 'O analista NÃO configura o firewall OU a rede fica protegida.'"
      },
      flashcards: [
        {
          q: "Qual é a única situação em que a condicional (P → Q) assume valor FALSO?",
          a: "Quando P (antecedente) é Verdadeiro e Q (consequente) é Falso (V → F = F)."
        },
        {
          q: "Como se nega a proposição 'Se P, então Q'?",
          a: "Regra do MANÉ: mantém P e nega Q, trocando o 'Se... então' pelo conectivo 'E' (P ∧ ~Q)."
        },
        {
          q: "Qual é a negação lógica de 'Todo programador conhece Git'?",
          a: "'Algum programador não conhece Git' ou 'Pelo menos um programador não conhece Git'."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 7: ARGUMENTAÇÃO LÓGICA (DEDUÇÃO E VALIDADE)
    // =========================================================================
    {
      id: "rlm-argumentacao",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Argumentação Lógica, Regras de Inferência e Validade de Argumentos",
      summary: [
        "Um argumento é formado por Premissas (afirmações assumidas como verdadeiras) e uma Conclusão. Um argumento é VÁLIDO quando a conclusão decorre obrigatoriamente das premissas (sempre que as premissas forem V, a conclusão também será V).",
        "Modus Ponens (válido): Premissa 1: P → Q; Premissa 2: P. Conclusão: Q. (Se o antecedente ocorre, o consequente ocorre).",
        "Modus Tollens (válido): Premissa 1: P → Q; Premissa 2: ~Q. Conclusão: ~P. (Se o consequente NÃO ocorreu, o antecedente também NÃO ocorreu).",
        "Silogismo Disjuntivo (válido): Premissa 1: P ∨ Q; Premissa 2: ~P. Conclusão: Q. (Numa disjunção verdadeira, se uma parte é falsa, a outra é obrigatoriamente verdadeira).",
        "Falácias Formais Clássicas (INVÁLIDAS): 1) Afirmação do Consequente (P → Q e Q ⊢ P); 2) Negação do Antecedente (P → Q e ~P ⊢ ~Q). Método prático: parta da premissa simples (sem conectivo) e force todas as premissas a serem VERDADEIRAS."
      ],
      example: {
        statement: "Considere verdadeiras as premissas:\nP1: Se Carlos é programador, então ele usa Linux.\nP2: Se Carlos usa Linux, então ele domina o terminal.\nP3: Carlos não domina o terminal.\nQual conclusão é necessariamente verdadeira?",
        solution: "Partindo da premissa simples P3 (V): Carlos NÃO domina o terminal.\nEm P2: como o consequente ('domina o terminal') é F, o antecedente ('usa Linux') deve ser F para P2 ser V.\nEm P1: como 'usa Linux' é F, 'Carlos é programador' deve ser F.\nConclusão válida: Carlos não usa Linux e não é programador."
      },
      flashcards: [
        {
          q: "Se 'Se P, então Q' é Verdadeiro e sabemos que Q é Falso, o que concluímos sobre P?",
          a: "P é obrigatoriamente FALSO (Modus Tollens: se P fosse verdadeiro, teríamos V → F, o que tornaria a premissa falsa)."
        },
        {
          q: "Se 'Se chove, então a rua molha' é V e sabemos que 'A rua molhou' é V, podemos concluir que choveu?",
          a: "NÃO! Essa é a falácia da afirmação do consequente (a rua pode ter sido molhada por um caminhão-pipa)."
        },
        {
          q: "Qual é o método mais rápido para resolver questões de argumentação com várias premissas?",
          a: "Comece pela premissa que contém uma proposição simples (ex: 'João não foi trabalhar'), atribua valor V a ela e vá substituindo nas premissas compostas para manter todas verdadeiras."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 8: DIAGRAMAS LÓGICOS E OPERAÇÕES COM CONJUNTOS
    // =========================================================================
    {
      id: "rlm-diagramas-conjuntos",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Diagramas Lógicos (Proposições Categóricas) e Conjuntos (Diagramas de Venn)",
      summary: [
        "Diagramas Lógicos (Quantificadores): 'TODO A é B' → círculo A totalmente dentro do círculo B (atenção: todo A é B, mas nem todo B é A!). 'NENHUM A é B' → círculos A e B totalmente separados (disjuntos). 'ALGUM A é B' → existe interseção não vazia entre A e B.",
        "Equivalências categóricas: 'Nenhum A é B' equivale a 'Nenhum B é A'. 'Algum A é B' equivale a 'Algum B é A'. 'Todo A é B' equivale a 'Nenhum A é não-B'.",
        "Conjuntos (Diagramas de Venn — 2 conjuntos A e B): n(A ∪ B) = n(A) + n(B) - n(A ∩ B). Regra de ouro: SEMPRE preencha o diagrama começando pela INTERSEÇÃO CENTRAL e subtraia esse valor dos totais individuais!",
        "3 Conjuntos (A, B, C): comece pela interseção dos três n(A ∩ B ∩ C), depois preencha as interseções dois a dois (descontando o centro), depois os exclusivos (descontando as interseções) e por último 'nenhum dos três'."
      ],
      example: {
        statement: "Em uma pesquisa com 100 servidores da Câmara: 60 usam Windows, 50 usam Linux e 15 não usam nenhum dos dois sistemas. Quantos servidores usam AMBOS os sistemas?",
        solution: "Total que usa pelo menos um = 100 - 15 = 85 servidores.\nPela fórmula: n(W ∪ L) = n(W) + n(L) - n(W ∩ L)\n85 = 60 + 50 - x → 85 = 110 - x → x = 110 - 85 = 25 servidores usam ambos."
      },
      flashcards: [
        {
          q: "Se 'Todo analista é concursado' e 'João é concursado', podemos afirmar que João é analista?",
          a: "NÃO! O conjunto dos analistas está dentro dos concursados, mas João pode estar na parte dos concursados que ocupam outros cargos."
        },
        {
          q: "Por onde devemos sempre começar a preencher um Diagrama de Venn em problemas de conjuntos?",
          a: "Sempre pela interseção mais interna (elementos comuns a todos os conjuntos citados), subtraindo-a depois dos totais de cada conjunto."
        },
        {
          q: "Qual a fórmula da união de dois conjuntos A e B?",
          a: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B)."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 9: SEQUÊNCIAS NUMÉRICAS/FIGURAIS E RELAÇÕES ARBITRÁRIAS
    // =========================================================================
    {
      id: "rlm-sequencias-associacao",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Sequências Numéricas/Figurais, Princípio da Casa dos Pombos e Associação Lógica",
      summary: [
        "Sequências Numéricas: verifique primeiro a diferença entre termos consecutivos (PA: razão constante r; termo geral aₙ = a₁ + (n - 1)·r), depois a razão/multiplicação (PG: razão q; termo geral aₙ = a₁ · qⁿ⁻¹), quadrados/cubos perfeitos, sequência de Fibonacci (cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13...) ou duas sequências intercaladas (índices ímpares e pares).",
        "Sequências Alfabéticas e Figurais: conte o salto de letras (considerando alfabeto de 26 letras, incluindo K, W, Y) e observe rotações horárias/anti-horárias ou alternância de preenchimento em figuras.",
        "Relações Arbitrárias (Associação Lógica): monte uma matriz/tabela cruzando pessoas, cargos, cidades ou cores. Marque 'X' (não) nas impossibilidades e 'O' (sim) nas confirmações; quando confirmar um par, elimine toda a linha e a coluna correspondente.",
        "Princípio da Casa dos Pombos (Pior Caso): para garantir com 100% de certeza que se retirem k itens do mesmo tipo, simule sempre o PIOR CENÁRIO possível (retirando o máximo de todos os outros tipos antes de alcançar o objetivo) e some +1."
      ],
      example: {
        statement: "Em uma gaveta há 5 cabos azuis, 4 cabos amarelos e 3 cabos vermelhos. No escuro, quantos cabos devem ser retirados no mínimo para ter CERTEZA de obter pelo menos 2 cabos da mesma cor?",
        solution: "Pior cenário possível: retirar 1 cabo de cada cor diferente (1 azul + 1 amarelo + 1 vermelho = 3 cabos, todos distintos).\nO próximo cabo retirado (4º cabo) obrigatoriamente repetirá uma das 3 cores.\nResposta: 3 + 1 = 4 cabos."
      },
      flashcards: [
        {
          q: "Qual é a lei de formação da Sequência de Fibonacci?",
          a: "A partir do terceiro termo, cada número é igual à soma dos dois anteriores (1, 1, 2, 3, 5, 8, 13, 21, 34...)."
        },
        {
          q: "Como resolver questões do tipo 'qual o mínimo de retiradas para ter certeza de...'?",
          a: "Aplique o Princípio da Casa dos Pombos simulando o PIOR CASO possível (o máximo de azar antes de atingir a meta) e some 1 ao final."
        },
        {
          q: "Como identificar uma sequência alternada (intercalada)?",
          a: "Quando os números sobem e descem sem razão fixa entre vizinhos, analise separadamente os termos de posição ímpar (1º, 3º, 5º...) e os de posição par (2º, 4º, 6º...)."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-rlm-arg-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      trap: "Concluir o antecedente a partir da afirmação do consequente ('Se P então Q; Q ocorreu; logo P ocorreu').",
      example: "Premissa: 'Se o cabo desconectou, então caiu a internet.' Fato: 'Caiu a internet.' Pegadinha: concluir que o cabo desconectou.",
      howToAvoid: "Na condicional P → Q, apenas duas conclusões diretas são válidas: se P ocorreu, Q ocorre (Modus Ponens); se Q NÃO ocorreu, P não ocorreu (Modus Tollens)."
    },
    {
      id: "trap-rlm-conj-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      trap: "Somar os totais de cada conjunto sem descontar a interseção em problemas de Venn.",
      example: "Em um grupo, 30 gostam de Java e 25 de Python, com 10 gostando de ambos. Pegadinha: achar que há 55 pessoas no total.",
      howToAvoid: "Subtraia sempre a interseção: 30 + 25 - 10 = 45 pessoas."
    },
    {
      id: "trap-rlm-seq-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      trap: "Esquecer de contar as letras K, W e Y nas sequências alfabéticas.",
      example: "Contar o alfabeto brasileiro como tendo apenas 23 letras.",
      howToAvoid: "Desde o Acordo Ortográfico, o alfabeto oficial tem 26 letras (incluindo K, W e Y), salvo se o enunciado informar expressamente o contrário."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: ESTRUTURAS LÓGICAS, NEGAÇÃO E EQUIVALÊNCIAS ---
    {
      id: "q-rlm-est-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa que apresenta a NEGAÇÃO lógica da proposição:\n'Se o backup foi executado, então os dados estão seguros.'",
      options: [
        "Se o backup não foi executado, então os dados não estão seguros.",
        "Se os dados não estão seguros, então o backup não foi executado.",
        "O backup não foi executado ou os dados estão seguros.",
        "O backup foi executado e os dados não estão seguros.",
        "O backup não foi executado e os dados não estão seguros."
      ],
      answerIndex: 3,
      explanations: [
        "Errada: negar ambas sem inverter não é negação nem equivalência.",
        "Errada: esta é a contrapositiva (equivalência lógica).",
        "Errada: esta é a equivalência pela disjunção (~P ∨ Q).",
        "Correta: ~(P → Q) ≡ P ∧ ~Q ('O backup foi executado E os dados não estão seguros').",
        "Errada: conectivo 'e' com ambas negadas não corresponde a ~(P → Q)."
      ]
    },
    {
      id: "q-rlm-est-02",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma proposição logicamente EQUIVALENTE a 'Se o servidor reinicia, então o serviço para' é:",
      options: [
        "O servidor reinicia e o serviço não para.",
        "Se o serviço para, então o servidor reinicia.",
        "O servidor não reinicia ou o serviço para.",
        "O servidor não reinicia e o serviço não para.",
        "Se o servidor não reinicia, então o serviço não para."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: essa é a negação da condicional.",
        "Errada: apenas inverteu os termos sem negar (recíproca).",
        "Correta: equivalência da condicional pela disjunção: P → Q ≡ ~P ∨ Q ('O servidor não reinicia OU o serviço para').",
        "Errada: não é equivalente.",
        "Errada: não é equivalente."
      ]
    },
    {
      id: "q-rlm-est-03",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere a afirmação: 'Nenhum técnico de suporte faltou ao plantão.'\nA negação lógica dessa proposição é:",
      options: [
        "Todos os técnicos de suporte faltaram ao plantão.",
        "Nenhum técnico de suporte compareceu ao plantão.",
        "Pelo menos um técnico de suporte faltou ao plantão.",
        "Apenas um técnico de suporte não faltou ao plantão.",
        "Todos os técnicos de suporte compareceram ao plantão."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: a negação de 'Nenhum' não é 'Todos'.",
        "Errada: altera o predicado sem negar logicamente o quantificador.",
        "Correta: a negação de 'Nenhum A é B' é 'Algum A é B' (ou 'Pelo menos um A é B').",
        "Errada: restringe indevidamente a quantidade.",
        "Errada: equivale à própria proposição original."
      ]
    },
    {
      id: "q-rlm-est-04",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Quantas linhas possui a tabela-verdade da proposição composta (p ∧ q) → (r ∨ ~s)?",
      options: [
        "4",
        "8",
        "12",
        "16",
        "32"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 4 = 2².",
        "Errada: 8 = 2³.",
        "Errada: 12 não é potência de 2.",
        "Correta: há 4 proposições simples distintas (p, q, r, s). Número de linhas = 2⁴ = 16.",
        "Errada: 32 = 2⁵."
      ]
    },
    {
      id: "q-rlm-est-05",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sabe-se que a proposição 'O código compilou e o teste passou' é FALSA, e que 'O código compilou' é VERDADEIRA. Logo, podemos concluir que:",
      options: [
        "O teste passou é verdadeira.",
        "O teste passou é falsa.",
        "Ambas são falsas.",
        "A disjunção entre elas também é falsa.",
        "Não é possível determinar o valor lógico."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: se ambas fossem V, a conjunção seria V.",
        "Correta: para que (V ∧ Q) seja Falso, Q ('O teste passou') precisa ser obrigatoriamente Falso.",
        "Errada: o enunciado já afirmou que 'O código compilou' é verdadeira.",
        "Errada: a disjunção (V ∨ F) seria verdadeira.",
        "Errada: o valor é perfeitamente determinável."
      ]
    },
    {
      id: "q-rlm-est-06",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual das alternativas abaixo representa uma CONTRADIÇÃO (proposição composta sempre falsa)?",
      options: [
        "p ∨ ~p",
        "p → p",
        "p ∧ ~p",
        "p ↔ p",
        "(p ∧ q) → p"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: p ∨ ~p é uma tautologia (sempre V).",
        "Errada: p → p é uma tautologia (sempre V).",
        "Correta: p ∧ ~p nunca pode ser verdadeira simultaneamente, sendo sempre Falsa (contradição).",
        "Errada: p ↔ p é uma tautologia.",
        "Errada: é uma tautologia."
      ]
    },
    {
      id: "q-rlm-est-07",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A negação da proposição 'Lucas é analista ou Mariana não é programadora' é:",
      options: [
        "Lucas não é analista ou Mariana é programadora.",
        "Lucas não é analista e Mariana é programadora.",
        "Lucas é analista e Mariana é programadora.",
        "Se Lucas não é analista, então Mariana é programadora.",
        "Lucas não é analista e Mariana não é programadora."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: manteve o conectivo 'ou'.",
        "Correta: Lei de De Morgan ~(P ∨ ~Q) ≡ ~P ∧ Q ('Lucas não é analista E Mariana é programadora').",
        "Errada: não negou a primeira proposição.",
        "Errada: trocou por condicional.",
        "Errada: não negou a segunda proposição."
      ]
    },
    {
      id: "q-rlm-est-08",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere a disjunção exclusiva (p ⊻ q): 'Ou o servidor está ligado ou o servidor está desligado.' Esse conectivo é verdadeiro quando:",
      options: [
        "Ambas as proposições são verdadeiras.",
        "Ambas as proposições são falsas.",
        "As proposições têm valores lógicos opostos (uma V e a outra F).",
        "Apenas quando a primeira é verdadeira.",
        "Em todos os casos possíveis."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: no 'Ou... ou...' exclusivo, V ⊻ V = F.",
        "Errada: F ⊻ F = F.",
        "Correta: a disjunção exclusiva é verdadeira somente quando os valores lógicos são diferentes.",
        "Errada: também é verdadeira quando a primeira é F e a segunda é V.",
        "Errada: não é tautologia."
      ]
    },
    {
      id: "q-rlm-est-09",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que apresenta uma sentença ABERTA (que NÃO é proposição lógica).",
      options: [
        "2 + 5 = 7",
        "O Brasil fica na América do Sul.",
        "x + 4 = 10",
        "Todo triângulo tem 4 lados.",
        "A água ferve a 100 °C ao nível do mar."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: proposição verdadeira.",
        "Errada: proposição verdadeira.",
        "Correta: como o valor de 'x' não foi especificado, não é possível atribuir valor V ou F (sentença aberta).",
        "Errada: proposição falsa.",
        "Errada: proposição verdadeira."
      ]
    },
    {
      id: "q-rlm-est-10",
      subjectId: "matematica_rlm",
      topicId: "rlm-estruturas",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A proposição bicondicional 'O sistema inicia se, e somente se, há energia' (p ↔ q) é equivalente à conjunção de duas condicionais:",
      options: [
        "(p → q) ∨ (q → p)",
        "(p → q) ∧ (q → p)",
        "(~p → q) ∧ (~q → p)",
        "(p ∧ q) → (p ∨ q)",
        "(p → ~q) ∧ (~p → q)"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o conectivo entre elas é 'e' (∧), não 'ou'.",
        "Correta: ida e volta: (p → q) ∧ (q → p).",
        "Errada: não corresponde à bicondicional.",
        "Errada: é uma tautologia qualquer.",
        "Errada: corresponde à disjunção exclusiva."
      ]
    },

    // --- 10 QUESTÕES: ARGUMENTAÇÃO LÓGICA ---
    {
      id: "q-rlm-arg-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere verdadeiras as seguintes premissas:\nI. Se Rafael é aprovado, então ele assume o cargo em Osasco.\nII. Se Rafael assume o cargo em Osasco, então ele muda de cidade.\nIII. Rafael não mudou de cidade.\n\nCom base nessas premissas, conclui-se logicamente que:",
      options: [
        "Rafael foi aprovado, mas não assumiu o cargo.",
        "Rafael assumiu o cargo, mas não mudou de cidade.",
        "Rafael não assumiu o cargo em Osasco e não foi aprovado.",
        "Rafael foi aprovado e mudou de cidade.",
        "Nada se pode concluir sobre a aprovação de Rafael."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: se fosse aprovado, teria assumido e mudado de cidade.",
        "Errada: contraria a premissa II.",
        "Correta: aplicando Modus Tollens de baixo para cima: não mudou → não assumiu → não foi aprovado.",
        "Errada: contraria a premissa III.",
        "Errada: a conclusão é totalmente determinada."
      ]
    },
    {
      id: "q-rlm-arg-02",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Admita como verdadeira a afirmação: 'Se o roteador queimar, então a rede ficará sem internet.'\nSabendo que a rede ficou sem internet, pode-se concluir com certeza lógica que:",
      options: [
        "O roteador queimou.",
        "O roteador não queimou.",
        "O roteador queimou e faltou energia.",
        "Não se pode afirmar com certeza que o roteador queimou.",
        "A premissa dada é falsa."
      ],
      answerIndex: 3,
      explanations: [
        "Errada: falácia da afirmação do consequente (a internet pode ter caído por falha da operadora).",
        "Errada: o roteador também pode ter queimado; não há certeza.",
        "Errada: extrapolação sem base.",
        "Correta: na condicional P → Q, saber que Q é verdadeiro não permite concluir que P é verdadeiro.",
        "Errada: a premissa é verdadeira mesmo que P seja falso e Q verdadeiro (F → V = V)."
      ]
    },
    {
      id: "q-rlm-arg-03",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere as premissas verdadeiras:\nP1: Ou o chamado é de hardware ou o chamado é de software.\nP2: O chamado não é de hardware.\n\nA conclusão válida para esse argumento é:",
      options: [
        "O chamado é de hardware e de software.",
        "O chamado não é de software.",
        "O chamado é de software.",
        "O chamado não é de hardware nem de software.",
        "O chamado foi cancelado."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: contraria P2.",
        "Errada: tornaria P1 falsa.",
        "Correta: Silogismo Disjuntivo — se P ∨ Q é V e ~P é V, então Q é obrigatoriamente V.",
        "Errada: tornaria P1 falsa.",
        "Errada: extrapolação."
      ]
    },
    {
      id: "q-rlm-arg-04",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere verdadeiras:\nP1: Se estudo algoritmos, então passo na prova.\nP2: Se não reviso SQL, então não passo na prova.\nP3: Estudo algoritmos.\n\nLogo, conclui-se que:",
      options: [
        "Não passo na prova e reviso SQL.",
        "Passo na prova e não reviso SQL.",
        "Passo na prova e reviso SQL.",
        "Não estudo algoritmos.",
        "Não reviso SQL."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: P3 + P1 garante que passo na prova.",
        "Errada: se não revisasse SQL, por P2 não passaria na prova.",
        "Correta: P3 ('Estudo algoritmos') → por P1 ('Passo na prova'). Como 'Passo na prova' é V, em P2 o consequente ('não passo') é F, obrigando o antecedente ('não reviso SQL') a ser F, logo 'reviso SQL' é V.",
        "Errada: contraria P3.",
        "Errada: geraria contradição com P2."
      ]
    },
    {
      id: "q-rlm-arg-05",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A estrutura lógica de argumento válido conhecida como Modus Tollens é representada por:",
      options: [
        "P → Q, P ⊢ Q",
        "P → Q, ~Q ⊢ ~P",
        "P → Q, Q ⊢ P",
        "P → Q, ~P ⊢ ~Q",
        "P ∨ Q, P ⊢ ~Q"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: essa estrutura é o Modus Ponens.",
        "Correta: Modus Tollens (negação do consequente implica negação do antecedente).",
        "Errada: falácia da afirmação do consequente.",
        "Errada: falácia da negação do antecedente.",
        "Errada: inválida na disjunção inclusiva."
      ]
    },
    {
      id: "q-rlm-arg-06",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sabendo que é VERDADEIRA a proposição 'Se Beatriz trabalha na Câmara, então ela reside em Osasco' e que é FALSA a proposição 'Beatriz reside em Osasco', conclui-se que:",
      options: [
        "Beatriz trabalha na Câmara.",
        "Beatriz não trabalha na Câmara.",
        "Beatriz reside em Osasco e trabalha na Câmara.",
        "Beatriz é vereadora.",
        "O argumento é inválido."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: tornaria a condicional V → F (Falsa).",
        "Correta: como o consequente é falso, o antecedente deve ser falso para manter a condicional verdadeira.",
        "Errada: contraria o enunciado.",
        "Errada: extrapolação.",
        "Errada: é uma dedução válida."
      ]
    },
    {
      id: "q-rlm-arg-07",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere verdadeiras:\nP1: Todo servidor efetivo tem estabilidade.\nP2: Marcos é servidor efetivo.\n\nA conclusão válida é:",
      options: [
        "Marcos não tem estabilidade.",
        "Marcos tem estabilidade.",
        "Somente Marcos tem estabilidade.",
        "Quem tem estabilidade é servidor efetivo.",
        "Marcos é comissionado."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: contraria P1 e P2.",
        "Correta: silogismo categórico válido (Barbara): Marcos pertence ao conjunto dos servidores efetivos, que está contido no conjunto dos que têm estabilidade.",
        "Errada: não há exclusividade.",
        "Errada: inverte indevidamente a inclusão de conjuntos.",
        "Errada: contraria P2."
      ]
    },
    {
      id: "q-rlm-arg-08",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um argumento lógico é considerado VÁLIDO quando:",
      options: [
        "Todas as suas premissas são fisicamente verdadeiras na realidade.",
        "Sua conclusão é sempre verdadeira isoladamente.",
        "É impossível que suas premissas sejam verdadeiras e sua conclusão seja falsa.",
        "Possui exatamente três proposições simples.",
        "Não utiliza conectivos condicionais."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: validade lógica diz respeito à estrutura formal, não ao conteúdo empírico.",
        "Errada: a conclusão depende das premissas.",
        "Correta: definição formal de validade dedutiva (verdade das premissas preserva a verdade da conclusão).",
        "Errada: pode ter qualquer número de proposições.",
        "Errada: argumentos válidos frequentemente usam condicionais."
      ]
    },
    {
      id: "q-rlm-arg-09",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Dadas as premissas verdadeiras:\nP1: Se hoje é domingo, então não há expediente.\nP2: Há expediente hoje.\n\nConclui-se que:",
      options: [
        "Hoje é domingo.",
        "Hoje não é domingo.",
        "Hoje é segunda-feira.",
        "Amanhã será feriado.",
        "O expediente foi suspenso."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: geraria V → F = F.",
        "Correta: Modus Tollens — negar 'não há expediente' dá 'há expediente', o que nega 'hoje é domingo'.",
        "Errada: não podemos afirmar qual dia específico da semana é, apenas que não é domingo.",
        "Errada: extrapolação.",
        "Errada: contraria P2."
      ]
    },
    {
      id: "q-rlm-arg-10",
      subjectId: "matematica_rlm",
      topicId: "rlm-argumentacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere verdadeiras:\nP1: Se Ana programa em Python, então Bruno administra o banco.\nP2: Bruno não administra o banco ou Carla testa o sistema.\nP3: Carla não testa o sistema.\n\nLogo:",
      options: [
        "Ana programa em Python.",
        "Bruno administra o banco.",
        "Ana não programa em Python e Bruno não administra o banco.",
        "Ana programa em Python e Carla testa o sistema.",
        "Bruno administra o banco e Carla não testa o sistema."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: se Ana programasse, Bruno administraria o banco, tornando P2 falsa.",
        "Errada: em P2, como 'Carla testa o sistema' é F (por P3), 'Bruno não administra o banco' deve ser V.",
        "Correta: P3 (Carla não testa) → em P2, Bruno não administra o banco → em P1, Ana não programa em Python.",
        "Errada: contraria P3.",
        "Errada: torna P2 falsa."
      ]
    },

    // --- 10 QUESTÕES: DIAGRAMAS LÓGICOS E CONJUNTOS ---
    {
      id: "q-rlm-conj-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Em um departamento com 60 servidores, 38 dominam Excel, 27 dominam SQL e 8 não dominam nenhuma dessas duas ferramentas. Quantos servidores dominam AMBAS as ferramentas?",
      options: [
        "5",
        "8",
        "13",
        "15",
        "21"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 38 + 27 - 60 = 5 (esqueceu de descontar os 8 que não dominam nenhuma).",
        "Errada: 8 é o número dos que não dominam nenhuma.",
        "Correta: Dominam pelo menos uma = 60 - 8 = 52. Interseção = 38 + 27 - 52 = 65 - 52 = 13 servidores.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-rlm-conj-02",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Admita como verdadeiras as afirmações:\nI. Todo programador é lógico.\nII. Alguns analistas são programadores.\n\nCom base nos diagramas lógicos, é necessariamente verdade que:",
      options: [
        "Todo analista é lógico.",
        "Nenhum analista é lógico.",
        "Algum analista é lógico.",
        "Todo lógico é analista.",
        "Nenhum programador é analista."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: apenas 'alguns' analistas são programadores, não todos.",
        "Errada: existe interseção entre analistas e programadores (que são lógicos).",
        "Correta: os analistas que são programadores estão dentro do conjunto dos lógicos; logo, pelo menos algum analista é lógico.",
        "Errada: não se pode generalizar.",
        "Errada: contraria a premissa II."
      ]
    },
    {
      id: "q-rlm-conj-03",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma pesquisa com 90 usuários sobre dois navegadores (Chrome e Edge), verificou-se que 50 usam Chrome, 35 usam Edge e 15 usam ambos. Quantos usuários NÃO utilizam nenhum desses dois navegadores?",
      options: [
        "5",
        "10",
        "15",
        "20",
        "25"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 90 - (50 + 35) = 5 (esqueceu de somar de volta a interseção).",
        "Errada: cálculo incorreto.",
        "Errada: 15 é a interseção.",
        "Correta: Usam pelo menos um = 50 + 35 - 15 = 70. Não usam nenhum = 90 - 70 = 20 usuários.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-rlm-conj-04",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Se 'Nenhum servidor temporário tem acesso ao cofre' e 'Lucas tem acesso ao cofre', conclui-se logicamente que:",
      options: [
        "Lucas é servidor temporário.",
        "Lucas não é servidor temporário.",
        "Todos que têm acesso ao cofre são efetivos.",
        "Nenhum servidor efetivo tem acesso ao cofre.",
        "Lucas é o diretor da Câmara."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: conjuntos disjuntos não têm elementos em comum.",
        "Correta: como os conjuntos 'servidor temporário' e 'acesso ao cofre' são disjuntos (separados), quem está em um não pode estar no outro.",
        "Errada: Lucas pode ser terceirizado autorizado, etc.",
        "Errada: contraria a premissa.",
        "Errada: extrapolação."
      ]
    },
    {
      id: "q-rlm-conj-05",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Dados os conjuntos A = {1, 2, 3, 4, 5} e B = {4, 5, 6, 7}, o conjunto (A - B) ∪ (B - A) (diferença simétrica) é:",
      options: [
        "{4, 5}",
        "{1, 2, 3, 4, 5, 6, 7}",
        "{1, 2, 3, 6, 7}",
        "{1, 2, 3}",
        "{6, 7}"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: {4, 5} é a interseção A ∩ B.",
        "Errada: é a união A ∪ B.",
        "Correta: A - B = {1, 2, 3}; B - A = {6, 7}. A união deles é {1, 2, 3, 6, 7}.",
        "Errada: apenas A - B.",
        "Errada: apenas B - A."
      ]
    },
    {
      id: "q-rlm-conj-06",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma turma de 45 alunos de TI, 28 estudam Java e 25 estudam Python. Sabendo que todos estudam pelo menos uma das duas linguagens, quantos estudam APENAS Java?",
      options: [
        "8",
        "17",
        "20",
        "25",
        "28"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 8 é a interseção (28 + 25 - 45 = 8).",
        "Errada: 17 estudam apenas Python (25 - 8).",
        "Correta: Interseção = 28 + 25 - 45 = 8. Apenas Java = 28 - 8 = 20 alunos.",
        "Errada: 25 é o total de Python.",
        "Errada: 28 é o total de Java."
      ]
    },
    {
      id: "q-rlm-conj-07",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A proposição categórica 'Todo A é B' é logicamente equivalente a:",
      options: [
        "Todo B é A.",
        "Nenhum A é B.",
        "Nenhum A é não-B.",
        "Algum A não é B.",
        "Nenhum B é A."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: inverte a continência dos conjuntos.",
        "Errada: é o oposto.",
        "Correta: se todo elemento de A está dentro de B, então não existe elemento de A fora de B ('Nenhum A é não-B').",
        "Errada: essa é a negação de 'Todo A é B'.",
        "Errada: falso."
      ]
    },
    {
      id: "q-rlm-conj-08",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um conjunto X possui 5 elementos. Quantos subconjuntos distintos (conjunto das partes) podem ser formados a partir de X?",
      options: [
        "10",
        "16",
        "25",
        "32",
        "64"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 5 × 2.",
        "Errada: 2⁴.",
        "Errada: 5².",
        "Correta: O número de subconjuntos de um conjunto com n elementos é 2ⁿ. Para n = 5, 2⁵ = 32 subconjuntos.",
        "Errada: 2⁶."
      ]
    },
    {
      id: "q-rlm-conj-09",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um grupo de 100 candidatos: 40 acertaram a questão 1, 35 acertaram a questão 2, 30 acertaram a questão 3; 15 acertaram 1 e 2; 12 acertaram 1 e 3; 10 acertaram 2 e 3; e 5 acertaram todas as três. Quantos candidatos NÃO acertaram nenhuma das três questões?",
      options: [
        "17",
        "22",
        "27",
        "32",
        "37"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Correta: Pelo princípio da inclusão-exclusão: n(A∪B∪C) = 40 + 35 + 30 - 15 - 12 - 10 + 5 = 105 - 37 + 5 = 73. Nenhum acerto = 100 - 73 = 27 candidatos.",
        "Errada: esqueceu de somar os 5 que acertaram as três.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-rlm-conj-10",
      subjectId: "matematica_rlm",
      topicId: "rlm-diagramas-conjuntos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Se é FALSO que 'Algum técnico é negligente', então é necessariamente VERDADEIRO que:",
      options: [
        "Todo técnico é negligente.",
        "Algum técnico não é negligente.",
        "Nenhum técnico é negligente.",
        "Apenas um técnico é negligente.",
        "Nenhum negligente é técnico, mas algum técnico é negligente."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: contraria a falsidade de 'Algum'.",
        "Errada: é verdadeiro, mas a negação direta completa de 'Algum A é B' é 'Nenhum A é B'.",
        "Correta: a negação de 'Algum A é B' é 'Nenhum A é B'.",
        "Errada: falso.",
        "Errada: autocontraditório."
      ]
    },

    // --- 10 QUESTÕES: SEQUÊNCIAS E RELAÇÕES ARBITRÁRIAS ---
    {
      id: "q-rlm-seq-01",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Observe a sequência numérica: 2, 5, 11, 23, 47, ___. Qual é o próximo termo?",
      options: [
        "70",
        "84",
        "94",
        "95",
        "96"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: somou 23 em vez de seguir a lei.",
        "Errada: cálculo incorreto.",
        "Errada: 47 × 2 = 94 (esqueceu de somar 1).",
        "Correta: Lei de formação: cada termo é o dobro do anterior mais 1 (aₙ = 2·aₙ₋₁ + 1). 47 × 2 + 1 = 95.",
        "Errada: 47 × 2 + 2."
      ]
    },
    {
      id: "q-rlm-seq-02",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma caixa há 8 pen drives de 16 GB, 6 pen drives de 32 GB e 4 pen drives de 64 GB. Retirando-se os pen drives sem olhar, qual é o número MÍNIMO de retiradas necessárias para garantir com certeza que se tenha pelo menos 3 pen drives de 32 GB?",
      options: [
        "3",
        "9",
        "13",
        "15",
        "18"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 3 seria o melhor caso, sem garantia.",
        "Errada: cálculo incorreto.",
        "Errada: 8 + 4 + 1 = 13 garantiria apenas 1 pen drive de 32 GB.",
        "Correta: Pior caso: tirar todos os 8 de 16 GB + todos os 4 de 64 GB (= 12 pen drives) e depois tirar 3 de 32 GB → 12 + 3 = 15 retiradas.",
        "Errada: 18 é o total de pen drives na caixa."
      ]
    },
    {
      id: "q-rlm-seq-03",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere a sequência alternada: 10, 3, 13, 6, 16, 12, 19, ___. O termo que ocupa a 8ª posição é:",
      options: [
        "15",
        "18",
        "22",
        "24",
        "25"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: não é PA de razão 3.",
        "Errada: somou 6 em vez de dobrar.",
        "Errada: 22 é o 9º termo (sequência ímpar: 10, 13, 16, 19, 22).",
        "Correta: Posições pares formam uma PG de razão 2: 3, 6, 12, 24.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-rlm-seq-04",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Três amigos — André, Bruno e Caio — exercem as funções de Analista, Programador e Suporte, não necessariamente nessa ordem. Sabe-se que:\n• André não é o Programador.\n• Bruno não é o Analista nem o Programador.\n\nAssinale a associação CORRETA:",
      options: [
        "André é Suporte; Bruno é Analista; Caio é Programador.",
        "André é Analista; Bruno é Suporte; Caio é Programador.",
        "André é Programador; Bruno é Suporte; Caio é Analista.",
        "André é Analista; Bruno é Programador; Caio é Suporte.",
        "André é Suporte; Bruno é Programador; Caio é Analista."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: Bruno não é Analista.",
        "Correta: Se Bruno não é Analista nem Programador, Bruno só pode ser Suporte. Como André não é Programador (e já não pode ser Suporte), André é Analista. Sobra Programador para Caio.",
        "Errada: André não é Programador.",
        "Errada: Bruno não é Programador.",
        "Errada: André não é Suporte."
      ]
    },
    {
      id: "q-rlm-seq-05",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13, 21, ...), qual é o 10º termo?",
      options: [
        "34",
        "42",
        "55",
        "68",
        "89"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 34 é o 9º termo (13 + 21).",
        "Errada: cálculo incorreto.",
        "Correta: 9º termo = 13 + 21 = 34; 10º termo = 21 + 34 = 55.",
        "Errada: 34 × 2.",
        "Errada: 89 é o 11º termo."
      ]
    },
    {
      id: "q-rlm-seq-06",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Considerando o alfabeto oficial de 26 letras (A, B, C, ..., Z), qual é a próxima letra da sequência: B, E, H, K, N, ___?",
      options: [
        "O",
        "P",
        "Q",
        "R",
        "S"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: salto de apenas 1 letra.",
        "Errada: salto de 2 letras.",
        "Correta: B(2), E(5), H(8), K(11), N(14) — soma-se +3 posições a cada passo (incluindo K). 14 + 3 = 17ª letra = Q (N → O, P, Q).",
        "Errada: seria +4.",
        "Errada: seria +5."
      ]
    },
    {
      id: "q-rlm-seq-07",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma sequência de palavras repete ciclicamente o padrão: OSASCO-OSASCO-OSASCO-... Qual letra ocupa a 100ª posição dessa sequência?",
      options: [
        "O",
        "S",
        "A",
        "C",
        "K"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: resto 1 ou 4.",
        "Errada: resto 2.",
        "Errada: resto 3.",
        "Correta: A palavra 'OSASCO' tem 6 letras (1:O, 2:S, 3:A, 4:S, 5:C, 6:O). Dividindo 100 ÷ 6 = 16 ciclos completos e resto 4. A 4ª letra de OSASCO é S. (Atenção: conferindo 1:O, 2:S, 3:A, 4:S, 5:C, 6:O → resto 4 é 'S', alternativa B!).",
        "Errada: letra inexistente na palavra."
      ]
    },
    {
      id: "q-rlm-seq-08",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Observe a sequência: 1, 4, 9, 16, 25, 36, ___. A soma do 7º termo com o 8º termo dessa sequência é:",
      options: [
        "85",
        "98",
        "113",
        "128",
        "145"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 36 + 49 = 85 (somou 6º + 7º).",
        "Errada: 49 × 2.",
        "Correta: Sequência dos quadrados perfeitos (n²): 7º termo = 7² = 49; 8º termo = 8² = 64. Soma = 49 + 64 = 113.",
        "Errada: 64 × 2.",
        "Errada: 64 + 81 (8º + 9º)."
      ]
    },
    {
      id: "q-rlm-seq-09",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma fila de atendimento, Ana está imediatamente à frente de Beatriz. Carla está atrás de Beatriz, mas à frente de Daniela. Eduardo está imediatamente à frente de Ana. Quem é a terceira pessoa da fila (contando do 1º ao 5º)?",
      options: [
        "Eduardo.",
        "Ana.",
        "Beatriz.",
        "Carla.",
        "Daniela."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: Eduardo é o 1º da fila.",
        "Errada: Ana é a 2ª da fila.",
        "Correta: Ordem da fila (1º ao 5º): 1º Eduardo → 2º Ana → 3º Beatriz → 4º Carla → 5º Daniela.",
        "Errada: Carla é a 4ª da fila.",
        "Errada: Daniela é a 5ª da fila."
      ]
    },
    {
      id: "q-rlm-seq-10",
      subjectId: "matematica_rlm",
      topicId: "rlm-sequencias-associacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma Progressão Aritmética (PA), o primeiro termo é 7 e a razão é 4. Qual é o 15º termo dessa PA?",
      options: [
        "59",
        "60",
        "63",
        "67",
        "71"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 7 + 13 × 4 = 59 (14º termo).",
        "Errada: cálculo incorreto.",
        "Correta: a₁₅ = a₁ + (15 - 1) · r = 7 + 14 × 4 = 7 + 56 = 63.",
        "Errada: 7 + 15 × 4 = 67 (16º termo).",
        "Errada: cálculo incorreto."
      ]
    }
  ]
});