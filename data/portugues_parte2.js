window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 6: CONCORDÂNCIA VERBAL E NOMINAL
    // =========================================================================
    {
      id: "pt-concordancia",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Concordância Verbal e Nominal",
      summary: [
        "Regra Geral Verbal: o verbo concorda com o núcleo do sujeito em número e pessoa, mesmo que o sujeito esteja posposto ('Faltam apenas dois dias para a prova').",
        "Verbos Impessoais (ficam SEMPRE na 3ª pessoa do singular — não têm sujeito): 1) HAVER no sentido de existir/ocorrer ('Havia muitos candidatos'); 2) FAZER indicando tempo decorrido ou clima ('Faz dois anos que estudo'); 3) Fenômenos da natureza. Atenção: o verbo EXISTIR é pessoal e concorda normalmente ('Existiam muitos candidatos').",
        "Sujeito Partitivo (a maioria de, grande parte de + plural): o verbo pode ficar no singular ou ir para o plural ('A maioria dos técnicos aprovou/aprovaram o sistema').",
        "Porcentagem + Substantivo: o verbo concorda com o número ou com o substantivo ('25% da equipe faltou/faltaram'; '1% dos servidores faltou/faltaram').",
        "Concordância Nominal clássica: 1) 'É proibido / É necessário / É bom': invariável se não houver determinante ('É proibido entrada'); concorda se houver artigo ('É proibida a entrada'). 2) 'Anexo / Incluso / Obrigado / Mesmo': concordam com o substantivo ('Seguem anexas as planilhas'; 'Em anexo' é invariável). 3) 'Menos' e 'Alerta': são SEMPRE invariáveis (não existe 'menas'!)."
      ],
      example: {
        statement: "Corrija ou valide:\n1) 'Haviam vários chamados abertos no sistema.'\n2) 'Fazem três meses que o servidor foi atualizado.'\n3) 'Seguem anexo os relatórios solicitados.'",
        solution: "1) INCORRETO → 'Havia vários chamados...' ('haver' = existir é impessoal).\n2) INCORRETO → 'Faz três meses...' ('fazer' = tempo decorrido é impessoal).\n3) INCORRETO → 'Seguem anexos os relatórios...' ('anexo' é adjetivo e concorda com 'relatórios')."
      },
      flashcards: [
        {
          q: "Qual a diferença de concordância entre HAVER (sentido de existir) e EXISTIR?",
          a: "HAVER no sentido de existir é impessoal e fica sempre no singular ('Havia erros'). EXISTIR é verbo pessoal e vai para o plural ('Existiam erros')."
        },
        {
          q: "Quando a expressão 'É proibido' passa a flexionar para 'É proibida'?",
          a: "Quando o substantivo vier acompanhado de artigo ou outro determinante ('É proibida A entrada' vs. 'É proibido entrada')."
        },
        {
          q: "As palavras 'menos' e 'alerta' variam no feminino ou plural?",
          a: "NÃO. 'Menos' é sempre invariável (nunca 'menas'), e 'alerta' como advérbio permanece invariável ('Os guardas estavam alerta')."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 7: REGÊNCIA VERBAL E NOMINAL
    // =========================================================================
    {
      id: "pt-regencia",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Regência Verbal e Nominal",
      summary: [
        "Assistir: no sentido de VER/PRESENCIAR é VTI e exige preposição A ('Assistimos ao filme' — não admite 'lhe', usa-se 'a ele'). No sentido de AJUDAR/DAR ASSISTÊNCIA é VTD ('O médico assistiu o paciente').",
        "Visar: no sentido de ALMEJAR/OBJETIVAR é VTI e exige preposição A ('Visamos ao cargo público'). No sentido de MIRAR ou DAR VISTO é VTD ('O diretor visou o cheque').",
        "Aspirar: no sentido de DESEJAR/ALMEJAR é VTI com preposição A ('Aspiramos à aprovação'). No sentido de CHEIRAR/INALAR é VTD ('Aspirou o ar puro').",
        "Obedecer e Desobedecer: são SEMPRE VTI e exigem preposição A ('Obedeça às normas do edital').",
        "Preferir: exige preposição A (e NUNCA 'do que' ou intensificadores como 'mais/muito mais'). Ex: 'Prefiro estudar a trabalhar.'",
        "Chegar e Ir: exigem preposição A para indicar destino ('Chegamos ao prédio da Câmara' — evite 'chegar em' na norma culta)."
      ],
      example: {
        statement: "Identifique e corrija os desvios de regência: 'O candidato informou que prefere mais programar do que testar e que chegou no local às 8h.'",
        solution: "1) 'prefere programar A testar' (verbo preferir não aceita 'mais' nem 'do que', exige preposição 'a').\n2) 'chegou AO local às 8h' (verbo chegar exige preposição 'a')."
      },
      flashcards: [
        {
          q: "Qual a regência correta do verbo ASSISTIR no sentido de presenciar/ver?",
          a: "Verbo Transitivo Indireto com preposição A ('Assistimos ao julgamento'). Não admite pronome 'lhe' nesse sentido."
        },
        {
          q: "Por que 'Prefiro mais café do que chá' está errado na norma culta?",
          a: "Porque o verbo PREFERIR já indica superioridade (rejeita 'mais/muito mais') e exige a preposição A (rejeita 'do que'). O correto é: 'Prefiro café a chá'."
        },
        {
          q: "Qual preposição os verbos OBEDECER, DESOBEDECER, PAGAR (a alguém) e PERDOAR (a alguém) exigem?",
          a: "Exigem a preposição A ('Obedeça ao regulamento'; 'Pagou ao fornecedor')."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 8: COLOCAÇÃO PRONOMINAL
    // =========================================================================
    {
      id: "pt-colocacao",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Colocação Pronominal (Próclise, Mesóclise e Ênclise)",
      summary: [
        "Próclise (pronome ANTES do verbo): obrigatória diante de palavras atrativas: 1) Palavras negativas (não, nunca, jamais, ninguém); 2) Advérbios sem vírgula (sempre, já, aqui, talvez); 3) Pronomes relativos (que, quem, onde, cujo); 4) Pronomes indefinidos e demonstrativos (tudo, alguém, isso); 5) Conjunções subordinativas (embora, se, quando, porque); 6) Frases exclamativas/optativas ('Deus te abençoe!').",
        "Mesóclise (pronome NO MEIO do verbo): ocorre apenas com verbos no Futuro do Presente ou Futuro do Pretérito, desde que NÃO haja palavra atrativa antes ('Entregar-se-á o relatório amanhã'; mas 'Não se entregará o relatório').",
        "Ênclise (pronome DEPOIS do verbo): obrigatória no início de frase/oração (NUNCA inicie frase com pronome oblíquo átono: 'Me entregue' é errado; o certo é 'Entregue-me'), após pausa/vírgula sem palavra atrativa, e com verbo no gerúndio ou infinitivo.",
        "Adaptações fonéticas na ênclise: verbos terminados em R, S ou Z perdem essa consoante e o pronome o/a/os/as vira lo/la/los/las ('fazer + o = fazê-lo'). Verbos terminados em som nasal (m, ão, õe) transformam o/a em no/na ('entregaram + o = entregaram-no')."
      ],
      example: {
        statement: "Aplique a colocação pronominal correta:\n1) '___ (Me envia / Envia-me) o arquivo por e-mail.'\n2) 'Ninguém ___ (ajudou-nos / nos ajudou) durante a falha.'\n3) '___ (Realizar-se-á / Se realizará) a prova em fevereiro.'",
        solution: "1) Envia-me (início de frase exige ênclise).\n2) nos ajudou ('Ninguém' é pronome indefinido negativo = palavra atrativa → próclise obrigatória).\n3) Realizar-se-á (verbo no futuro do presente no início da frase, sem palavra atrativa → mesóclise)."
      },
      flashcards: [
        {
          q: "Pode-se iniciar uma frase com pronome oblíquo átono (ex: 'Me passe o relatório') na norma culta?",
          a: "NUNCA. No início de frase sem palavra atrativa antes, usa-se ênclise: 'Passe-me o relatório'."
        },
        {
          q: "Quando se usa a Mesóclise?",
          a: "Exclusivamente com verbos no Futuro do Presente ou Futuro do Pretérito, quando NÃO houver fator de próclise antes do verbo (ex: 'Dir-lhe-ei a verdade')."
        },
        {
          q: "Como fica a junção do verbo 'analisar' + pronome 'os' em ênclise?",
          a: "Analisá-los (cai o 'r' final, acentua-se a oxítona terminada em 'a' e 'os' vira 'los')."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 9: CRASE (CONSOLIDAÇÃO COMPLETA)
    // =========================================================================
    {
      id: "pt-crase",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Crase (Casos Obrigatórios, Proibidos, Facultativos e Especiais)",
      summary: [
        "Definição: fusão da preposição 'a' com o artigo definido 'a(s)' ou com o 'a' inicial de aquele(s), aquela(s), aquilo.",
        "Casos Obrigatórios: 1) Antes de palavras femininas determinadas com regência de preposição 'a' ('Referiu-se à diretora'); 2) Locuções adverbiais, prepositivas e conjuntivas femininas ('à noite', 'às vezes', 'à vista', 'à medida que', 'à procura de'); 3) Indicação de horas exatas ('às 14h', 'à meia-noite'); 4) Expressão 'à moda de' subentendida ('bife à milanesa').",
        "Casos Proibidos: antes de masculino, verbo, pronome pessoal (ela, você), pronome indefinido (toda, qualquer), pronome demonstrativo (esta, essa), palavras repetidas ('dia a dia'), e 'a' singular + palavra plural ('a pessoas').",
        "Casos Facultativos: antes de pronome possessivo feminino singular ('à minha sala'), antes de nome próprio feminino ('entreguei à Camila') e após 'até' ('fui até à/a porta').",
        "Casos Especiais: 'Casa' (próprio lar) e 'Terra' (chão firme) só levam crase se vierem especificadas ('Voltei à casa dos meus pais'). 'A distância' só leva crase se especificada ('à distância de 100 metros')."
      ],
      example: {
        statement: "Complete: 'A sessão terá início ___ 15h e seguirá até ___ 18h, destinando-se ___ servidoras inscritas.'",
        solution: "1) às 15h (hora exata).\n2) às (ou as) 18h (após 'até' antes de hora exata com artigo definido, o uso de 'às' mantém o paralelismo com 'às 15h').\n3) às servidoras (prep. 'a' + art. 'as')."
      },
      flashcards: [
        {
          q: "Por que 'de segunda a sexta-feira' não leva crase, mas 'das 8h às 17h' leva?",
          a: "Pelo paralelismo sintático: 'de' (só preposição) pede 'a' (só preposição). Já 'das' (de + as) pede 'às' (a + as)."
        },
        {
          q: "Existe crase antes dos pronomes 'esta' e 'essa'?",
          a: "NÃO. Pronomes demonstrativos iniciados por 'e' (esta, essa) não admitem artigo antes. Só ocorre crase em 'àquele(s)', 'àquela(s)' e 'àquilo'."
        },
        {
          q: "Quando 'a distância' recebe acento grave?",
          a: "Apenas quando a distância vier determinada/especificada (ex: 'Observava à distância de vinte metros'). Sem especificação ('ensino a distância'), não leva crase."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 10 (EXCLUSIVO ANALISTA): FIGURAS DE LINGUAGEM, SINTAXE, COESÃO E REDAÇÃO OFICIAL
    // =========================================================================
    {
      id: "pt-analista-avancado",
      subjectId: "portugues",
      cargo: "ANALISTA",
      title: "Figuras de Linguagem, Análise Sintática, Coesão e Redação Oficial",
      summary: [
        "Figuras de Linguagem: Metáfora (comparação implícita sem conectivo: 'Ele é uma enciclopédia'); Comparação/Símile (com conectivo: 'Rápido como um raio'); Metonímia (substituição por contiguidade: autor pela obra, parte pelo todo, marca pelo produto); Antítese (ideias opostas: 'claro e escuro'); Paradoxo/Oximoro (contradição lógica na mesma ideia: 'fogo frio'); Eufemismo (suavização: 'faltou com a verdade'); Hipérbole (exagero); Prosopopeia/Personificação (atribuir ações humanas a seres inanimados).",
        "Análise Sintática (Período Simples e Composto): Sujeito (simples, composto, oculto/desinencial, indeterminado, inexistente); Transitividade verbal (VTD, VTI, VTDI, VI, VL); Adjunto Adnominal (acompanha substantivo concreto ou abstrato com valor ativo) vs. Complemento Nominal (completa adjetivo, advérbio ou substantivo abstrato com valor passivo); Orações Subordinadas Substantivas (Subjetiva, Objetiva Direta/Indireta, Completiva Nominal, Predicativa, Apositiva), Adjetivas (Restritiva/Explicativa) e Adverbiais.",
        "Coesão Textual: Coesão Referencial (retomada por anáfora — termo já dito — ou antecipação por catáfora — termo que ainda será dito; uso de 'este' para o mais próximo/futuro e 'esse' para o já citado); Coesão Sequencial (uso adequado de conectivos e conjunções).",
        "Redação Oficial (Manual da Presidência da República): Atributos essenciais = Clareza, Precisão, Objetividade, Concisão, Coesão e Coerência, Impessoalidade, Formalidade e Padronização, Uso da Norma Padrão. Padrão Ofício unificou os antigos ofício, memorando e aviso em um único formato (Ofício). Pronomes de tratamento: Vossa Excelência (altas autoridades: Presidente, Ministros, Governadores, Prefeitos, Vereadores, Juízes) — concordância verbal e pronominal sempre na 3ª PESSOA ('Vossa Excelência apresentou seu projeto', nunca 'vosso'!). Vocativo para autoridades em geral: 'Senhor [Cargo],' (ex: 'Senhor Presidente,')."
      ],
      example: {
        statement: "Em Redação Oficial, avalie: 'Vossa Excelência, Senhor Vereador, trouxestes vossa proposta para a sessão.'",
        solution: "INCORRETO. Os pronomes de tratamento (Vossa Excelência, Vossa Senhoria) exigem concordância na 3ª PESSOA, e não na 2ª pessoa ('vós'). Correto: 'Vossa Excelência, Senhor Vereador, trouxe sua proposta para a sessão.'"
      },
      flashcards: [
        {
          q: "Na Redação Oficial, em qual pessoa gramatical deve ser feita a concordância com 'Vossa Excelência'?",
          a: "Sempre na 3ª PESSOA (do singular ou plural), tanto para verbos quanto para pronomes possessivos ('Vossa Excelência enviou seu parecer', nunca 'vosso')."
        },
        {
          q: "Qual a diferença entre Metáfora e Metonímia?",
          a: "Metáfora é comparação implícita por semelhança de sentido. Metonímia é substituição por relação real/contiguidade (ex: 'Ler Machado de Assis' = autor pela obra)."
        },
        {
          q: "Na coesão referencial, qual a diferença entre ANÁFORA e CATÁFORA?",
          a: "Anáfora retoma um termo já mencionado anteriormente no texto (usa-se 'esse/essa/isso'). Catáfora antecipa um termo que ainda vai aparecer no texto (usa-se 'este/esta/isto')."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-pt-conc-01",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      trap: "Flexionar o verbo 'haver' no plural quando está no sentido de 'existir' ou 'ocorrer'.",
      example: "Incorreto: 'Haviam dezenas de processos pendentes na secretaria.'",
      howToAvoid: "Substitua 'haver' por 'existir'. Se couber 'existir', 'haver' é impessoal e fica obrigatoriamente no singular: 'Havia dezenas de processos...'."
    },
    {
      id: "trap-pt-reg-01",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      trap: "Usar 'assistir o jogo' ou 'assistir ele' no sentido de ver/presenciar.",
      example: "Incorreto: 'Os servidores assistiram a palestra' (sem crase) ou 'assistiram-na'.",
      howToAvoid: "Assistir = ver/presenciar exige preposição A ('assistiram à palestra', 'assistiram a ela')."
    },
    {
      id: "trap-pt-col-01",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      trap: "Usar ênclise após palavra negativa, pronome relativo ou conjunção subordinativa.",
      example: "Incorreto: 'O sistema que atualizou-se ontem falhou.'",
      howToAvoid: "'Que' (pronome relativo) é ímã de próclise: 'O sistema que se atualizou ontem falhou.'"
    },
    {
      id: "trap-pt-redof-01",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      trap: "Usar 'Vossa Excelência' para falar diretamente e concordar com 'vós / vosso', ou confundir 'Vossa' com 'Sua'.",
      example: "Incorreto: 'Vossa Excelência apresentastes vosso relatório.'",
      howToAvoid: "'Vossa' = com quem se fala; 'Sua' = de quem se fala. Em ambos os casos, verbos e possessivos vão para a 3ª PESSOA ('apresentou seu relatório')."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: CONCORDÂNCIA VERBAL E NOMINAL ---
    {
      id: "q-pt-conc-01",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que a concordância verbal está CORRETA de acordo com a norma padrão.",
      options: [
        "Haviam muitos candidatos aguardando na recepção da Câmara.",
        "Fazem cinco anos que o sistema legado foi implantado.",
        "Deve haver soluções mais rápidas para esse problema de rede.",
        "Existia várias inconsistências no banco de dados.",
        "Houveram falhas graves durante a atualização noturna."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'haver' no sentido de existir é impessoal ('Havia muitos candidatos').",
        "Errada: 'fazer' indicando tempo decorrido é impessoal ('Faz cinco anos').",
        "Correta: o verbo auxiliar 'dever' acompanha a impessoalidade de 'haver' (= existir), permanecendo no singular.",
        "Errada: 'existir' é verbo pessoal e deve concordar com o sujeito plural ('Existiam várias inconsistências').",
        "Errada: 'haver' (= ocorrer) é impessoal ('Houve falhas graves')."
      ]
    },
    {
      id: "q-pt-conc-02",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa CORRETA quanto à concordância nominal.",
      options: [
        "É proibida entrada de pessoas não autorizadas na sala dos servidores.",
        "Seguem anexo as cópias dos contratos digitais.",
        "Os técnicos estavam alertas durante toda a migração.",
        "Hoje há menas requisições no servidor que ontem.",
        "É necessária a apresentação do documento oficial."
      ],
      answerIndex: 4,
      explanations: [
        "Errada: sem artigo determinando 'entrada', o correto é 'É proibido entrada'.",
        "Errada: 'anexo' concorda com 'as cópias' → 'Seguem anexas'.",
        "Errada: 'alerta' como advérbio é invariável → 'estavam alerta'.",
        "Errada: 'menos' é advérbio invariável (não existe 'menas').",
        "Correta: como 'apresentação' está determinada pelo artigo 'a', o adjetivo concorda no feminino ('É necessária a apresentação')."
      ]
    },
    {
      id: "q-pt-conc-03",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'Alugam-se salas comerciais próximas à estação', o verbo está no plural porque:",
      options: [
        "O sujeito é indeterminado.",
        "'Salas comerciais' é o sujeito paciente da voz passiva sintética.",
        "O verbo 'alugar' é impessoal.",
        "Concorda com um adjunto adverbial oculto.",
        "Trata-se de concordância ideológica (silepse)."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: quando o sujeito é indeterminado, o verbo fica obrigatoriamente no singular.",
        "Correta: VTD ('alugar') + 'se' (partícula apassivadora) + sujeito paciente ('salas comerciais') = 'Salas comerciais são alugadas'.",
        "Errada: 'alugar' é verbo pessoal transitivo direto.",
        "Errada: verbos não concordam com adjunto adverbial.",
        "Errada: é concordância gramatical estrita com o sujeito."
      ]
    },
    {
      id: "q-pt-conc-04",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a concordância verbal está INCORRETA.",
      options: [
        "Faltam apenas três semanas para a realização da prova.",
        "A maioria dos servidores aprovou a nova interface do sistema.",
        "Precisam-se de analistas experientes em segurança da informação.",
        "Mais de um técnico participou da manutenção preventiva.",
        "Os Estados Unidos investem fortemente em cibersegurança."
      ],
      answerIndex: 2,
      explanations: [
        "Correta na frase: sujeito posposto plural ('três semanas') leva o verbo ao plural.",
        "Correta na frase: com sujeito partitivo ('A maioria de'), o verbo pode concordar com o núcleo singular ('maioria').",
        "Incorreta (gabarito): VTI ('precisar de') + 'se' (índice de indeterminação do sujeito) exige verbo obrigatoriamente no singular ('Precisa-se de analistas').",
        "Correta na frase: com 'Mais de um', o verbo fica no singular (salvo reciprocidade ou repetição).",
        "Correta na frase: nome próprio plural precedido de artigo plural ('Os Estados Unidos') leva o verbo ao plural."
      ]
    },
    {
      id: "q-pt-conc-05",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Complete corretamente: 'A própria diretora disse: Muito _____, mas as planilhas enviadas _____ não estão _____.'",
      options: [
        "obrigada – anexo – bastantes",
        "obrigada – em anexo – suficientes",
        "obrigado – anexas – bastante",
        "obrigada – anexos – suficientes",
        "obrigado – em anexo – suficiente"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'anexo' deveria flexionar ('anexas') se não estivesse na locução 'em anexo'.",
        "Correta: 'obrigada' concorda com a falante (feminino); 'em anexo' é locução adverbial invariável; 'suficientes' concorda com 'as planilhas'.",
        "Errada: mulher diz 'obrigada'.",
        "Errada: 'anexos' no masculino não concorda com 'planilhas'.",
        "Errada: 'obrigado' e 'suficiente' não concordam com 'diretora' e 'planilhas'."
      ]
    },
    {
      id: "q-pt-conc-06",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que o verbo SER concorda corretamente com a indicação de horas ou datas.",
      options: [
        "Já é duas horas da tarde e o sistema não voltou.",
        "Hoje são dia 14 de fevereiro.",
        "São exatamente meio-dia e meia.",
        "Da sede da Câmara até o anexo são dois quilômetros.",
        "Eram uma hora quando o servidor reiniciou."
      ],
      answerIndex: 3,
      explanations: [
        "Errada: o correto é 'Já são duas horas'.",
        "Errada: com a palavra 'dia' expressa, usa-se singular ('Hoje é dia 14').",
        "Errada: 'meio-dia' exige singular ('É exatamente meio-dia e meia').",
        "Correta: na indicação de distância, o verbo 'ser' concorda com o numeral plural ('são dois quilômetros').",
        "Errada: 'uma hora' exige singular ('Era uma hora')."
      ]
    },
    {
      id: "q-pt-conc-07",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'O relatório e a planilha técnico-financeira foram aprovados', a concordância do adjetivo composto 'técnico-financeira' está:",
      options: [
        "Incorreta, pois adjetivos compostos são sempre invariáveis.",
        "Correta, pois nos adjetivos compostos apenas o último elemento concorda com o substantivo mais próximo.",
        "Incorreta, pois deveria ficar no masculino plural ('técnicos-financeiros').",
        "Correta apenas porque 'relatório' é substantivo masculino.",
        "Incorreta, pois deveria ser 'técnica-financeira'."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: adjetivos compostos flexionam o último elemento (exceto nomes de cores derivados de substantivos, como 'azul-marinho').",
        "Correta: apenas o segundo elemento ('financeira') flexiona, concordando com 'planilha'.",
        "Errada: o primeiro elemento não flexiona.",
        "Errada: concorda com 'planilha' (feminino singular).",
        "Errada: o primeiro elemento mantém a forma masculina singular."
      ]
    },
    {
      id: "q-pt-conc-08",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual frase apresenta concordância verbal ADEQUADA com o pronome relativo 'QUE'?",
      options: [
        "Fui eu que configurou o firewall ontem.",
        "Fui eu que configurei o firewall ontem.",
        "Fomos nós que configurou o firewall ontem.",
        "Foram eles que configurou o firewall ontem.",
        "Foste tu que configuramos o firewall ontem."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: com o pronome relativo 'que', o verbo concorda com o antecedente ('eu' → 'configurei').",
        "Correta: 'eu' (antecedente de 'que') exige 'configurei'. (Se fosse 'quem', admitiria 3ª pessoa).",
        "Errada: antecedente 'nós' exige 'configuramos'.",
        "Errada: antecedente 'eles' exige 'configuraram'.",
        "Errada: antecedente 'tu' exige 'configuraste'."
      ]
    },
    {
      id: "q-pt-conc-09",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em '1% dos candidatos pediu revisão de prova', a concordância verbal está:",
      options: [
        "Correta, concordando com o numeral '1%'.",
        "Incorreta, pois 'candidatos' está no plural e proíbe o singular.",
        "Incorreta, pois porcentagens nunca admitem verbo no singular.",
        "Correta apenas se 'candidatos' estiver no singular.",
        "Incorreta, pois deveria ser 'pediram-se'."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: em expressões porcentuais seguidas de substantivo plural, o verbo pode concordar com o numeral ('1% pediu') ou com o substantivo ('candidatos pediram').",
        "Errada: ambas as concordâncias são facultativas.",
        "Errada: porcentagens de 1% admitem singular.",
        "Errada: o substantivo plural permite dupla concordância.",
        "Errada: não há voz passiva sintética."
      ]
    },
    {
      id: "q-pt-conc-10",
      subjectId: "portugues",
      topicId: "pt-concordancia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a palavra 'BASTANTE' está flexionada corretamente.",
      options: [
        "Os analistas estudaram bastantes para o concurso.",
        "Há bastantes questões de banco de dados no simulado.",
        "As servidoras ficaram bastantes satisfeitas com o novo sistema.",
        "Elas são bastantes competentes na área de suporte.",
        "Os cabos de rede são bastantes longos."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: modifica verbo ('estudaram'), logo é advérbio invariável ('bastante').",
        "Correta: modifica o substantivo 'questões' (equivale a 'muitas questões'), funcionando como pronome indefinido adjetivo variável.",
        "Errada: modifica adjetivo ('satisfeitas') → advérbio invariável ('bastante').",
        "Errada: modifica adjetivo ('competentes') → advérbio invariável ('bastante').",
        "Errada: modifica adjetivo ('longos') → advérbio invariável ('bastante')."
      ]
    },

    // --- 10 QUESTÕES: REGÊNCIA VERBAL E NOMINAL ---
    {
      id: "q-pt-reg-01",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa que obedece integralmente às regras de regência verbal da norma culta.",
      options: [
        "O técnico assistiu o vídeo de treinamento até o final.",
        "Todos os servidores devem obedecer o regulamento interno.",
        "O analista aspira ao cargo de coordenador de TI.",
        "Prefiro mais desenvolver em Java do que em PHP.",
        "Chegamos no auditório da Câmara antes do horário."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: assistir no sentido de ver exige preposição 'a' ('assistiu ao vídeo').",
        "Errada: obedecer é VTI e exige preposição 'a' ('obedecer ao regulamento').",
        "Correta: aspirar no sentido de almejar/desejar exige preposição 'a' ('aspira ao cargo').",
        "Errada: preferir rejeita 'mais' e 'do que' ('Prefiro desenvolver em Java a desenvolver em PHP').",
        "Errada: chegar exige preposição 'a' ('Chegamos ao auditório')."
      ]
    },
    {
      id: "q-pt-reg-02",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O médico assistiu o paciente acidentado durante toda a noite', a regência do verbo 'assistir' está:",
      options: [
        "Incorreta, pois falta a preposição 'a' ('ao paciente').",
        "Correta, pois no sentido de prestar assistência/ajudar o verbo é transitivo direto.",
        "Incorreta, pois o verbo 'assistir' é intransitivo.",
        "Correta apenas se o sujeito estiver no plural.",
        "Incorreta, pois exige preposição 'de'."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: preposição 'a' é exigida no sentido de 'ver/presenciar', não no sentido de 'ajudar'.",
        "Correta: assistir = prestar socorro/ajuda é Verbo Transitivo Direto (VTD), dispensando preposição.",
        "Errada: só é intransitivo no sentido de 'morar/residir' (ex: 'Assiste em Osasco').",
        "Errada: transitividade não depende do número do sujeito.",
        "Errada: não rege preposição 'de'."
      ]
    },
    {
      id: "q-pt-reg-03",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a regência NOMINAL está INCORRETA.",
      options: [
        "O servidor tem plena capacidade para exercer a função.",
        "A nova norma é compatível com a legislação federal.",
        "O acesso restrito é inerente ao cargo de administrador.",
        "O candidato estava ansioso por receber o resultado.",
        "A decisão do diretor foi favorável com os analistas."
      ],
      answerIndex: 4,
      explanations: [
        "Correta na frase: 'capacidade para' / 'de'.",
        "Correta na frase: 'compatível com'.",
        "Correta na frase: 'inerente a'.",
        "Correta na frase: 'ansioso por' / 'para'.",
        "Incorreta (gabarito): o adjetivo 'favorável' rege a preposição 'a' ('favorável aos analistas'), e não 'com'."
      ]
    },
    {
      id: "q-pt-reg-04",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Complete as lacunas corretamente com o pronome relativo acompanhado ou não de preposição:\n'A legislação _____ nos referimos e o edital _____ normas obedecemos foram publicados hoje.'",
      options: [
        "que – cujas",
        "a que – a cujas",
        "à qual – cujas",
        "que – a cujas",
        "de que – às cujas"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: faltaram as preposições 'a' exigidas por 'referir-se a' e 'obedecer a'.",
        "Correta: quem se refere, refere-se A algo ('a que' ou 'à qual'); quem obedece, obedece A algo ('a cujas normas').",
        "Errada: faltou a preposição 'a' antes de 'cujas'.",
        "Errada: faltou a preposição 'a' antes de 'que'.",
        "Errada: 'referir-se' pede 'a' (não 'de') e 'cujas' não admite artigo ('às cujas' é erro grave)."
      ]
    },
    {
      id: "q-pt-reg-05",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em qual alternativa o verbo VISAR foi empregado no sentido de 'almejar/ter como objetivo', respeitando a regência padrão?",
      options: [
        "O chefe visou todos os documentos antes do arquivamento.",
        "O atirador visou o alvo com precisão.",
        "O novo protocolo visa à melhoria da segurança cibernética.",
        "O gerente visou o cheque para liberar o pagamento.",
        "A comissão visou os certificados dos participantes."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: sentido de 'dar visto/rubricar' (VTD).",
        "Errada: sentido de 'mirar' (VTD).",
        "Correta: no sentido de 'objetivar/almejar', visar é VTI e exige preposição 'a' ('visa à melhoria').",
        "Errada: sentido de 'dar visto' (VTD).",
        "Errada: sentido de 'rubricar' (VTD)."
      ]
    },
    {
      id: "q-pt-reg-06",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre os verbos ESQUECER e LEMBRAR, assinale a alternativa CORRETA.",
      options: [
        "Esqueci do prazo de inscrição.",
        "Esqueci-me o prazo de inscrição.",
        "Lembrei-me do prazo de inscrição.",
        "Lembrei do prazo de inscrição.",
        "Esquecemos de enviar o arquivo."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: sem pronome ('esqueci'), é VTD ('Esqueci o prazo').",
        "Errada: com pronome ('esqueci-me'), exige preposição 'de' ('Esqueci-me do prazo').",
        "Correta: verbos pronominais ('lembrar-se', 'esquecer-se') exigem a preposição 'de' ('Lembrei-me do prazo').",
        "Errada: sem pronome, exige objeto direto ('Lembrei o prazo').",
        "Errada: sem pronome, não leva preposição 'de' ('Esquecemos enviar')."
      ]
    },
    {
      id: "q-pt-reg-07",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que o verbo PAGAR está empregado conforme a regência da norma culta.",
      options: [
        "A Câmara pagou os fornecedores em dia.",
        "A Câmara pagou aos fornecedores em dia.",
        "A Câmara pagou ao boleto bancário.",
        "A Câmara pagou-o ontem (referindo-se ao técnico).",
        "Pagamos à fatura de energia elétrica."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: quando o objeto é PESSOA/ENTIDADE, pagar é VTI e exige preposição 'a'.",
        "Correta: paga-se ALGO (objeto direto) A ALGUÉM (objeto indireto com preposição 'a').",
        "Errada: paga-se 'o boleto' (coisa = objeto direto, sem preposição).",
        "Errada: para pessoa, usa-se 'pagou-lhe' (objeto indireto).",
        "Errada: 'fatura' é coisa (objeto direto, sem crase)."
      ]
    },
    {
      id: "q-pt-reg-08",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que apresenta regência CORRETA com o verbo IMPLICAR no sentido de 'acarretar / ter como consequência'.",
      options: [
        "A falta de backup implica em perda irreversível de dados.",
        "A falta de backup implica perda irreversível de dados.",
        "A falta de backup implica na perda irreversível de dados.",
        "A falta de backup implica à perda irreversível de dados.",
        "A falta de backup implica com a perda de dados."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: no sentido de acarretar, implicar é VTD (não pede preposição 'em').",
        "Correta: 'implicar' (= acarretar) é Verbo Transitivo Direto ('implica perda').",
        "Errada: uso indevido da preposição 'em'.",
        "Errada: uso indevido da preposição 'a'.",
        "Errada: 'implicar com' significa 'ter implicância/antipatia'."
      ]
    },
    {
      id: "q-pt-reg-09",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual frase está CORRETA quanto à regência dos verbos INFORMAR / AVISAR / NOTIFICAR?",
      options: [
        "Informamos aos servidores de que o sistema será atualizado.",
        "Informamos os servidores que o sistema será atualizado.",
        "Informamos aos servidores que o sistema será atualizado.",
        "Informamos os servidores sobre de que o sistema será atualizado.",
        "Informamos aos servidores à atualização."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: dequeísmo / dois objetos indiretos ('aos servidores' + 'de que').",
        "Errada: dois objetos diretos ('os servidores' + 'que...').",
        "Correta: quem informa, informa ALGO (OD: 'que o sistema...') A ALGUÉM (OI: 'aos servidores') — ou informa ALGUÉM (OD) DE ALGO (OI).",
        "Errada: preposições acumuladas.",
        "Errada: dois objetos indiretos."
      ]
    },
    {
      id: "q-pt-reg-10",
      subjectId: "portugues",
      topicId: "pt-regencia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'O cargo a que aspiro exige dedicação integral', a preposição 'a' antes do pronome relativo 'que' justifica-se pela regência do verbo:",
      options: [
        "Exigir.",
        "Aspirar.",
        "Ser (implícito).",
        "Dedicar.",
        "Ter."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'exigir' é VTD ('exige dedicação').",
        "Correta: quem aspira (no sentido de almejar), aspira A algo ('aspiro ao cargo' → 'o cargo a que aspiro').",
        "Errada: não há verbo ser.",
        "Errada: 'dedicação' é substantivo.",
        "Errada: não há verbo ter."
      ]
    },

    // --- 10 QUESTÕES: COLOCAÇÃO PRONOMINAL ---
    {
      id: "q-pt-col-01",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que a colocação do pronome oblíquo átono está CORRETA segundo a norma culta.",
      options: [
        "Me informe assim que o backup terminar.",
        "Não entregaram-me o relatório de auditoria.",
        "Entregar-se-ão os certificados na próxima semana.",
        "O servidor que desligou-se ontem precisa de revisão.",
        "Quando avisei-lhe do erro, já era tarde."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: não se inicia período com pronome oblíquo átono ('Informe-me').",
        "Errada: palavra negativa ('Não') atrai o pronome para antes do verbo ('Não me entregaram').",
        "Correta: verbo no futuro do presente no início da frase, sem palavra atrativa → mesóclise obrigatória ('Entregar-se-ão').",
        "Errada: pronome relativo ('que') exige próclise ('que se desligou').",
        "Errada: conjunção subordinativa ('Quando') exige próclise ('Quando lhe avisei')."
      ]
    },
    {
      id: "q-pt-col-02",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Ao substituir o termo destacado em 'O analista precisa CONFIGURAR OS ROTEADORES' por um pronome oblíquo átono, obtém-se:",
      options: [
        "configurar-os.",
        "configurá-los.",
        "configurar-lhes.",
        "configurá-nos.",
        "os configurar."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: verbos terminados em R perdem o R e 'os' vira 'los'.",
        "Correta: 'configurar' + 'os' = 'configurá-los'.",
        "Errada: 'configurar' é VTD, não admite 'lhes'.",
        "Errada: 'nos' é usado após som nasal (m, ão, õe).",
        "Errada: embora o infinitivo admita próclise em alguns contextos, a forma padrão enclítica esperada na substituição direta é 'configurá-los'."
      ]
    },
    {
      id: "q-pt-col-03",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'Ninguém nos avisou sobre a manutenção programada', a próclise é obrigatória devido à presença de:",
      options: [
        "Um advérbio de lugar.",
        "Um pronome indefinido (de sentido negativo).",
        "Uma conjunção coordenativa.",
        "Um verbo no futuro do pretérito.",
        "Um substantivo próprio."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'ninguém' não é advérbio.",
        "Correta: pronomes indefinidos como 'ninguém', 'alguém', 'tudo', 'nada' são palavras atrativas de próclise.",
        "Errada: não há conjunção.",
        "Errada: o verbo está no pretérito perfeito.",
        "Errada: não há substantivo próprio."
      ]
    },
    {
      id: "q-pt-col-04",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Substituindo o objeto direto em 'Os técnicos TESTARAM A REDE ontem' pelo pronome correspondente, a forma correta é:",
      options: [
        "testaram-la.",
        "testaram-a.",
        "testaram-na.",
        "testaram-lhe.",
        "testara-na."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'lo/la' ocorre após R, S ou Z.",
        "Errada: após ditongo nasal ('-am'), o pronome 'a' assume a forma 'na'.",
        "Correta: verbos terminados em som nasal (m, ão, õe) exigem 'no/na/nos/nas' → 'testaram-na'.",
        "Errada: 'testar' é VTD.",
        "Errada: alterou o tempo verbal."
      ]
    },
    {
      id: "q-pt-col-05",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a MESÓCLISE está corretamente empregada.",
      options: [
        "Não realizar-se-á a sessão por falta de quórum.",
        "Amanhã realizar-se-á a audiência pública.",
        "Realizar-se-á a audiência pública na próxima terça-feira.",
        "Todos sabem que realizar-se-á o evento.",
        "Nunca dir-te-ei o contrário."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'Não' atrai o pronome ('Não se realizará').",
        "Errada: 'Amanhã' (advérbio sem vírgula) atrai o pronome ('Amanhã se realizará').",
        "Correta: verbo no futuro do presente no início da oração, sem palavra atrativa anterior.",
        "Errada: 'que' (conjunção integrante) atrai o pronome ('que se realizará').",
        "Errada: 'Nunca' atrai o pronome ('Nunca te direi')."
      ]
    },
    {
      id: "q-pt-col-06",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'Aqui se trabalha com seriedade', a colocação do pronome 'se' antes do verbo justifica-se por:",
      options: [
        "Estar no início da frase.",
        "Haver um advérbio ('Aqui') sem pausa/vírgula atraindo o pronome.",
        "O verbo estar no imperativo afirmativo.",
        "Haver um pronome relativo oculto.",
        "Ser um caso facultativo de mesóclise."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: quem inicia a frase é o advérbio 'Aqui'.",
        "Correta: advérbios não seguidos de vírgula funcionam como fatores de próclise.",
        "Errada: o verbo está no presente do indicativo.",
        "Errada: não há pronome relativo.",
        "Errada: mesóclise só ocorre com verbos no futuro."
      ]
    },
    {
      id: "q-pt-col-07",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa INCORRETA quanto à colocação pronominal.",
      options: [
        "Em se tratando de segurança de dados, todo cuidado é pouco.",
        "Bons ventos o levem!",
        "Trouxeram-nos boas notícias sobre a homologação.",
        "Se me dissessem a verdade, eu ajudaria.",
        "Jamais esquecerei-me deste dia."
      ],
      answerIndex: 4,
      explanations: [
        "Correta na frase: estrutura fixa 'em + se + gerúndio' exige próclise.",
        "Correta na frase: frase optativa (expressa desejo) exige próclise.",
        "Correta na frase: início de frase com verbo no pretérito exige ênclise.",
        "Correta na frase: conjunção subordinativa 'Se' exige próclise.",
        "Incorreta (gabarito): o advérbio negativo 'Jamais' torna a próclise obrigatória ('Jamais me esquecerei')."
      ]
    },
    {
      id: "q-pt-col-08",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na locução verbal 'O técnico deve _____ o chamado ainda hoje', preenchendo com o verbo 'atender' + pronome 'lo', a única forma INCORRETA é:",
      options: [
        "O técnico deve atendê-lo ainda hoje.",
        "O técnico o deve atender ainda hoje.",
        "O técnico deve-o atender ainda hoje.",
        "Não se deve atendê-lo sem protocolo.",
        "O técnico deve-lo atender ainda hoje."
      ],
      answerIndex: 4,
      explanations: [
        "Correta na frase: ênclise no verbo principal no infinitivo.",
        "Correta na frase: próclise ao verbo auxiliar (sujeito explícito sem fator proibitivo).",
        "Correta na frase: ênclise ao verbo auxiliar.",
        "Correta na frase: 'Não' atrai 'se' para o auxiliar e 'lo' fica no infinitivo.",
        "Incorreta (gabarito): 'deve' termina em vogal, não pode receber '-lo'."
      ]
    },
    {
      id: "q-pt-col-09",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual palavra abaixo NÃO constitui fator obrigatório de próclise?",
      options: [
        "Nunca.",
        "Embora.",
        "Quem.",
        "O servidor.",
        "Tudo."
      ],
      answerIndex: 3,
      explanations: [
        "Errada: advérbio negativo atrai.",
        "Errada: conjunção subordinativa atrai.",
        "Errada: pronome relativo atrai.",
        "Correta: substantivo com função de sujeito ('O servidor') não é palavra atrativa obrigatória.",
        "Errada: pronome indefinido atrai."
      ]
    },
    {
      id: "q-pt-col-10",
      subjectId: "portugues",
      topicId: "pt-colocacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'Concluída a reunião, retiraram-se todos do plenário', a ênclise em 'retiraram-se' ocorre porque:",
      options: [
        "O verbo está no futuro do subjuntivo.",
        "Após pausa marcada por vírgula (sem palavra atrativa), não se usa próclise.",
        "O sujeito está anteposto ao verbo.",
        "Há uma conjunção integrante oculta.",
        "É caso obrigatório de mesóclise."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o verbo está no pretérito perfeito do indicativo.",
        "Correta: a vírgula isola a oração reduzida anteposta; iniciando a oração principal após pausa sem atrativo, usa-se ênclise.",
        "Errada: o sujeito ('todos') está posposto.",
        "Errada: não há conjunção.",
        "Errada: não é futuro."
      ]
    },

    // --- 10 QUESTÕES: EXCLUSIVOS ANALISTA (FIGURAS, SINTAXE, COESÃO E REDAÇÃO OFICIAL) ---
    {
      id: "q-pt-ana-01",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "De acordo com o Manual de Redação da Presidência da República, assinale a alternativa CORRETA quanto ao emprego dos pronomes de tratamento e seus atributos.",
      options: [
        "Ao dirigir-se diretamente a um Vereador ou Prefeito, deve-se empregar 'Sua Excelência' com o verbo na 2ª pessoa do plural.",
        "O fecho 'Atenciosamente' é empregado para autoridades superiores ao remetente, e 'Respeitosamente' para autoridades de mesma hierarquia.",
        "Os pronomes de tratamento exigem concordância verbal e pronominal na 3ª pessoa, mesmo quando precedidos de 'Vossa'.",
        "No Padrão Ofício, o Memorando é o documento exclusivo para comunicações externas dirigidas a cidadãos.",
        "A Redação Oficial caracteriza-se pela subjetividade e pelo uso de linguagem coloquial."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: para falar diretamente usa-se 'Vossa Excelência' e a concordância é sempre na 3ª pessoa.",
        "Errada: os fechos foram invertidos! 'Respeitosamente' = para autoridades superiores; 'Atenciosamente' = para mesma hierarquia ou inferior.",
        "Correta: 'Vossa Excelência apresentou seu parecer' (3ª pessoa do singular).",
        "Errada: a 3ª edição do Manual unificou aviso, ofício e memorando no Padrão Ofício.",
        "Errada: caracteriza-se pela impessoalidade e uso da norma padrão."
      ]
    },
    {
      id: "q-pt-ana-02",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O servidor faltou com a verdade durante a sindicância', observa-se o emprego da figura de linguagem denominada:",
      options: [
        "Hipérbole.",
        "Eufemismo.",
        "Metonímia.",
        "Antítese.",
        "Pleonasmo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: hipérbole é exagero intencional.",
        "Correta: eufemismo suaviza uma expressão desagradável ou dura ('faltar com a verdade' em vez de 'mentir').",
        "Errada: metonímia é substituição por relação de contiguidade.",
        "Errada: antítese é aproximação de termos opostos.",
        "Errada: pleonasmo é redundância."
      ]
    },
    {
      id: "q-pt-ana-03",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Analise o período: 'A instalação do servidor foi concluída rapidamente.'\nO termo destacado ('do servidor') exerce a função sintática de:",
      options: [
        "Adjunto adnominal.",
        "Complemento nominal.",
        "Objeto indireto.",
        "Agente da passiva.",
        "Predicativo do sujeito."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: como 'instalação' é substantivo abstrato derivado de verbo transitivo ('instalar o servidor') e 'o servidor' SOFRE a ação de ser instalado (valor passivo), trata-se de complemento nominal.",
        "Correta: termo preposicionado ligado a substantivo abstrato com sentido paciente/passivo = Complemento Nominal.",
        "Errada: objeto indireto completa verbo, não substantivo.",
        "Errada: agente da passiva completa verbo na voz passiva analítica.",
        "Errada: predicativo atribui característica por meio de verbo de ligação."
      ]
    },
    {
      id: "q-pt-ana-04",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'O sistema apresentou duas falhas críticas: ESTA bloqueou o banco de dados; AQUELA impediu o envio de e-mails.'\nNo mecanismo de coesão referencial, os pronomes demonstrativos 'ESTA' e 'AQUELA' referem-se, respectivamente, a:",
      options: [
        "Primeira falha citada e segunda falha citada.",
        "Segunda falha citada (mais próxima) e primeira falha citada (mais distante).",
        "Ambas se referem ao banco de dados.",
        "Ambas funcionam como catáfora pura.",
        "Nenhuma das falhas mencionadas."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: a ordem é inversa.",
        "Correta: na retomada de dois elementos já citados, 'este(a)' retoma o último/mais próximo (segunda falha) e 'aquele(a)' retoma o primeiro/mais distante (primeira falha).",
        "Errada: retomam as duas falhas.",
        "Errada: retomam termos já mencionados (anáfora).",
        "Errada: retomam explicitamente as duas falhas."
      ]
    },
    {
      id: "q-pt-ana-05",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O relatório técnico foi elaborado pelos analistas de suporte', o termo destacado ('pelos analistas de suporte') classifica-se sintaticamente como:",
      options: [
        "Sujeito simples.",
        "Objeto indireto.",
        "Agente da passiva.",
        "Complemento nominal.",
        "Aposto."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: o sujeito paciente é 'O relatório técnico'.",
        "Errada: não é complemento de VTI.",
        "Correta: na voz passiva analítica ('foi elaborado'), o termo preposicionado que pratica a ação verbal é o Agente da Passiva.",
        "Errada: está ligado a uma locução verbal, não a um nome.",
        "Errada: não explica um substantivo."
      ]
    },
    {
      id: "q-pt-ana-06",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que apresenta um exemplo de METONÍMIA.",
      options: [
        "Aquele servidor é uma máquina de trabalhar.",
        "O computador dormia silencioso sobre a mesa.",
        "Li todo o Machado de Assis durante as férias.",
        "Chorei rios de lágrimas com o resultado.",
        "O silêncio ensurdecedor tomou conta do plenário."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: metáfora.",
        "Errada: prosopopeia/personificação.",
        "Correta: metonímia (substituição da obra pelo nome do autor).",
        "Errada: hipérbole.",
        "Errada: paradoxo/oximoro."
      ]
    },
    {
      id: "q-pt-ana-07",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No período composto 'Convém QUE todos verifiquem o edital retificado', a oração subordinada destacada classifica-se como:",
      options: [
        "Subordinada substantiva objetiva direta.",
        "Subordinada substantiva subjetiva.",
        "Subordinada adjetiva restritiva.",
        "Subordinada adverbial causal.",
        "Coordenada sindética explicativa."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o verbo 'convir' é intransitivo/unipessoal nesse contexto ('Isso convém').",
        "Correta: a oração 'que todos verifiquem o edital retificado' exerce o papel de sujeito do verbo 'Convém' (Oração Subordinada Substantiva Subjetiva).",
        "Errada: não modifica substantivo.",
        "Errada: não expressa causa.",
        "Errada: há relação de subordinação."
      ]
    },
    {
      id: "q-pt-ana-08",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em Redação Oficial, o atributo que exige que as comunicações administrativas sejam elaboradas em nome do Serviço Público (e não do interesse individual do servidor que redige) denomina-se:",
      options: [
        "Prolixidade.",
        "Impessoalidade.",
        "Subjetividade.",
        "Coloquialidade.",
        "Ambiguidade."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: prolixidade é defeito oposto à concisão.",
        "Correta: impessoalidade decorre do princípio constitucional e exige ausência de impressões pessoais ou autopromoção.",
        "Errada: redação oficial deve ser objetiva.",
        "Errada: exige norma padrão.",
        "Errada: ambiguidade fere a clareza e a precisão."
      ]
    },
    {
      id: "q-pt-ana-09",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'O plano consiste nISTO: revisar todo o edital antes da prova.'\nO elemento coesivo destacado ('ISTO') estabelece uma referência:",
      options: [
        "Anafórica, pois retoma um termo anterior.",
        "Catafórica, pois antecipa uma informação que será apresentada logo em seguida.",
        "Dêitica espacial apenas.",
        "Adversativa.",
        "Concessiva."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: anáfora olha para trás no texto.",
        "Correta: catáfora aponta para frente ('revisar todo o edital antes da prova'), utilizando 'isto'.",
        "Errada: é referência textual interna.",
        "Errada: não é conjunção.",
        "Errada: não é conjunção."
      ]
    },
    {
      id: "q-pt-ana-10",
      subjectId: "portugues",
      topicId: "pt-analista-avancado",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'Os analistas ficaram satisfeitos com o desempenho do servidor', o termo destacado ('satisfeitos') é:",
      options: [
        "Objeto direto.",
        "Adjunto adverbial de modo.",
        "Predicativo do sujeito.",
        "Complemento nominal.",
        "Aposto."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'ficar' aqui é verbo de ligação, não transitivo direto.",
        "Errada: 'satisfeitos' é adjetivo que flexiona em gênero e número com o sujeito.",
        "Correta: atribui um estado/característica ao sujeito ('Os analistas') por meio do verbo de ligação 'ficaram'.",
        "Errada: 'com o desempenho' é que funciona como complemento nominal de 'satisfeitos'.",
        "Errada: não explica substantivo."
      ]
    }
  ]
});