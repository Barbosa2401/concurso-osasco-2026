window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 1: OPERAÇÕES COM REAIS, MMC E MDC
    // =========================================================================
    {
      id: "mat-reais-mmc-mdc",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Operações com Números Reais, Frações, MMC e MDC",
      summary: [
        "Ordem de resolução (PEMDAS): 1º Parênteses ( ), Colchetes [ ], Chaves { }; 2º Potências e Raízes; 3º Multiplicação e Divisão (da esquerda para a direita); 4º Adição e Subtração.",
        "Frações: Soma/Subtração exige mesmo denominador (MMC). Multiplicação: numerador × numerador e denominador × denominador. Divisão: mantém a primeira fração e multiplica pelo inverso da segunda.",
        "MMC (Mínimo Múltiplo Comum): obtido fatorando simultaneamente em primos e multiplicando TODOS os fatores. Usado em problemas de encontro periódico / sincronização ('De quanto em quanto tempo ocorrem juntos novamente?').",
        "MDC (Máximo Divisor Comum): produto apenas dos fatores primos COMUNS aos números (com menor expoente). Usado em problemas de divisão em partes iguais de maior tamanho possível ('dividir lotes/cabos em pedaços iguais e máximos sem sobra').",
        "Propriedade fundamental: para dois números naturais A e B, MMC(A, B) × MDC(A, B) = A × B."
      ],
      example: {
        statement: "Dois scripts de backup rodam automaticamente: o Script A a cada 12 horas e o Script B a cada 18 horas. Se ambos rodaram juntos às 08h00 de segunda-feira, após quantas horas rodarão juntos novamente?",
        solution: "Problema de encontro periódico = MMC(12, 18).\nFatorando: 12 = 2² × 3; 18 = 2 × 3².\nMMC(12, 18) = 2² × 3² = 4 × 9 = 36 horas.\n(36h após segunda 08h = terça-feira às 20h00)."
      },
      flashcards: [
        {
          q: "Quando um problema de concurso pede MMC e quando pede MDC?",
          a: "MMC = problemas de coincidência no tempo, ciclos periódicos, encontros futuros ('quando ocorrerá junto novamente'). MDC = problemas de repartição/corte em partes iguais do MAIOR tamanho possível sem sobra."
        },
        {
          q: "Como dividir duas frações (a/b) ÷ (c/d)?",
          a: "Conserva-se a primeira fração e multiplica-se pelo inverso da segunda: (a/b) × (d/c)."
        },
        {
          q: "Qual a relação entre o produto de dois números naturais (A e B) e seu MMC e MDC?",
          a: "A × B = MMC(A, B) × MDC(A, B)."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 2: RAZÃO, PROPORÇÃO, PORCENTAGEM E REGRA DE TRÊS
    // =========================================================================
    {
      id: "mat-proporcao-porcentagem",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Razão, Proporção, Porcentagem e Regra de Três (Simples e Composta)",
      summary: [
        "Razão é a divisão a/b. Proporção é a igualdade a/b = c/d (produto dos meios = produto dos extremos: b·c = a·d).",
        "Divisão diretamente proporcional a (x, y, z): cada parte vale k·x, k·y, k·z, onde k = Total / (x + y + z).",
        "Porcentagem e Fator de Atualização: Aumento de i% → multiplique por (1 + i/100). Desconto de i% → multiplique por (1 - i/100). Ex: +20% = × 1,20; -15% = × 0,85.",
        "Aumentos/Descontos Sucessivos: NUNCA some as porcentagens diretamente! Multiplique os fatores. Ex: +10% seguido de +10% → 1,10 × 1,10 = 1,21 (+21%).",
        "Regra de Três Composta (Método Processo × Produto): separe as grandezas de 'causa/recurso' (trabalhadores, máquinas, horas/dia, dias) das grandezas de 'efeito/produto' (chamados atendidos, metros construídos). Multiplique em linha as causas e cruze apenas na coluna do produto!"
      ],
      example: {
        statement: "Um servidor custava R$ 10.000,00. Sofreu um aumento de 20% e, no mês seguinte, um desconto de 20%. Qual o preço final?",
        solution: "Fator aumento (+20%) = 1,20 → 10.000 × 1,20 = R$ 12.000,00.\nFator desconto (-20%) = 0,80 → 12.000 × 0,80 = R$ 9.600,00.\n(Houve redução líquida de 4%, pois 1,20 × 0,80 = 0,96)."
      },
      flashcards: [
        {
          q: "Se um produto sobe 20% e depois cai 20%, ele volta ao preço original?",
          a: "NÃO! 1,20 × 0,80 = 0,96, o que representa uma queda líquida de 4% sobre o valor inicial."
        },
        {
          q: "Na Regra de Três, quando duas grandezas são Inversamente Proporcionais (ex: velocidade e tempo)?",
          a: "Quando ao aumentar uma grandeza, a outra diminui na mesma proporção. Na regra de três simples, multiplica-se em linha reta (a·b = c·d) em vez de cruzar."
        },
        {
          q: "Como calcular rapidamente 15% de 240?",
          a: "10% de 240 = 24; 5% = metade de 24 = 12; 15% = 24 + 12 = 36."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 3: MÉDIA, JUROS SIMPLES E EQUAÇÕES DO 1º GRAU
    // =========================================================================
    {
      id: "mat-media-juros-equacao",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Média (Simples e Ponderada), Juros Simples e Sistemas do 1º Grau",
      summary: [
        "Média Aritmética Simples: Soma de todos os valores dividida pela quantidade de elementos: M = (x₁ + x₂ + ... + xₙ) / n. Dica: Soma = Média × Quantidade.",
        "Média Aritmética Ponderada: Soma dos produtos (valor × peso) dividida pela soma dos pesos: Mp = (x₁·p₁ + x₂·p₂ + ...) / (p₁ + p₂ + ...).",
        "Juros Simples: J = C · i · t  e  Montante: M = C + J = C · (1 + i · t). Regra obrigatória: taxa (i) e tempo (t) devem estar na MESMA unidade (ex: taxa ao mês e tempo em meses).",
        "Sistema de Equações do 1º Grau (2 variáveis): resolva por Adição (multiplique uma equação para cancelar uma incógnita) ou Substituição (isole x ou y em uma equação e substitua na outra)."
      ],
      example: {
        statement: "Um capital de R$ 2.400,00 foi aplicado a juros simples de 1,5% ao mês durante 8 meses. Calcule os juros e o montante.",
        solution: "C = 2.400 | i = 1,5% a.m. = 0,015 | t = 8 meses (mesma unidade!).\nJ = 2.400 × 0,015 × 8 = 2.400 × 0,12 = R$ 288,00.\nMontante M = 2.400 + 288 = R$ 2.688,00."
      },
      flashcards: [
        {
          q: "Qual a fórmula dos Juros Simples e qual cuidado é obrigatório antes de multiplicar?",
          a: "J = C · i · t. É obrigatório colocar a taxa (i) e o tempo (t) na mesma unidade temporal (ex: ambos em meses ou ambos em anos)."
        },
        {
          q: "Se a média de 5 provas é 7,0, qual é a soma total das notas das 5 provas?",
          a: "Soma = Média × Quantidade = 7,0 × 5 = 35,0 pontos."
        },
        {
          q: "Como converter uma taxa de 24% ao ano em taxa mensal no regime de juros simples?",
          a: "Basta dividir por 12 meses: 24% ÷ 12 = 2% ao mês (nos juros simples, taxas proporcionais são obtidas por divisão/multiplicação direta)."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 4: SISTEMAS DE MEDIDAS, TABELAS E GRÁFICOS
    // =========================================================================
    {
      id: "mat-medidas-graficos",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Sistemas de Medidas (Comprimento, Área, Volume, Capacidade, Tempo) e Gráficos",
      summary: [
        "Comprimento (base 10 por casa): km – hm – dam – m – dm – cm – mm (1 km = 1.000 m; 1 m = 100 cm = 1.000 mm).",
        "Área (base 100 por casa, pois é ao quadrado): 1 m² = 10.000 cm²; 1 km² = 1.000.000 m²; 1 hectare (ha) = 10.000 m².",
        "Volume e Capacidade (base 1.000 por casa, pois é ao cubo): 1 m³ = 1.000 litros; 1 dm³ = 1 litro; 1 cm³ = 1 mL.",
        "Tempo (sistema sexagesimal — base 60, NÃO base 100!): 1 hora = 60 minutos = 3.600 segundos. Atenção: 1,5 hora = 1h30min (e não 1h50min!). Para converter minutos em horas, divida por 60.",
        "Gráficos e Tabelas: leia sempre o título, a legenda e a unidade dos eixos (ex: 'valores em milhares'). Em gráficos de setores (pizza), o círculo completo equivale a 100% ou 360° (cada 1% = 3,6°)."
      ],
      example: {
        statement: "Um reservatório cúbico tem volume interno de 2,5 m³. Quantos litros de água cabem nele? E se uma bomba enche 50 litros por minuto, quanto tempo levará para enchê-lo?",
        solution: "1) Volume em litros: 2,5 m³ × 1.000 = 2.500 litros.\n2) Tempo em minutos: 2.500 ÷ 50 = 50 minutos."
      },
      flashcards: [
        {
          q: "Quantos litros cabem em 1 metro cúbico (1 m³)?",
          a: "1.000 litros (e 1 litro equivale a 1 dm³ ou 1.000 cm³)."
        },
        {
          q: "A quantos horas e minutos corresponde 2,4 horas?",
          a: "2 horas inteiras + 0,4 × 60 minutos = 2 horas e 24 minutos (NUNCA 2h40min!)."
        },
        {
          q: "Em um gráfico de setores (pizza), um setor de 25% corresponde a qual ângulo central?",
          a: "25% de 360° = 1/4 de 360° = 90°."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 5: GEOMETRIA BÁSICA
    // =========================================================================
    {
      id: "mat-geometria",
      subjectId: "matematica_rlm",
      cargo: "AMBOS",
      title: "Geometria Plana e Espacial (Perímetro, Área, Volume, Ângulos e Pitágoras)",
      summary: [
        "Perímetro: soma das medidas de todos os lados externos de um polígono. Comprimento da circunferência: C = 2 · π · r.",
        "Áreas Planas principais: Quadrado = l²; Retângulo = base × altura (b · h); Triângulo = (b · h) / 2; Trapézio = ((B + b) · h) / 2; Losango = (D · d) / 2; Círculo = π · r².",
        "Ângulos: Soma dos ângulos internos de qualquer triângulo = 180°; de qualquer quadrilátero = 360°. Ângulos complementares somam 90°; suplementares somam 180°.",
        "Teorema de Pitágoras (triângulo retângulo): a² = b² + c² (hipotenusa ao quadrado = soma dos quadrados dos catetos). Triângulos pitagóricos famosos: (3, 4, 5), (6, 8, 10), (5, 12, 13).",
        "Volumes Espaciais principais: Cubo = a³; Paralelepípedo (bloco retangular) = comprimento × largura × altura (a · b · c); Cilindro = Área da base × altura = π · r² · h."
      ],
      example: {
        statement: "Uma sala retangular mede 8 metros de comprimento por 6 metros de largura. Qual é a sua área, seu perímetro e o comprimento da diagonal que liga dois cantos opostos?",
        solution: "• Área = 8 × 6 = 48 m².\n• Perímetro = 2 × (8 + 6) = 28 m.\n• Diagonal (Pitágoras): d² = 8² + 6² = 64 + 36 = 100 → d = √100 = 10 m."
      },
      flashcards: [
        {
          q: "Qual a fórmula da área do Trapézio e do Triângulo?",
          a: "Trapézio: ((Base maior + base menor) × altura) / 2. Triângulo: (base × altura) / 2."
        },
        {
          q: "Quais são os dois triângulos retângulos pitagóricos mais cobrados para ganhar tempo na prova?",
          a: "Triângulo (3, 4, 5) e seus múltiplos (6, 8, 10; 9, 12, 15) e o triângulo (5, 12, 13)."
        },
        {
          q: "Como calcular o volume de um paralelepípedo (caixa retangular) e de um cilindro?",
          a: "Paralelepípedo: V = a × b × c. Cilindro: V = π × r² × h."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-mat-01",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      trap: "Somar porcentagens em aumentos ou descontos sucessivos.",
      example: "Achar que dois aumentos consecutivos de 10% equivalem a um aumento total de 20%.",
      howToAvoid: "Multiplique os fatores de correção: 1,10 × 1,10 = 1,21, o que dá 21% de aumento total."
    },
    {
      id: "trap-mat-02",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      trap: "Converter horas decimais diretamente como se fossem minutos (base 100 em vez de base 60).",
      example: "Escrever que 1,4 hora equivale a 1 hora e 40 minutos.",
      howToAvoid: "Multiplique a parte decimal por 60: 0,4 × 60 = 24 minutos. Logo, 1,4h = 1h24min."
    },
    {
      id: "trap-mat-03",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      trap: "Confundir raio com diâmetro nas fórmulas de área (π·r²) e comprimento (2·π·r) do círculo.",
      example: "O enunciado dá diâmetro = 10 cm e o candidato substitui r = 10 na fórmula.",
      howToAvoid: "Sempre divida o diâmetro por 2 antes de aplicar a fórmula (se d = 10 cm, então r = 5 cm)."
    },
    {
      id: "trap-mat-04",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      trap: "Aplicar J = C · i · t com taxa ao ano e tempo em meses sem converter.",
      example: "Usar i = 12% ao ano e t = 5 meses multiplicando 12 × 5 diretamente.",
      howToAvoid: "Converta primeiro: 12% ao ano = 1% ao mês, e só então multiplique por 5 meses."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: OPERAÇÕES COM REAIS, MMC E MDC ---
    {
      id: "q-mat-mmc-01",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Três rotinas de monitoramento verificam um servidor em intervalos regulares: a primeira a cada 15 minutos, a segunda a cada 20 minutos e a terceira a cada 30 minutos. Se todas foram executadas simultaneamente às 09h00, qual será o próximo horário em que voltarão a ocorrer juntas?",
      options: [
        "09h30",
        "09h45",
        "10h00",
        "10h30",
        "11h00"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 30 não é múltiplo de 20.",
        "Errada: 45 não é múltiplo de 20 nem de 30.",
        "Correta: MMC(15, 20, 30) = 60 minutos = 1 hora. 09h00 + 1h = 10h00.",
        "Errada: 90 minutos não é o mínimo múltiplo comum.",
        "Errada: 120 minutos é múltiplo comum, mas não o mínimo."
      ]
    },
    {
      id: "q-mat-mmc-02",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um técnico precisa cortar dois rolos de cabo de rede, um com 72 metros e outro com 108 metros, em pedaços de mesmo comprimento, sendo esse comprimento o maior possível e sem haver sobras. Quantos pedaços de cabo ele obterá ao todo?",
      options: [
        "3",
        "5",
        "6",
        "18",
        "36"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 3 é apenas a quantidade de pedaços do rolo de 108 m.",
        "Correta: MDC(72, 108) = 36 metros por pedaço. Do rolo de 72 m: 72 ÷ 36 = 2 pedaços; do rolo de 108 m: 108 ÷ 36 = 3 pedaços. Total = 2 + 3 = 5 pedaços.",
        "Errada: soma incorreta.",
        "Errada: 18 é divisor comum, mas não o máximo.",
        "Errada: 36 é o comprimento de cada pedaço em metros, mas a pergunta pede o TOTAL DE PEDAÇOS."
      ]
    },
    {
      id: "q-mat-mmc-03",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Calcule o valor da expressão numérica: 24 ÷ 3 × 2 + (15 - 3²) ÷ 2.",
      options: [
        "7",
        "10",
        "19",
        "22",
        "25"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: provavelmente fez 24 ÷ (3×2) = 4.",
        "Errada: erro na potência 3².",
        "Correta: 24 ÷ 3 × 2 = 8 × 2 = 16. No parêntese: 15 - 9 = 6; 6 ÷ 2 = 3. Total: 16 + 3 = 19.",
        "Errada: não dividiu o parêntese por 2.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-mmc-04",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um analista gastou 2/5 do seu orçamento mensal com equipamentos e 1/3 do mesmo orçamento com licenças de software. Qual fração do orçamento ainda restou disponível?",
      options: [
        "3/8",
        "4/15",
        "11/15",
        "7/15",
        "2/15"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: somou numeradores e denominadores diretamente.",
        "Correta: Gasto total = 2/5 + 1/3 = (6 + 5)/15 = 11/15. Restante = 1 - 11/15 = 4/15.",
        "Errada: 11/15 é a fração gasta, não a que restou.",
        "Errada: subtração incorreta.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-mmc-05",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sabe-se que o MDC entre dois números naturais é 6 e o MMC entre eles é 180. Se um desses números é 30, qual é o outro número?",
      options: [
        "24",
        "36",
        "42",
        "48",
        "60"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 30 × 24 = 720 ≠ 1080.",
        "Correta: A × B = MMC × MDC → 30 × B = 180 × 6 = 1.080 → B = 1.080 ÷ 30 = 36.",
        "Errada: 30 × 42 = 1.260.",
        "Errada: 30 × 48 = 1.440.",
        "Errada: MMC(30, 60) seria 60, não 180."
      ]
    },
    {
      id: "q-mat-mmc-06",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "O resultado da operação (0,75 + 1/4) ÷ 0,5 é igual a:",
      options: [
        "0,5",
        "1,0",
        "1,5",
        "2,0",
        "2,5"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 0,5 seria multiplicando por 0,5 em vez de dividir.",
        "Errada: 1,0 é apenas o resultado do parêntese.",
        "Errada: cálculo incorreto.",
        "Correta: 0,75 + 0,25 = 1,0. Dividindo 1,0 por 0,5 (= 1/2), obtém-se 2,0.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-mmc-07",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Quantos divisores naturais positivos possui o número 36?",
      options: [
        "6",
        "8",
        "9",
        "10",
        "12"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: faltam divisores.",
        "Errada: faltam divisores.",
        "Correta: Fatorando 36 = 2² × 3². Soma-se 1 a cada expoente e multiplica-se: (2 + 1) × (2 + 1) = 3 × 3 = 9 divisores (1, 2, 3, 4, 6, 9, 12, 18, 36).",
        "Errada: contagem incorreta.",
        "Errada: contagem incorreta."
      ]
    },
    {
      id: "q-mat-mmc-08",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um arquivo de 4,8 GB será dividido em partes iguais de 600 MB cada para transferência. Sabendo que 1 GB = 1.000 MB nessa especificação, quantas partes serão geradas?",
      options: [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 6 × 600 = 3.600 MB.",
        "Errada: 7 × 600 = 4.200 MB.",
        "Correta: 4,8 GB = 4.800 MB. Dividindo 4.800 ÷ 600 = 8 partes.",
        "Errada: 9 × 600 = 5.400 MB.",
        "Errada: 10 × 600 = 6.000 MB."
      ]
    },
    {
      id: "q-mat-mmc-09",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual é o valor de √144 + 2⁵ - 3³?",
      options: [
        "15",
        "17",
        "19",
        "21",
        "25"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: erro na subtração.",
        "Correta: √144 = 12; 2⁵ = 32; 3³ = 27. Logo: 12 + 32 - 27 = 44 - 27 = 17.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-mmc-10",
      subjectId: "matematica_rlm",
      topicId: "mat-reais-mmc-mdc",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma equipe de TI, 3/4 dos membros são analistas. Entre esses analistas, 2/3 possuem certificação em redes. Qual fração da equipe total representa os analistas certificados em redes?",
      options: [
        "1/2",
        "5/7",
        "6/7",
        "1/4",
        "2/9"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: (2/3) de (3/4) = (2/3) × (3/4) = 6/12 = 1/2 (metade da equipe).",
        "Errada: somou numeradores e denominadores.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },

    // --- 10 QUESTÕES: RAZÃO, PROPORÇÃO, PORCENTAGEM E REGRA DE TRÊS ---
    {
      id: "q-mat-porc-01",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "O preço de uma licença de software sofreu dois reajustes sucessivos: primeiro um aumento de 10% e, no semestre seguinte, um novo aumento de 20%. O percentual acumulado de aumento sobre o valor inicial foi de:",
      options: [
        "30%",
        "31%",
        "32%",
        "28%",
        "35%"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: pegadinha clássica de somar 10% + 20% = 30%.",
        "Errada: cálculo incorreto.",
        "Correta: Fator acumulado = 1,10 × 1,20 = 1,32, o que corresponde a 32% de aumento.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-02",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma central de suporte, 4 analistas atendem 120 chamados em 6 horas. Mantendo o mesmo ritmo de trabalho, quantos chamados 6 analistas atenderão em 8 horas?",
      options: [
        "180",
        "200",
        "220",
        "240",
        "260"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: considerou apenas o aumento de analistas.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Correta: Regra de três composta: (4 × 6) / 120 = (6 × 8) / x → 24/120 = 48/x → 1/5 = 48/x → x = 240 chamados.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-03",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma verba de R$ 45.000,00 será dividida entre três setores em partes diretamente proporcionais a 2, 3 e 4. Quanto receberá o setor correspondente à maior parte?",
      options: [
        "R$ 10.000,00",
        "R$ 15.000,00",
        "R$ 18.000,00",
        "R$ 20.000,00",
        "R$ 22.500,00"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: R$ 10.000,00 é a menor parte (2k).",
        "Errada: R$ 15.000,00 é a parte intermediária (3k).",
        "Errada: cálculo incorreto.",
        "Correta: Soma das partes = 2 + 3 + 4 = 9. Constante k = 45.000 ÷ 9 = 5.000. Maior parte = 4 × 5.000 = R$ 20.000,00.",
        "Errada: seria metade da verba."
      ]
    },
    {
      id: "q-mat-porc-04",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Para migrar um banco de dados, 6 técnicos levam 10 dias. Se forem alocados apenas 4 técnicos com a mesma produtividade, em quantos dias a migração será concluída?",
      options: [
        "6,6 dias",
        "12 dias",
        "14 dias",
        "15 dias",
        "18 dias"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: aplicou regra de três direta em vez de inversa.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Correta: Grandezas inversamente proporcionais (menos técnicos → mais dias): 4 · x = 6 · 10 → 4x = 60 → x = 15 dias.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-05",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Após um desconto de 15%, um notebook corporativo saiu por R$ 3.400,00. Qual era o preço original do equipamento antes do desconto?",
      options: [
        "R$ 3.910,00",
        "R$ 4.000,00",
        "R$ 3.850,00",
        "R$ 4.100,00",
        "R$ 3.740,00"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: erro clássico de calcular +15% sobre R$ 3.400,00 (3.400 × 1,15 = 3.910).",
        "Correta: 0,85 · P = 3.400 → P = 3.400 ÷ 0,85 = R$ 4.000,00.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-06",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A razão entre o número de programadores e o número de analistas de suporte de um departamento é 3/5. Se há 18 programadores, qual é o total de profissionais (programadores + analistas) nesse departamento?",
      options: [
        "30",
        "42",
        "48",
        "54",
        "60"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 30 é apenas o número de analistas de suporte.",
        "Errada: soma incorreta.",
        "Correta: 3/5 = 18/A → 3A = 90 → A = 30 analistas. Total = 18 + 30 = 48 profissionais.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-07",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um concurso com 1.200 inscritos, 35% faltaram no dia da prova. Dos candidatos que compareceram, 25% atingiram a nota mínima. Quantos candidatos atingiram a nota mínima?",
      options: [
        "195",
        "210",
        "300",
        "420",
        "780"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Presentes = 65% de 1.200 = 0,65 × 1.200 = 780 candidatos. Aprovados = 25% de 780 = 780 ÷ 4 = 195 candidatos.",
        "Errada: 25% de 840 (erro ao calcular presentes).",
        "Errada: 300 é 25% do total de inscritos, ignorando os faltantes.",
        "Errada: 420 é o número de faltantes (35% de 1.200).",
        "Errada: 780 é o número de presentes."
      ]
    },
    {
      id: "q-mat-porc-08",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um servidor processa 450 requisições a cada 3 minutos. Quantas requisições ele processará em 1 hora e 20 minutos?",
      options: [
        "9.000",
        "10.500",
        "12.000",
        "13.500",
        "15.000"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 9.000 corresponde a 60 minutos.",
        "Errada: cálculo incorreto.",
        "Correta: 1h20min = 80 minutos. Taxa por minuto = 450 ÷ 3 = 150 req/min. Em 80 min: 150 × 80 = 12.000 requisições.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-09",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Se x/4 = (x + 6)/7, o valor de x é:",
      options: [
        "4",
        "6",
        "8",
        "10",
        "12"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 4/4 = 1 e 10/7 ≠ 1.",
        "Errada: 6/4 = 1,5 e 12/7 ≠ 1,5.",
        "Correta: 7x = 4(x + 6) → 7x = 4x + 24 → 3x = 24 → x = 8 (8/4 = 2 e 14/7 = 2).",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-porc-10",
      subjectId: "matematica_rlm",
      topicId: "mat-proporcao-porcentagem",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "De 80 questões de um simulado, um candidato acertou 68. Qual foi o seu percentual de acerto?",
      options: [
        "75%",
        "80%",
        "82%",
        "85%",
        "88%"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 75% de 80 = 60.",
        "Errada: 80% de 80 = 64.",
        "Errada: cálculo incorreto.",
        "Correta: 68 ÷ 80 = 17 ÷ 20 = 0,85 = 85%.",
        "Errada: 88% de 80 = 70,4."
      ]
    },

    // --- 10 QUESTÕES: MÉDIA, JUROS SIMPLES E EQUAÇÕES DO 1º GRAU ---
    {
      id: "q-mat-med-01",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A média aritmética das idades de 5 analistas de um setor é 32 anos. Se um novo analista de 38 anos ingressar na equipe, qual será a nova média de idade do grupo?",
      options: [
        "32,5 anos",
        "33 anos",
        "34 anos",
        "35 anos",
        "36 anos"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: cálculo incorreto.",
        "Correta: Soma inicial = 5 × 32 = 160 anos. Nova soma = 160 + 38 = 198 anos. Nova média = 198 ÷ 6 = 33 anos.",
        "Errada: cálculo incorreto.",
        "Errada: fez (32 + 38)/2 = 35 sem considerar os pesos.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-med-02",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Um capital de R$ 5.000,00 foi aplicado no regime de juros simples à taxa de 18% ao ano durante 8 meses. Ao final desse período, o montante resgatado foi de:",
      options: [
        "R$ 5.600,00",
        "R$ 5.720,00",
        "R$ 6.200,00",
        "R$ 7.200,00",
        "R$ 12.200,00"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Taxa mensal = 18% ÷ 12 = 1,5% a.m. (0,015). J = 5.000 × 0,015 × 8 = R$ 600,00. Montante = 5.000 + 600 = R$ 5.600,00.",
        "Errada: 720 seria para 12 meses (18% de 4.000).",
        "Errada: cálculo incorreto.",
        "Errada: multiplicou sem converter a taxa anual para mensal.",
        "Errada: multiplicou 5.000 × 0,18 × 8 sem converter."
      ]
    },
    {
      id: "q-mat-med-03",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um processo seletivo, a prova objetiva tem peso 3 e a prova prática tem peso 2. Se um candidato tirou 7,0 na prova objetiva e 8,5 na prova prática, qual foi sua média ponderada?",
      options: [
        "7,5",
        "7,6",
        "7,75",
        "7,8",
        "8,0"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: cálculo incorreto.",
        "Correta: Mp = (7,0 × 3 + 8,5 × 2) / (3 + 2) = (21 + 17) / 5 = 38 / 5 = 7,6.",
        "Errada: 7,75 é a média aritmética simples (7,0 + 8,5)/2.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-med-04",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma sala de TI há 28 equipamentos entre notebooks e desktops. Sabe-se que o número de notebooks excede o número de desktops em 6 unidades. Quantos desktops há na sala?",
      options: [
        "9",
        "11",
        "14",
        "17",
        "22"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 9 + 15 = 24 ≠ 28.",
        "Correta: N + D = 28 e N - D = 6. Somando as equações: 2N = 34 → N = 17 notebooks. Logo, D = 28 - 17 = 11 desktops.",
        "Errada: 14 seria se fossem quantidades iguais.",
        "Errada: 17 é o número de notebooks, não de desktops.",
        "Errada: 28 - 6 = 22 (esqueceu de dividir por 2)."
      ]
    },
    {
      id: "q-mat-med-05",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Durante quanto tempo um capital de R$ 3.000,00 deve ficar aplicado a juros simples de 2% ao mês para gerar R$ 540,00 de juros?",
      options: [
        "6 meses",
        "8 meses",
        "9 meses",
        "10 meses",
        "12 meses"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 3.000 × 0,02 × 6 = 360.",
        "Errada: 3.000 × 0,02 × 8 = 480.",
        "Correta: 540 = 3.000 × 0,02 × t → 540 = 60t → t = 540 ÷ 60 = 9 meses.",
        "Errada: 3.000 × 0,02 × 10 = 600.",
        "Errada: 3.000 × 0,02 × 12 = 720."
      ]
    },
    {
      id: "q-mat-med-06",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Comprando 3 teclados e 2 mouses, um setor gastou R$ 260,00. Comprando 2 teclados e 4 mouses dos mesmos modelos, o gasto foi de R$ 240,00. Qual é o preço unitário de cada teclado?",
      options: [
        "R$ 25,00",
        "R$ 50,00",
        "R$ 60,00",
        "R$ 70,00",
        "R$ 80,00"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: R$ 25,00 é o preço de cada mouse.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Correta: 3T + 2M = 260 (×2 → 6T + 4M = 520). Subtraindo (2T + 4M = 240): 4T = 280 → T = R$ 70,00.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-med-07",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "O triplo de um número somado com 14 é igual ao quíntuplo desse mesmo número subtraído de 10. Esse número é:",
      options: [
        "8",
        "10",
        "12",
        "14",
        "16"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 3(8)+14 = 38 ≠ 5(8)-10 = 30.",
        "Errada: 3(10)+14 = 44 ≠ 5(10)-10 = 40.",
        "Correta: 3x + 14 = 5x - 10 → 2x = 24 → x = 12 (3×12 + 14 = 50 e 5×12 - 10 = 50).",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-med-08",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A média salarial de 10 funcionários é R$ 3.500,00. Se todos receberem um abono fixo de R$ 300,00, a nova média salarial será:",
      options: [
        "R$ 3.530,00",
        "R$ 3.650,00",
        "R$ 3.800,00",
        "R$ 4.000,00",
        "R$ 6.500,00"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: dividiu 300 por 10, mas o abono foi dado a TODOS os 10 funcionários.",
        "Errada: cálculo incorreto.",
        "Correta: propriedade da média aritmética — somando uma constante k a todos os elementos, a média aumenta exatamente k: 3.500 + 300 = R$ 3.800,00.",
        "Errada: cálculo incorreto.",
        "Errada: somou 3.000 em vez de 300."
      ]
    },
    {
      id: "q-mat-med-09",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A qual taxa mensal de juros simples um capital de R$ 2.000,00 produz um montante de R$ 2.360,00 em 6 meses?",
      options: [
        "2% ao mês",
        "2,5% ao mês",
        "3% ao mês",
        "3,5% ao mês",
        "4% ao mês"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 2% ao mês renderia R$ 240,00.",
        "Errada: 2,5% ao mês renderia R$ 300,00.",
        "Correta: J = 2.360 - 2.000 = R$ 360,00. 360 = 2.000 × i × 6 → 360 = 12.000i → i = 0,03 = 3% ao mês.",
        "Errada: 3,5% ao mês renderia R$ 420,00.",
        "Errada: 4% ao mês renderia R$ 480,00."
      ]
    },
    {
      id: "q-mat-med-10",
      subjectId: "matematica_rlm",
      topicId: "mat-media-juros-equacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um candidato precisa obter média mínima 6,0 em 4 avaliações. Nas três primeiras provas obteve notas 5,0, 6,5 e 5,5. Qual deve ser sua nota mínima na quarta prova?",
      options: [
        "6,0",
        "6,5",
        "7,0",
        "7,5",
        "8,0"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: média ficaria 23 ÷ 4 = 5,75.",
        "Errada: média ficaria 23,5 ÷ 4 = 5,875.",
        "Correta: Soma necessária = 6,0 × 4 = 24,0. Soma atual = 5,0 + 6,5 + 5,5 = 17,0. Falta: 24,0 - 17,0 = 7,0.",
        "Errada: superaria o mínimo necessário.",
        "Errada: superaria o mínimo necessário."
      ]
    },

    // --- 10 QUESTÕES: SISTEMAS DE MEDIDAS, TABELAS E GRÁFICOS ---
    {
      id: "q-mat-medg-01",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Um processo de backup automatizado levou exatas 2,35 horas para ser concluído. Esse tempo corresponde a:",
      options: [
        "2 horas e 35 minutos.",
        "2 horas e 21 minutos.",
        "2 horas e 15 minutos.",
        "2 horas e 30 minutos.",
        "2 horas e 42 minutos."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: pegadinha de tratar tempo em base 100.",
        "Correta: 2 horas + 0,35 × 60 minutos = 2 horas e 21 minutos.",
        "Errada: 15 minutos equivale a 0,25 hora.",
        "Errada: 30 minutos equivale a 0,50 hora.",
        "Errada: 42 minutos equivale a 0,70 hora."
      ]
    },
    {
      id: "q-mat-medg-02",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma caixa d'água com formato de paralelepípedo possui capacidade de 1,8 m³. Esse volume equivale a:",
      options: [
        "18 litros.",
        "180 litros.",
        "1.800 litros.",
        "18.000 litros.",
        "180.000 litros."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: multiplicou por 10.",
        "Errada: multiplicou por 100.",
        "Correta: 1 m³ = 1.000 litros → 1,8 × 1.000 = 1.800 litros.",
        "Errada: multiplicou por 10.000.",
        "Errada: multiplicou por 100.000."
      ]
    },
    {
      id: "q-mat-medg-03",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um gráfico de setores (pizza) que representa a distribuição de 400 chamados técnicos por categoria, o setor 'Rede e Internet' apresenta um ângulo central de 108°. Quantos chamados pertencem a essa categoria?",
      options: [
        "108",
        "120",
        "140",
        "150",
        "180"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 108 é o ângulo em graus, não a quantidade de chamados.",
        "Correta: 108° / 360° = 0,30 (30%). 30% de 400 = 0,30 × 400 = 120 chamados.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: 180 seria metade (180°)."
      ]
    },
    {
      id: "q-mat-medg-04",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um terreno possui área de 2,5 hectares (ha). Sabendo que 1 hectare equivale a 10.000 m², a área desse terreno em metros quadrados é:",
      options: [
        "250 m²",
        "2.500 m²",
        "25.000 m²",
        "250.000 m²",
        "2.500.000 m²"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: multiplicou por 100.",
        "Errada: multiplicou por 1.000.",
        "Correta: 2,5 × 10.000 = 25.000 m².",
        "Errada: multiplicou por 100.000.",
        "Errada: multiplicou por 1.000.000."
      ]
    },
    {
      id: "q-mat-medg-05",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma tabela de atendimentos registrou os seguintes totais semanais: Segunda: 42; Terça: 38; Quarta: 55; Quinta: 45; Sexta: 60. Qual foi o percentual de atendimentos realizados na Sexta-feira em relação ao total da semana?",
      options: [
        "20%",
        "22%",
        "25%",
        "28%",
        "30%"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 20% de 240 = 48.",
        "Errada: cálculo incorreto.",
        "Correta: Total = 42 + 38 + 55 + 45 + 60 = 240 atendimentos. Sexta-feira: 60 ÷ 240 = 1/4 = 25%.",
        "Errada: cálculo incorreto.",
        "Errada: 30% de 240 = 72."
      ]
    },
    {
      id: "q-mat-medg-06",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Convertendo 45.000 centímetros (cm) para quilômetros (km), obtém-se:",
      options: [
        "0,045 km",
        "0,45 km",
        "4,5 km",
        "45 km",
        "450 km"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: dividiu por 1.000.000.",
        "Correta: 45.000 cm ÷ 100 = 450 metros. 450 m ÷ 1.000 = 0,45 km.",
        "Errada: dividiu apenas por 10.000.",
        "Errada: dividiu por 1.000.",
        "Errada: converteu apenas para metros."
      ]
    },
    {
      id: "q-mat-medg-07",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Quantos segundos existem em 2 horas, 15 minutos e 30 segundos?",
      options: [
        "7.530 s",
        "8.130 s",
        "8.430 s",
        "9.030 s",
        "12.930 s"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: erro na conversão de 15 minutos.",
        "Correta: 2 × 3.600 = 7.200 s; 15 × 60 = 900 s; + 30 s → 7.200 + 900 + 30 = 8.130 segundos.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-medg-08",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um frasco contém 750 mL de álcool isopropílico para limpeza de componentes eletrônicos. Esse volume corresponde a:",
      options: [
        "0,075 L",
        "0,75 L",
        "7,5 L",
        "75 dm³",
        "750 cm³ e 7,5 L"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: dividiu por 10.000.",
        "Correta: 1 litro = 1.000 mL → 750 ÷ 1.000 = 0,75 L.",
        "Errada: multiplicou em vez de dividir.",
        "Errada: 750 mL = 0,75 dm³.",
        "Errada: 750 cm³ está certo, mas não equivale a 7,5 L."
      ]
    },
    {
      id: "q-mat-medg-09",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma área de 3,5 m² corresponde a quantos centímetros quadrados (cm²)?",
      options: [
        "350 cm²",
        "3.500 cm²",
        "35.000 cm²",
        "350.000 cm²",
        "3.500.000 cm²"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: multiplicou por 100 (escala linear, não de área).",
        "Errada: multiplicou por 1.000.",
        "Correta: 1 m² = 100 cm × 100 cm = 10.000 cm². Logo, 3,5 × 10.000 = 35.000 cm².",
        "Errada: multiplicou por 100.000.",
        "Errada: multiplicou por 1.000.000."
      ]
    },
    {
      id: "q-mat-medg-10",
      subjectId: "matematica_rlm",
      topicId: "mat-medidas-graficos",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma tabela de controle de estoque, havia 320 cabos HDMI em janeiro. Em fevereiro houve queda de 15% e, em março, entrada de 48 novos cabos. Qual o estoque ao final de março?",
      options: [
        "272",
        "300",
        "320",
        "336",
        "353"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 272 é o estoque ao final de fevereiro (320 × 0,85).",
        "Errada: cálculo incorreto.",
        "Correta: Fevereiro: 320 - 15% de 320 = 320 - 48 = 272. Março: 272 + 48 = 320 cabos.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto."
      ]
    },

    // --- 10 QUESTÕES: GEOMETRIA BÁSICA ---
    {
      id: "q-mat-geo-01",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um cabo de rede deve ser passado em linha reta pela diagonal do piso de uma sala retangular que mede 12 metros de comprimento por 5 metros de largura. Qual o comprimento mínimo desse trecho diagonal de cabo?",
      options: [
        "13 m",
        "14 m",
        "15 m",
        "17 m",
        "60 m"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Teorema de Pitágoras: d² = 12² + 5² = 144 + 25 = 169 → d = √169 = 13 m.",
        "Errada: cálculo incorreto.",
        "Errada: cálculo incorreto.",
        "Errada: 17 é apenas a soma 12 + 5.",
        "Errada: 60 é a área da sala."
      ]
    },
    {
      id: "q-mat-geo-02",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Uma praça circular possui diâmetro igual a 20 metros. Adotando π = 3,14, qual é a área aproximada dessa praça?",
      options: [
        "62,8 m²",
        "314 m²",
        "628 m²",
        "1.256 m²",
        "125,6 m²"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 62,8 m é o perímetro (2 · π · r), não a área.",
        "Correta: Se diâmetro = 20 m, então raio r = 10 m. Área = π · r² = 3,14 × 10² = 3,14 × 100 = 314 m².",
        "Errada: multiplicou 314 por 2.",
        "Errada: usou r = 20 (diâmetro) na fórmula da área.",
        "Errada: cálculo incorreto."
      ]
    },
    {
      id: "q-mat-geo-03",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um terreno em formato de trapézio possui base maior medindo 24 m, base menor medindo 16 m e altura igual a 10 m. Qual é a área desse terreno?",
      options: [
        "160 m²",
        "200 m²",
        "240 m²",
        "384 m²",
        "400 m²"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: cálculo incorreto.",
        "Correta: Área = ((B + b) × h) / 2 = ((24 + 16) × 10) / 2 = (40 × 10) / 2 = 200 m².",
        "Errada: cálculo incorreto.",
        "Errada: multiplicou 24 × 16.",
        "Errada: esqueceu de dividir por 2."
      ]
    },
    {
      id: "q-mat-geo-04",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um triângulo, dois ângulos internos medem 48° e 74°. Qual é a medida do terceiro ângulo interno?",
      options: [
        "48°",
        "58°",
        "68°",
        "78°",
        "122°"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: soma daria 170°.",
        "Correta: A soma dos ângulos internos de um triângulo é 180°. 180° - (48° + 74°) = 180° - 122° = 58°.",
        "Errada: soma daria 190°.",
        "Errada: soma daria 200°.",
        "Errada: 122° é a soma dos dois ângulos dados."
      ]
    },
    {
      id: "q-mat-geo-05",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um bloco retangular (paralelepípedo) possui dimensões de 40 cm de comprimento, 30 cm de largura e 20 cm de altura. Qual é o seu volume em litros?",
      options: [
        "2,4 L",
        "24 L",
        "240 L",
        "2.400 L",
        "24.000 L"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: dividiu por 10.000.",
        "Correta: Volume = 40 × 30 × 20 = 24.000 cm³. Como 1.000 cm³ = 1 L, temos 24.000 ÷ 1.000 = 24 litros.",
        "Errada: dividiu apenas por 100.",
        "Errada: dividiu por 10.",
        "Errada: 24.000 é o volume em cm³, não em litros."
      ]
    },
    {
      id: "q-mat-geo-06",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um quadrado possui área igual a 81 cm². Qual é o perímetro desse quadrado?",
      options: [
        "9 cm",
        "18 cm",
        "27 cm",
        "36 cm",
        "40,5 cm"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 9 cm é a medida de apenas um lado (√81 = 9).",
        "Errada: soma de apenas dois lados.",
        "Errada: soma de apenas três lados.",
        "Correta: Lado = √81 = 9 cm. Perímetro = 4 × 9 = 36 cm.",
        "Errada: metade da área."
      ]
    },
    {
      id: "q-mat-geo-07",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Dois ângulos são suplementares. Se o menor deles mede 65°, quanto mede o maior?",
      options: [
        "25°",
        "35°",
        "105°",
        "115°",
        "125°"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 25° é o ângulo complementar (90° - 65°).",
        "Errada: cálculo incorreto.",
        "Errada: 105° + 65° = 170°.",
        "Correta: Ângulos suplementares somam 180°. Logo: 180° - 65° = 115°.",
        "Errada: 125° + 65° = 190°."
      ]
    },
    {
      id: "q-mat-geo-08",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um losango possui diagonal maior medindo 18 cm e diagonal menor medindo 12 cm. Qual é a área desse losango?",
      options: [
        "30 cm²",
        "60 cm²",
        "108 cm²",
        "216 cm²",
        "324 cm²"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: soma das diagonais.",
        "Errada: dobro da soma.",
        "Correta: Área do losango = (D × d) / 2 = (18 × 12) / 2 = 216 / 2 = 108 cm².",
        "Errada: 216 é D × d sem dividir por 2.",
        "Errada: 18²."
      ]
    },
    {
      id: "q-mat-geo-09",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um cubo possui aresta medindo 5 cm. Qual é a soma das áreas de todas as suas faces (área total do cubo)?",
      options: [
        "25 cm²",
        "100 cm²",
        "125 cm²",
        "150 cm²",
        "300 cm²"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: 25 cm² é a área de apenas 1 face (5²).",
        "Errada: área de 4 faces (área lateral).",
        "Errada: 125 cm³ é o VOLUME do cubo (5³).",
        "Correta: Um cubo tem 6 faces quadradas iguais: 6 × 5² = 6 × 25 = 150 cm².",
        "Errada: dobro da área total."
      ]
    },
    {
      id: "q-mat-geo-10",
      subjectId: "matematica_rlm",
      topicId: "mat-geometria",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um retângulo tem perímetro igual a 54 cm. Sabendo que o comprimento é o dobro da largura, qual é a área desse retângulo?",
      options: [
        "81 cm²",
        "126 cm²",
        "162 cm²",
        "180 cm²",
        "324 cm²"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 81 é largura ao quadrado.",
        "Errada: cálculo incorreto.",
        "Correta: Perímetro = 2(2L + L) = 6L = 54 → L = 9 cm e Comprimento = 18 cm. Área = 18 × 9 = 162 cm².",
        "Errada: cálculo incorreto.",
        "Errada: dobro da área."
      ]
    }
  ]
});