window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 1: INTERPRETAÇÃO DE TEXTOS LITERÁRIOS E NÃO LITERÁRIOS
    // =========================================================================
    {
      id: "pt-interpretacao",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Interpretação e Compreensão de Textos Literários e Não Literários",
      summary: [
        "Compreensão (o que está explícito): exige localizar informações literalmente declaradas no texto ('Segundo o texto...', 'O autor afirma que...'). Não extrapole.",
        "Interpretação (o que está implícito/inferência): exige deduzir conclusões logicamente sustentadas pelas pistas textuais ('Infere-se do texto...', 'Depreende-se que...').",
        "Tipos textuais: Narrativo (enredo, personagens, tempo, espaço, verbos no pretérito); Descritivo (retrato de seres/objetos, adjetivos, verbos de estado); Dissertativo-Expositivo (apresenta conceitos/fatos sem defender tese); Dissertativo-Argumentativo (defende tese com argumentos); Injuntivo (instruções, ordens, manuais, editais — verbos no imperativo).",
        "Texto Literário vs. Não Literário: Literário prioriza a função poética/estética, subjetividade e conotação (contos, crônicas, poemas). Não Literário prioriza a função referencial, objetividade e denotação (notícias, relatórios técnicos, leis, artigos).",
        "Os 3 erros clássicos de alternativas erradas na Avança SP: Extrapolação (vai além do que o texto diz), Redução (toma a parte pelo todo) e Contradição (afirma o oposto do texto)."
      ],
      example: {
        statement: "Texto-base: 'Embora a digitalização dos processos legislativos tenha reduzido em 60% o consumo de papel na Câmara, o atendimento presencial continua indispensável para cidadãos sem acesso à internet.'\nPergunta: O texto permite afirmar que o atendimento presencial será extinto em breve?",
        solution: "NÃO. Isso seria uma EXTRAPOLAÇÃO/CONTRADIÇÃO. O texto afirma literalmente que o atendimento presencial 'continua indispensável' para uma parcela da população."
      },
      flashcards: [
        {
          q: "Qual a diferença entre Compreensão e Interpretação textual em provas de concurso?",
          a: "Compreensão busca o que está escrito na superfície do texto (explícito). Interpretação busca o que se conclui logicamente a partir do texto (implícito/inferência)."
        },
        {
          q: "Qual tipo textual predomina em manuais de usuário, receitas e editais de concurso?",
          a: "Tipo Injuntivo (ou instrucional), caracterizado por orientar/instruir o leitor sobre como agir."
        },
        {
          q: "O que caracteriza o erro de 'extrapolação' em questões de interpretação?",
          a: "É quando a alternativa traz uma ideia que até pode ser verdade no mundo real, mas não tem apoio nem base no texto apresentado."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 2: SINÔNIMOS, ANTÔNIMOS, SENTIDO PRÓPRIO E FIGURADO
    // =========================================================================
    {
      id: "pt-semantica",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Sinônimos, Antônimos, Sentido Próprio (Denotação) e Figurado (Conotação)",
      summary: [
        "Sentido Próprio (Denotação): significado literal, objetivo, exato do dicionário ('D' de Dicionário). Ex: 'O cabo de rede rompeu.'",
        "Sentido Figurado (Conotação): significado simbólico, subjetivo, metafórico criado pelo contexto ('C' de Criativo/Contexto). Ex: 'O servidor estava com os nervos à flor da pele.'",
        "Sinonímia e Antonímia: Sinônimos possuem sentido semelhante no contexto (ex: ratificar = confirmar; retificar = corrigir). Antônimos possuem sentido oposto (ex: efêmero ≠ duradouro; procrastinar ≠ antecipar).",
        "Homônimos e Parônimos mais cobrados: Ratificar (confirmar) vs. Retificar (corrigir); Eminente (ilustre/elevado) vs. Iminente (prestes a acontecer); Deferir (conceder) vs. Diferir (adiar/ser diferente); Tráfego (trânsito/fluxo de dados) vs. Tráfico (comércio ilegal); Mandado (ordem judicial) vs. Mandato (período de cargo político)."
      ],
      example: {
        statement: "Identifique o sentido (denotativo ou conotativo) e o parônimo correto: 'O juiz expediu o _____ de segurança para _____ o pedido do candidato.'",
        solution: "1) Sentido denotativo (linguagem jurídica literal).\n2) 'mandado' (ordem judicial) e 'deferir' (conceder/aprovar)."
      },
      flashcards: [
        {
          q: "Qual a diferença entre RATIFICAR e RETIFICAR?",
          a: "Ratificar = confirmar, validar (rAtificar = cOnfirmar). Retificar = corrigir, endireitar (rEtificar = corrEgir)."
        },
        {
          q: "Qual a diferença entre MANDADO e MANDATO?",
          a: "Mandado = ordem escrita expedida por autoridade judicial/administrativa. Mandato = procuração ou período de exercício de cargo eletivo (ex: mandato de vereador)."
        },
        {
          q: "Qual a diferença entre EMINENTE e IMINENTE?",
          a: "Eminente = notável, ilustre, elevado. Iminente = que está prestes a ocorrer a qualquer momento."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 3: ORTOGRAFIA OFICIAL E ACENTUAÇÃO GRÁFICA
    // =========================================================================
    {
      id: "pt-ortografia",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Ortografia Oficial, Uso dos Porquês e Acentuação Gráfica",
      summary: [
        "Proparoxítonas: TODAS são acentuadas (lâmpada, código, público, técnico, lógico).",
        "Paroxítonas: acentuam-se as terminadas em R, L, N, X, PS, Ã(S), ÃO(S), I(S), US, UM/UNS, ON(S) e ditongo crescente (caráter, fácil, vírus, álbum, série, história). Não se acentuam paroxítonas terminadas em A, E, O, EM(ENS).",
        "Oxítonas: acentuam-se as terminadas em A(S), E(S), O(S), EM, ENS (sofá, café, cipó, também, parabéns). Monossílabos tônicos seguem regra similar: A(S), E(S), O(S) (pá, pé, pó).",
        "Regras do Novo Acordo Ortográfico: 1) Caiu o acento dos ditongos abertos ÉI e ÓI nas paroxítonas (ideia, assembleia, heroico, jiboia), mas continua nas oxítonas/monossílabos (papéis, herói, céu). 2) Caiu o acento do I e U tônicos após ditongo em paroxítonas (feiura, baiuca). 3) Caiu o trema (linguiça, frequente). 4) Verbos TER e VIR: singular sem acento (ele tem/vem), plural com circunflexo (eles têm/vêm).",
        "Uso dos Porquês: 'Por que' (separado sem acento = início/meio de pergunta ou 'pelo qual'); 'Por quê' (separado com acento = fim de frase antes de pontuação); 'Porque' (junto sem acento = explicação/causa, equivale a 'pois'); 'Porquê' (junto com acento = substantivo, vem precedido de artigo/determinante: 'o porquê')."
      ],
      example: {
        statement: "Justifique a acentuação das palavras: 'público', 'assembleia', 'herói' e 'mantêm'.",
        solution: "• público: proparoxítona (todas são acentuadas).\n• assembleia: paroxítona com ditongo aberto 'ei' (perdeu o acento no Novo Acordo).\n• herói: oxítona terminada em ditongo aberto 'ói' (mantém o acento).\n• mantêm: oxítona terminada em 'em' na 3ª pessoa do plural (derivada de 'ter', leva acento circunflexo no plural)."
      },
      flashcards: [
        {
          q: "Por que 'ideia' e 'heroico' não têm acento, mas 'papéis' e 'herói' têm?",
          a: "Porque o Novo Acordo eliminou o acento dos ditongos abertos ÉI e ÓI apenas nas palavras PAROXÍTONAS, mantendo-o nas OXÍTONAS e monossílabos."
        },
        {
          q: "Quando se usa 'por quê' (separado e com acento)?",
          a: "Quando estiver no final da frase ou imediatamente antes de um sinal de pontuação (ponto final, interrogação, exclamação, vírgula)."
        },
        {
          q: "Como diferenciar 'mal' e 'mau'?",
          a: "'Mal' (com L) é advérbio/substantivo/conjunção e opõe-se a 'BEM'. 'Mau' (com U) é adjetivo e opõe-se a 'BOM'."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 4: PONTUAÇÃO
    // =========================================================================
    {
      id: "pt-pontuacao",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Pontuação (Emprego da Vírgula, Ponto e Vírgula e Dois-Pontos)",
      summary: [
        "Regra de Ouro (PROIBIÇÃO): NUNCA separe com apenas uma vírgula os termos na ordem direta: Sujeito + Verbo + Complemento (Objeto Direto/Indireto).",
        "Vírgula Obrigatória no período simples: 1) Isolar aposto explicativo; 2) Isolar vocativo; 3) Separar itens de uma enumeração; 4) Isolar adjunto adverbial deslocado de longa extensão (3 ou mais palavras; se curto, é facultativa); 5) Isolar expressões explicativas/retificativas (isto é, ou seja, aliás, por exemplo).",
        "Vírgula no período composto: 1) Obrigatória antes de orações coordenadas adversativas, conclusivas e explicativas (mas, porém, contudo, logo, portanto, pois); 2) Obrigatória quando a oração subordinada adverbial vier ANTEPOSTA (deslocada antes da principal); 3) Obrigatória para isolar oração subordinada adjetiva EXPLICATIVA (sem vírgulas = restritiva, muda o sentido).",
        "Ponto e vírgula (;): separa itens de leis/incisos, separa orações coordenadas extensas ou que já contenham vírgulas internas, e marca conjunção adversativa deslocada ('O servidor estudou; não passou, porém.')."
      ],
      example: {
        statement: "Compare o sentido:\nFrase 1: 'Os servidores, que fizeram o curso, receberam certificado.'\nFrase 2: 'Os servidores que fizeram o curso receberam certificado.'",
        solution: "• Frase 1 (com vírgulas = adjetiva explicativa): TODOS os servidores fizeram o curso e todos receberam certificado.\n• Frase 2 (sem vírgulas = adjetiva restritiva): APENAS a parcela de servidores que fez o curso recebeu certificado."
      },
      flashcards: [
        {
          q: "Pode-se colocar vírgula entre o sujeito e o verbo da oração?",
          a: "NUNCA (exceto se houver um termo intercalado isolado por DUAS vírgulas entre eles)."
        },
        {
          q: "Quando a vírgula é obrigatória em orações subordinadas adverbiais?",
          a: "Quando a oração subordinada adverbial vier ANTES (anteposta) ou INTERCALADA na oração principal. Se vier depois (ordem direta), é facultativa."
        },
        {
          q: "Qual a diferença de sentido causada pelas vírgulas nas orações adjetivas?",
          a: "Com vírgulas = Explicativa (generaliza o antecedente). Sem vírgulas = Restritiva (delimita/restringe uma parte do antecedente)."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 5: CLASSES DE PALAVRAS E VALORES SEMÂNTICOS
    // =========================================================================
    {
      id: "pt-classes",
      subjectId: "portugues",
      cargo: "AMBOS",
      title: "Classes de Palavras e Valores Semânticos (Conjunções, Pronomes, Que e Se)",
      summary: [
        "Conjunções Coordenativas: Aditivas (e, nem, não só... mas também); Adversativas (mas, porém, contudo, todavia, entretanto, no entanto — oposição/contraste); Alternativas (ou, ora... ora); Conclusivas (logo, portanto, por conseguinte, pois depois do verbo); Explicativas (porque, pois antes do verbo, que).",
        "Conjunções Subordinativas Adverbiais: Causais (porque, já que, visto que, uma vez que); Concessivas (embora, conquanto, ainda que, mesmo que, posto que — oposição que não impede o fato); Condicionais (se, caso, desde que, contanto que); Conformativas (conforme, segundo, consoante); Finais (a fim de que, para que); Proporcionais (à proporção que, à medida que); Temporais (quando, enquanto, logo que).",
        "Pronomes Relativos: 'que' (coisas/pessoas), 'quem' (pessoas, sempre com preposição antes), 'cujo(a)' (indica POSSE entre dois substantivos, NUNCA aceita artigo depois: 'cujo o' é erro grave!), 'onde' (somente lugar físico fixo).",
        "Principais funções do 'QUE': Pronome relativo (substituível por 'o qual/a qual'); Conjunção integrante (inicia oração substantiva — substituível por 'ISSO').",
        "Principais funções do 'SE': Partícula apassivadora (VTD/VTDI + SE + sujeito paciente — o verbo concorda com o sujeito: 'Vendem-se casas'); Índice de indeterminação do sujeito (VTI/VI/VL + SE — verbo fica obrigatoriamente na 3ª pessoa do singular: 'Precisa-se de técnicos'); Conjunção condicional (= caso)."
      ],
      example: {
        statement: "Identifique o valor semântico da conjunção destacada: 'CONQUANTO o prazo fosse curto, a equipe entregou o sistema.'",
        solution: "'Conquanto' é conjunção subordinativa CONCESSIVA (equivale a 'embora', 'ainda que'). Indica ideia de concessão/contraste."
      },
      flashcards: [
        {
          q: "Qual é o valor semântico das conjunções CONQUANTO e POSTO QUE?",
          a: "CONCESSIVO (equivalem a 'embora', 'ainda que'). Atenção: 'posto que' em concurso tradicional é concessivo, não causal!"
        },
        {
          q: "Qual erro gramatical clássico envolve o pronome relativo CUJO?",
          a: "Usar artigo definido após 'cujo' ('cujo o', 'cuja a'). O correto é sempre 'cujo projeto', 'cuja diretora'."
        },
        {
          q: "Como diferenciar 'QUE' pronome relativo de 'QUE' conjunção integrante?",
          a: "Pronome relativo retoma um substantivo anterior e pode ser trocado por 'o qual/a qual'. Conjunção integrante inicia uma oração que pode ser inteiramente substituída por 'ISSO'."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-pt-interp-01",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      trap: "Marcar alternativa que traz uma verdade externa ao texto (Extrapolação).",
      example: "O texto fala sobre segurança de senhas na Câmara, e a alternativa afirma que 'o Brasil lidera ataques cibernéticos na América Latina'.",
      howToAvoid: "Volte ao texto e sublinhe onde aquela informação está. Se não estiver escrita nem puder ser deduzida diretamente, elimine."
    },
    {
      id: "trap-pt-sem-01",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      trap: "Trocar 'ratificar' (confirmar) por 'retificar' (corrigir) em questões de vocabulário.",
      example: "'O edital foi ratificado' significa que foi confirmado, NÃO corrigido.",
      howToAvoid: "Associe rEtificar a rEto / corrEto (corrigir) e rAtificar a vAlidar (confirmar)."
    },
    {
      id: "trap-pt-ort-01",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      trap: "Achar que 'assembleia', 'ideia' ou 'jiboia' ainda possuem acento agudo.",
      example: "Escrever 'assembléia legislativa' com acento.",
      howToAvoid: "Ditongos abertos 'ei' e 'oi' em palavras paroxítonas perderam o acento no Acordo Ortográfico."
    },
    {
      id: "trap-pt-pont-01",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      trap: "Colocar uma vírgula logo após um sujeito longo antes do verbo.",
      example: "Incorreto: 'Todos os candidatos aprovados no concurso da Câmara Municipal de Osasco, tomarão posse.'",
      howToAvoid: "Não importa o tamanho do sujeito: nunca o separe do verbo com uma vírgula."
    },
    {
      id: "trap-pt-clas-01",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      trap: "Confundir 'onDE' (lugar fixo) com 'aonDE' (ideia de movimento com verbo que exige preposição 'a').",
      example: "Incorreto: 'A sala aonde trabalho é fria.' (Quem trabalha, trabalha EM algum lugar = onde).",
      howToAvoid: "Use 'aonde' apenas com verbos de movimento que pedem preposição 'a' (ir a, chegar a). Para lugar estático, use 'onde'."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: INTERPRETAÇÃO ---
    {
      id: "q-pt-interp-01",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia o trecho:\n'A modernização dos sistemas públicos não elimina a necessidade de capacitação contínua dos servidores; ao contrário, exige atualização constante para que a tecnologia não se torne subutilizada.'\n\nDe acordo com o texto, é CORRETO afirmar que:",
      options: [
        "A tecnologia substitui integralmente o treinamento dos servidores públicos.",
        "A modernização tecnológica dispensa investimentos em qualificação profissional.",
        "Sem capacitação contínua, os recursos tecnológicos correm o risco de ser subutilizados.",
        "Os servidores públicos resistem à implantação de novos sistemas.",
        "A atualização constante só é necessária antes da compra dos equipamentos."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: contradiz o texto, que diz que a modernização 'não elimina' a capacitação.",
        "Errada: contradiz o trecho 'exige atualização constante'.",
        "Correta: reproduz fielmente a relação de finalidade apresentada no período final.",
        "Errada: extrapolação; o texto não menciona resistência dos servidores.",
        "Errada: extrapolação; o texto fala em atualização constante."
      ]
    },
    {
      id: "q-pt-interp-02",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um edital de concurso público, ao estabelecer regras, prazos e procedimentos que o candidato deve cumprir obrigatoriamente, apresenta predominância da tipologia textual:",
      options: [
        "Narrativa.",
        "Descritiva.",
        "Injuntiva.",
        "Poética.",
        "Dialogal."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: narração relata fatos em sequência temporal com personagens.",
        "Errada: descrição retrata características de objetos, lugares ou pessoas.",
        "Correta: textos normativos, manuais e editais são tipicamente injuntivos (instrucionais/prescritivos).",
        "Errada: função poética é própria da literatura.",
        "Errada: texto dialogal estrutura-se em turnos de fala entre interlocutores."
      ]
    },
    {
      id: "q-pt-interp-03",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'O vento varria as folhas secas da praça como quem limpa memórias antigas de um livro esquecido.'\nEsse fragmento classifica-se como texto literário principalmente porque:",
      options: [
        "Informa objetivamente a previsão meteorológica do município.",
        "Emprega linguagem conotativa, subjetiva e com função estética.",
        "Apresenta dados estatísticos verificáveis sobre arborização urbana.",
        "Utiliza linguagem técnica e denotativa típica de relatórios.",
        "Tem como finalidade exclusiva instruir o leitor sobre limpeza pública."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não há informação meteorológica objetiva.",
        "Correta: a personificação do vento e a comparação poética ('limpa memórias antigas') caracterizam o texto literário.",
        "Errada: não há dados estatísticos.",
        "Errada: a linguagem é conotativa, não técnica/denotativa.",
        "Errada: não é um texto instrucional."
      ]
    },
    {
      id: "q-pt-interp-04",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Leia: 'Pesquisa recente apontou que 78% dos usuários preferem resolver pendências administrativas por aplicativos móveis, embora 22% ainda recorram ao atendimento telefônico.'\nAssinale a alternativa que apresenta uma INFERÊNCIA válida a partir do texto.",
      options: [
        "Nenhum usuário utiliza mais o atendimento presencial.",
        "Mais de três quartos dos usuários pesquisados preferem canais digitais móveis.",
        "O atendimento telefônico será desativado no próximo ano.",
        "Os aplicativos móveis não apresentam falhas técnicas.",
        "Todos os idosos compõem os 22% que usam telefone."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: extrapolação; o texto não menciona atendimento presencial.",
        "Correta: três quartos equivalem a 75%; como o texto cita 78%, conclui-se logicamente que é mais de três quartos.",
        "Errada: extrapolação sem base no texto.",
        "Errada: extrapolação.",
        "Errada: extrapolação; o texto não segmenta por faixa etária."
      ]
    },
    {
      id: "q-pt-interp-05",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No texto dissertativo-argumentativo, o elemento central que representa o ponto de vista defendido pelo autor ao longo do texto denomina-se:",
      options: [
        "Clímax.",
        "Tese.",
        "Rubrica.",
        "Desfecho narrativo.",
        "Vocativo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: clímax é o ponto de maior tensão de uma narrativa.",
        "Correta: tese é a ideia central ou posicionamento defendido por meio de argumentos.",
        "Errada: rubrica é indicação cênica em textos teatrais.",
        "Errada: desfecho pertence à tipologia narrativa.",
        "Errada: vocativo é termo sintático de chamamento."
      ]
    },
    {
      id: "q-pt-interp-06",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'A transparência ativa consiste na divulgação de dados públicos por iniciativa do próprio órgão, independentemente de solicitação do cidadão.'\nSegundo o enunciado, a transparência ativa:",
      options: [
        "Depende de requerimento formal protocolado pelo interessado.",
        "Ocorre de forma espontânea pelo órgão público, sem necessidade de pedido prévio.",
        "Aplica-se apenas a processos sigilosos.",
        "É proibida pela legislação administrativa.",
        "Substitui a transparência passiva em todas as esferas."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: isso define a transparência passiva.",
        "Correta: paráfrase direta de 'por iniciativa do próprio órgão, independentemente de solicitação'.",
        "Errada: contradiz o conceito de transparência.",
        "Errada: contradição.",
        "Errada: extrapolação."
      ]
    },
    {
      id: "q-pt-interp-07",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que identifica corretamente um gênero textual essencialmente NÃO LITERÁRIO.",
      options: [
        "Soneto.",
        "Conto fantástico.",
        "Ata de reunião administrativa.",
        "Fábula.",
        "Romance."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: soneto é composição poética literária.",
        "Errada: conto é gênero narrativo literário.",
        "Correta: ata é documento técnico/administrativo objetivo e utilitário (não literário).",
        "Errada: fábula é narrativa literária alegórica.",
        "Errada: romance é narrativa longa literária."
      ]
    },
    {
      id: "q-pt-interp-08",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'Choveu durante toda a madrugada; por conseguinte, várias vias do centro ficaram alagadas.'\nA relação lógica estabelecida entre as duas orações é de:",
      options: [
        "Finalidade e meio.",
        "Causa e consequência.",
        "Condição e hipótese.",
        "Comparação e igualdade.",
        "Alternância e exclusão."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não expressa objetivo/finalidade.",
        "Correta: a chuva foi a causa; o alagamento ('por conseguinte') foi a consequência.",
        "Errada: ambas são fatos ocorridos, não hipóteses.",
        "Errada: não há comparação.",
        "Errada: não há alternância."
      ]
    },
    {
      id: "q-pt-interp-09",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Quando um enunciado de prova pede ao candidato que identifique o que 'se depreende do texto', o examinador solicita:",
      options: [
        "Uma cópia literal da primeira frase do parágrafo.",
        "Uma conclusão lógica implícita sustentada pelas informações do texto.",
        "A opinião pessoal do candidato sobre o tema.",
        "A correção gramatical de um erro inexistente.",
        "A contagem de substantivos do texto."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: isso seria transcrição literal.",
        "Correta: 'depreender' e 'inferir' referem-se à interpretação lógica do que está subentendido no texto.",
        "Errada: opinião pessoal nunca é gabarito em interpretação.",
        "Errada: não é questão de gramática.",
        "Errada: não é análise morfológica."
      ]
    },
    {
      id: "q-pt-interp-10",
      subjectId: "portugues",
      topicId: "pt-interpretacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Leia: 'Era uma casa antiga, de paredes descascadas, janelas estreitas de madeira escura e um jardim silencioso onde o tempo parecia dormir.'\nNesse trecho, predomina a sequência textual:",
      options: [
        "Injuntiva.",
        "Descritiva.",
        "Argumentativa.",
        "Expositiva científica.",
        "Dialogal."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não há instruções ou comandos.",
        "Correta: caracteriza detalhadamente um espaço físico com adjetivos e verbos de estado ('Era').",
        "Errada: não defende uma tese.",
        "Errada: não explica conceitos científicos.",
        "Errada: não há diálogo."
      ]
    },

    // --- 10 QUESTÕES: SINÔNIMOS, ANTÔNIMOS, DENOTAÇÃO E CONOTAÇÃO ---
    {
      id: "q-pt-sem-01",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que o termo destacado foi empregado em sentido CONOTATIVO (figurado).",
      options: [
        "O técnico substituiu a placa-mãe queimada do servidor.",
        "A reunião foi encerrada exatamente às dezessete horas.",
        "Após a falha no sistema, o setor virou um verdadeiro campo de batalha.",
        "O protocolo foi registrado no sistema eletrônico da Câmara.",
        "O cabo de fibra óptica conecta os dois prédios."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: sentido literal/denotativo.",
        "Errada: sentido literal/denotativo.",
        "Correta: 'campo de batalha' está em sentido figurado (conotativo) para expressar confusão/agitação.",
        "Errada: sentido literal/denotativo.",
        "Errada: sentido literal/denotativo."
      ]
    },
    {
      id: "q-pt-sem-02",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Na frase 'A comissão decidiu RATIFICAR o resultado preliminar do certame', o verbo destacado pode ser substituído, sem alteração de sentido, por:",
      options: [
        "Corrigir.",
        "Anular.",
        "Confirmar.",
        "Adiar.",
        "Ocultar."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'corrigir' é sinônimo de RETIFICAR.",
        "Errada: 'anular' tem sentido oposto.",
        "Correta: RATIFICAR significa confirmar, validar, aprovar.",
        "Errada: 'adiar' é sinônimo de diferir/procrastinar.",
        "Errada: sem relação semântica."
      ]
    },
    {
      id: "q-pt-sem-03",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que apresenta um ANTÔNIMO adequado para a palavra EFÊMERO.",
      options: [
        "Passageiro.",
        "Transitório.",
        "Duradouro.",
        "Breve.",
        "Fugaz."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: 'passageiro' é sinônimo de efêmero.",
        "Errada: 'transitório' é sinônimo de efêmero.",
        "Correta: efêmero significa de curta duração; seu antônimo é duradouro/permanente.",
        "Errada: 'breve' é sinônimo de efêmero.",
        "Errada: 'fugaz' é sinônimo de efêmero."
      ]
    },
    {
      id: "q-pt-sem-04",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Complete as lacunas com os parônimos adequados:\n'Diante do risco _____ de queda de energia, o diretor decidiu _____ a solicitação de compra dos nobreaks.'",
      options: [
        "eminente – diferir",
        "iminente – deferir",
        "eminente – deferir",
        "iminente – diferir",
        "iminente – deflagrar"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'eminente' significa ilustre; 'diferir' significa adiar.",
        "Correta: 'iminente' (prestes a acontecer) e 'deferir' (conceder/aprovar).",
        "Errada: 'eminente' não se aplica a risco imediato.",
        "Errada: 'diferir' significaria adiar a solicitação.",
        "Errada: 'deflagrar' significa provocar/iniciar conflito ou ação."
      ]
    },
    {
      id: "q-pt-sem-05",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em qual alternativa a palavra destacada está empregada em sentido DENOTATIVO?",
      options: [
        "Ele tem um coração de pedra.",
        "A notícia caiu como uma bomba na diretoria.",
        "O médico examinou o coração do paciente com o estetoscópio.",
        "Aquele servidor é o braço direito do secretário.",
        "O projeto naufragou antes mesmo da votação."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: conotativo (insensibilidade).",
        "Errada: conotativo (grande impacto).",
        "Correta: 'coração' refere-se literalmente ao órgão humano (sentido denotativo).",
        "Errada: conotativo (auxiliar de confiança).",
        "Errada: conotativo (fracassou)."
      ]
    },
    {
      id: "q-pt-sem-06",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "O vocábulo PROCRASTINAR tem como antônimo:",
      options: [
        "Adiar.",
        "Postergar.",
        "Antecipar.",
        "Protelar.",
        "Delongar."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: sinônimo.",
        "Errada: sinônimo.",
        "Correta: procrastinar significa adiar/deixar para depois; o oposto é antecipar/adiantar.",
        "Errada: sinônimo.",
        "Errada: sinônimo."
      ]
    },
    {
      id: "q-pt-sem-07",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que os vocábulos destacados estão empregados CORRETAMENTE.",
      options: [
        "O tráfego de drogas foi combatido pela polícia.",
        "O tráfico de veículos na avenida estava intenso.",
        "O vereador cumpriu seu mandado de quatro anos.",
        "O oficial de justiça cumpriu o mandado de prisão.",
        "O servidor agiu com discrição ao descrever o erro, mostrando total descrição."
      ],
      answerIndex: 3,
      explanations: [
        "Errada: o correto é 'tráfico de drogas'.",
        "Errada: o correto é 'tráfego de veículos'.",
        "Errada: período eletivo é 'mandato'.",
        "Correta: ordem judicial é 'mandado'.",
        "Errada: inverteu 'descrição' (ato de descrever) com 'discrição' (reserva/prudência)."
      ]
    },
    {
      id: "q-pt-sem-08",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O parecer técnico foi INÓCUO para resolver o problema', a palavra destacada significa:",
      options: [
        "Eficaz.",
        "Ineficaz / sem efeito.",
        "Prejudicial.",
        "Sigiloso.",
        "Urgente."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: é o antônimo.",
        "Correta: inócuo significa que não produz efeito, ineficaz, inofensivo.",
        "Errada: nocivo significa prejudicial; inócuo é o oposto de nocivo.",
        "Errada: sem relação.",
        "Errada: sem relação."
      ]
    },
    {
      id: "q-pt-sem-09",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que há relação de POLISSEMIA com a palavra 'ponto' em sentido figurado.",
      options: [
        "O ônibus parou no ponto da avenida.",
        "O médico deu três pontos no ferimento.",
        "A discussão chegou a um ponto crítico.",
        "O texto termina com um ponto final.",
        "O servidor registrou o ponto às 8h."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: sentido próprio de parada de transporte.",
        "Errada: sentido próprio de sutura.",
        "Correta: 'ponto crítico' representa grau/estágio abstrato da situação (sentido figurado).",
        "Errada: sinal de pontuação.",
        "Errada: registro de frequência."
      ]
    },
    {
      id: "q-pt-sem-10",
      subjectId: "portugues",
      topicId: "pt-semantica",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "As palavras 'acento' (sinal gráfico) e 'assento' (lugar para sentar) são classificadas na semântica como:",
      options: [
        "Sinônimas.",
        "Antônimas.",
        "Homônimas homófonas.",
        "Parônimas.",
        "Polissêmicas."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: têm significados distintos.",
        "Errada: não são opostas.",
        "Correta: possuem a mesma pronúncia (homófonas), mas grafia e significado diferentes (heterógrafas).",
        "Errada: parônimas têm pronúncia e escrita parecidas, mas não idênticas (ex: comprimento/cumprimento).",
        "Errada: polissemia é uma única palavra com vários sentidos."
      ]
    },

    // --- 10 QUESTÕES: ORTOGRAFIA E ACENTUAÇÃO ---
    {
      id: "q-pt-ort-01",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que TODAS as palavras estão acentuadas corretamente conforme o Acordo Ortográfico vigente.",
      options: [
        "idéia – público – vírus",
        "assembleia – herói – código",
        "feiúra – fácil – lápis",
        "jibóia – técnico – café",
        "vôo – parabéns – órgão"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'ideia' não tem mais acento.",
        "Correta: 'assembleia' (sem acento), 'herói' (oxítona em ditongo aberto) e 'código' (proparoxítona).",
        "Errada: 'feiura' perdeu o acento.",
        "Errada: 'jiboia' perdeu o acento.",
        "Errada: 'voo' perdeu o acento circunflexo."
      ]
    },
    {
      id: "q-pt-ort-02",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que o emprego do 'por que / porque / por quê / porquê' está INCORRETO.",
      options: [
        "Não sabemos o porquê de tanta demora na liberação do sistema.",
        "Você não atualizou o antivírus por quê?",
        "O servidor faltou porque estava com febre.",
        "Por que o servidor de arquivos reiniciou durante a madrugada?",
        "Ninguém explicou porque o sistema ficou indisponível."
      ],
      answerIndex: 4,
      explanations: [
        "Correta na frase: precedido de artigo ('o'), funciona como substantivo ('porquê').",
        "Correta na frase: final de frase interrogativa ('por quê').",
        "Correta na frase: conjunção explicativa/causal ('porque').",
        "Correta na frase: início de pergunta ('Por que').",
        "Incorreta (gabarito): equivale a 'por qual motivo' (pergunta indireta), devendo ser escrito separado: 'por que'."
      ]
    },
    {
      id: "q-pt-ort-03",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "As palavras 'câmara', 'técnico' e 'lógico' recebem acento gráfico pelo mesmo motivo, pois são:",
      options: [
        "Oxítonas terminadas em vogal.",
        "Paroxítonas terminadas em ditongo.",
        "Proparoxítonas.",
        "Monossílabos tônicos.",
        "Hiatos tônicos."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: a sílaba tônica é a antepenúltima.",
        "Errada: a sílaba tônica é a antepenúltima.",
        "Correta: todas são proparoxítonas e todas as proparoxítonas da língua portuguesa são acentuadas.",
        "Errada: são palavras trissílabas.",
        "Errada: não há hiato tônico."
      ]
    },
    {
      id: "q-pt-ort-04",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que todas as palavras estão grafadas CORRETAMENTE.",
      options: [
        "Excessão – analisar – paralizar",
        "Exceção – analisar – paralisar",
        "Exceção – analizar – paralisar",
        "Excessão – analizar – paralizar",
        "Escessão – analisar – paralisar"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'exceção' (com ç) e 'paralisar' (com s, derivado de paralisia).",
        "Correta: exceção, analisar (de análise) e paralisar (de paralisia).",
        "Errada: 'analisar' escreve-se com S.",
        "Errada: três erros de grafia.",
        "Errada: 'exceção' inicia com EX."
      ]
    },
    {
      id: "q-pt-ort-05",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa que preenche corretamente as lacunas:\n'O técnico agiu _____ ao deixar o cabo solto, mas _____ chegou o supervisor, o problema foi resolvido.'",
      options: [
        "mau – mal",
        "mal – mau",
        "mal – mal",
        "mau – mau",
        "mal – mais"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: na primeira lacuna opõe-se a 'bem' (advérbio de modo = mal).",
        "Errada: na segunda lacuna equivale a 'assim que' (conjunção temporal = mal).",
        "Correta: 1ª lacuna = 'mal' (oposto de bem); 2ª lacuna = 'mal' (conjunção temporal = logo que).",
        "Errada: ambas exigem 'mal'.",
        "Errada: 'mais' indica intensidade/soma."
      ]
    },
    {
      id: "q-pt-ort-06",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual par de palavras abaixo recebe acento gráfico pela regra das PAROXÍTONAS?",
      options: [
        "Café – cipó",
        "Caráter – vírus",
        "Parabéns – também",
        "Saúde – saída",
        "Médico – lâmpada"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: são oxítonas.",
        "Correta: 'caráter' (paroxítona terminada em R) e 'vírus' (paroxítona terminada em US).",
        "Errada: são oxítonas terminadas em ENS/EM.",
        "Errada: são acentuadas pela regra do hiato (I e U tônicos sozinhos na sílaba).",
        "Errada: são proparoxítonas."
      ]
    },
    {
      id: "q-pt-ort-07",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a forma verbal está acentuada CORRETAMENTE segundo a concordância com o sujeito.",
      options: [
        "Os analistas mantem o servidor atualizado.",
        "O técnico mantém os backups em dia.",
        "Os novos sistemas contem recursos avançados.",
        "Eles tem acesso restrito ao banco de dados.",
        "Ela vêm à Câmara todas as manhãs."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: sujeito plural exige 'mantêm' (com circunflexo).",
        "Correta: sujeito singular ('O técnico') exige 'mantém' (com acento agudo, oxítona terminada em em).",
        "Errada: sujeito plural exige 'contêm' (com circunflexo).",
        "Errada: sujeito plural exige 'têm' (com circunflexo).",
        "Errada: sujeito singular ('Ela') exige 'vem' (sem acento)."
      ]
    },
    {
      id: "q-pt-ort-08",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a palavra que é acentuada pela regra do HIATO.",
      options: [
        "História",
        "Saída",
        "Álbum",
        "Público",
        "Armazém"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: paroxítona terminada em ditongo crescente.",
        "Correta: sa-í-da ('i' tônico formando hiato com a vogal anterior, sozinho na sílaba).",
        "Errada: paroxítona terminada em UM.",
        "Errada: proparoxítona.",
        "Errada: oxítona terminada em EM."
      ]
    },
    {
      id: "q-pt-ort-09",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Complete corretamente: 'O sistema entrou em pane _____ não houve manutenção preventiva, _____ todos já sabiam dos riscos.'",
      options: [
        "por que – por quê",
        "porque – pois",
        "por quê – porque",
        "porquê – por que",
        "porque – porquê"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: a primeira lacuna introduz explicação/causa ('porque').",
        "Correta: ambas as lacunas introduzem orações explicativas/causais ('porque' e 'pois').",
        "Errada: 'por quê' só se usa no fim da frase.",
        "Errada: 'porquê' é substantivo.",
        "Errada: na segunda lacuna não cabe substantivo."
      ]
    },
    {
      id: "q-pt-ort-10",
      subjectId: "portugues",
      topicId: "pt-ortografia",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que o emprego do hífen está CORRETO segundo o Acordo Ortográfico.",
      options: [
        "Auto-escola",
        "Micro-ondas",
        "Anti-social",
        "Infra-estrutura",
        "Super-homem e anti-inflamatório, mas não micro-ondas."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: vogais diferentes se juntam: 'autoescola'.",
        "Correta: prefixo terminado em vogal + palavra iniciada pela MESMA vogal ('micro' + 'ondas') exige hífen.",
        "Errada: vogal + S dobra o S sem hífen: 'antissocial'.",
        "Errada: vogais diferentes se juntam: 'infraestrutura'.",
        "Errada: 'micro-ondas' está correto com hífen."
      ]
    },

    // --- 10 QUESTÕES: PONTUAÇÃO ---
    {
      id: "q-pt-pont-01",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que a vírgula está empregada CORRETAMENTE.",
      options: [
        "Os analistas de sistemas da Câmara Municipal de Osasco, desenvolveram o novo portal.",
        "O diretor entregou, os certificados aos novos servidores.",
        "Durante a sessão extraordinária da última terça-feira, os vereadores aprovaram o projeto.",
        "Todos os equipamentos de informática, precisam de manutenção preventiva.",
        "O sistema exige, que o usuário altere a senha periodicamente."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: separa o sujeito do verbo com uma vírgula.",
        "Errada: separa o verbo ('entregou') do objeto direto ('os certificados').",
        "Correta: isola adjunto adverbial de tempo deslocado de longa extensão no início da frase.",
        "Errada: separa sujeito do verbo.",
        "Errada: separa o verbo ('exige') da oração subordinada substantiva objetiva direta."
      ]
    },
    {
      id: "q-pt-pont-02",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'Os candidatos, que entregaram a documentação no prazo, tiveram a inscrição homologada', a retirada das duas vírgulas provocaria:",
      options: [
        "Erro grave de concordância verbal.",
        "Alteração de sentido, passando de explicação geral para restrição de um grupo específico.",
        "Nenhuma alteração de sentido ou classificação sintática.",
        "Separação indevida entre sujeito e predicado.",
        "Transformação do sujeito em vocativo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: a concordância permanece correta.",
        "Correta: com vírgulas = oração adjetiva explicativa (todos entregaram); sem vírgulas = oração adjetiva restritiva (apenas os que entregaram).",
        "Errada: há mudança clara de sentido.",
        "Errada: não há vírgula separando sujeito e verbo.",
        "Errada: não há vocativo."
      ]
    },
    {
      id: "q-pt-pont-03",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a vírgula é usada para isolar um APOSTO explicativo.",
      options: [
        "Senhor Presidente, solicito a palavra pela ordem.",
        "Osasco, importante polo econômico da Grande São Paulo, realizará concurso público.",
        "Compramos teclados, mouses, monitores e cabos de rede.",
        "Embora estivesse chovendo, o técnico compareceu ao setor.",
        "O servidor estudou muito, portanto obteve excelente nota."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'Senhor Presidente' é vocativo (chamamento).",
        "Correta: 'importante polo econômico da Grande São Paulo' explica o substantivo 'Osasco' (aposto explicativo).",
        "Errada: enumeração de termos de mesma função sintática.",
        "Errada: oração subordinada adverbial concessiva anteposta.",
        "Errada: oração coordenada conclusiva."
      ]
    },
    {
      id: "q-pt-pont-04",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa pontuada de forma INCORRETA.",
      options: [
        "O backup foi concluído; o servidor, porém, ainda não foi reiniciado.",
        "Caso ocorra queda de energia, o nobreak assumirá a carga imediatamente.",
        "Precisamos de três itens: roteador, switch e patch panel.",
        "A equipe de suporte, composta por quatro analistas, atende das 8h às 17h.",
        "O programador compilou o código, e testou a aplicação, mas encontrou um erro, no banco."
      ],
      answerIndex: 4,
      explanations: [
        "Correta na frase: conjunção adversativa deslocada ('porém') corretamente isolada entre vírgulas.",
        "Correta na frase: oração adverbial condicional anteposta isolada por vírgula.",
        "Correta na frase: dois-pontos introduzindo enumeração.",
        "Correta na frase: oração reduzida explicativa intercalada isolada por duas vírgulas.",
        "Incorreta (gabarito): a vírgula entre 'um erro' e 'no banco' separa indevidamente o complemento verbal do adjunto."
      ]
    },
    {
      id: "q-pt-pont-05",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'Prezados servidores, o portal ficará em manutenção neste sábado', a vírgula justifica-se por isolar:",
      options: [
        "Aposto.",
        "Vocativo.",
        "Sujeito composto.",
        "Adjunto adverbial.",
        "Predicativo do sujeito."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: aposto explica um termo; não chama o interlocutor.",
        "Correta: 'Prezados servidores' é um chamamento/interpelação (vocativo), sempre isolado por vírgula.",
        "Errada: o sujeito é 'o portal'.",
        "Errada: o adjunto adverbial é 'neste sábado'.",
        "Errada: não há predicativo."
      ]
    },
    {
      id: "q-pt-pont-06",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a vírgula antes da conjunção 'e' é GRAMATICALMENTE ADEQUADA.",
      options: [
        "O analista abriu o chamado, e resolveu o defeito.",
        "O técnico configurou a rede, e a secretária testou o acesso.",
        "Compramos cabos, e conectores.",
        "O servidor chegou cedo, e ligou os computadores.",
        "Estudamos Português, e Matemática."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: mesmo sujeito ('O analista') sem ênfase polissindética.",
        "Correta: quando as orações ligadas por 'e' possuem SUJEITOS DIFERENTES ('O técnico' e 'a secretária'), recomenda-se/permite-se a vírgula.",
        "Errada: não se usa vírgula entre dois termos coordenados simples ligados por 'e'.",
        "Errada: mesmo sujeito ('O servidor').",
        "Errada: dois complementos simples ligados por 'e'."
      ]
    },
    {
      id: "q-pt-pont-07",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O relatório técnico, isto é, o documento final da auditoria, já foi protocolado', as vírgulas isolam:",
      options: [
        "Uma oração adverbial temporal.",
        "Uma expressão explicativa/retificativa e seu termo explicativo.",
        "Um vocativo deslocado.",
        "Um objeto direto pleonástico.",
        "Uma conjunção conclusiva."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não indica tempo.",
        "Correta: expressões explicativas como 'isto é', 'ou seja', 'a saber' devem ser isoladas por vírgulas.",
        "Errada: não é chamamento.",
        "Errada: não há repetição pronominal de objeto.",
        "Errada: 'isto é' é expressão explicativa, não conclusiva."
      ]
    },
    {
      id: "q-pt-pont-08",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual sinal de pontuação é mais indicado para separar itens enumerados em incisos de um regulamento ou decreto?",
      options: [
        "Ponto de exclamação.",
        "Ponto e vírgula.",
        "Reticências.",
        "Aspas.",
        "Parênteses."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não se usa em textos normativos.",
        "Correta: o ponto e vírgula (;) é o padrão normativo para separar itens de enumerações verticais, leis e incisos.",
        "Errada: indica interrupção/hesitação.",
        "Errada: indica citação ou destaque.",
        "Errada: indica intercalação acessória."
      ]
    },
    {
      id: "q-pt-pont-09",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'Na Câmara Municipal, realizam-se sessões ordinárias todas as terças-feiras', a vírgula foi empregada para:",
      options: [
        "Separar o sujeito do verbo.",
        "Isolar adjunto adverbial de lugar anteposto.",
        "Indicar a elipse de um verbo.",
        "Separar oração coordenada assindética.",
        "Isolar aposto especificativo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o sujeito é 'sessões ordinárias'.",
        "Correta: 'Na Câmara Municipal' é adjunto adverbial de lugar deslocado para o início da oração.",
        "Errada: não há verbo oculto.",
        "Errada: há apenas uma oração.",
        "Errada: aposto especificativo não leva vírgula."
      ]
    },
    {
      id: "q-pt-pont-10",
      subjectId: "portugues",
      topicId: "pt-pontuacao",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a vírgula indica a ELIPSE (omissão) de um verbo.",
      options: [
        "Brasília, capital do Brasil, fica no Distrito Federal.",
        "O analista cuida dos servidores; o programador, dos sistemas.",
        "Quando o sinal caiu, todos ligaram para o suporte.",
        "Sim, o backup já foi verificado.",
        "Atenção, candidatos!"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: isola aposto explicativo.",
        "Correta: a vírgula após 'o programador' substitui o verbo 'cuida' subentendido (zeugma/elipse verbal).",
        "Errada: isola oração subordinada adverbial temporal.",
        "Errada: isola palavra denotativa de afirmação.",
        "Errada: isola vocativo."
      ]
    },

    // --- 10 QUESTÕES: CLASSES DE PALAVRAS E VALORES SEMÂNTICOS ---
    {
      id: "q-pt-clas-01",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'CONQUANTO o orçamento fosse limitado, a diretoria modernizou todo o parque tecnológico', a conjunção destacada expressa ideia de:",
      options: [
        "Causa.",
        "Concessão.",
        "Condição.",
        "Conclusão.",
        "Proporção."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não indica o motivo pelo qual modernizou, mas um obstáculo superado.",
        "Correta: 'conquanto' é conjunção subordinativa concessiva (sinônimo de 'embora', 'ainda que').",
        "Errada: não expressa hipótese.",
        "Errada: não expressa fechamento lógico.",
        "Errada: não expressa simultaneidade gradual."
      ]
    },
    {
      id: "q-pt-clas-02",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Assinale a alternativa em que o pronome relativo está empregado CORRETAMENTE.",
      options: [
        "O analista cujo o relatório foi aprovado recebeu elogios.",
        "A sala aonde guardamos os servidores possui ar-condicionado.",
        "O projeto cujo autor é servidor efetivo será implantado.",
        "O cargo que aspiramos exige nível superior.",
        "As normas nas quais nos referimos constam no edital."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: nunca se usa artigo após 'cujo' ('cujo o' é incorreto).",
        "Errada: guardar exige preposição 'em' (guardar em algum lugar = 'onde', não 'aonde').",
        "Correta: 'cujo' estabelece posse entre 'projeto' e 'autor', sem artigo subsequente.",
        "Errada: aspirar no sentido de desejar/almejar exige preposição 'a' ('ao qual aspiramos' ou 'a que aspiramos').",
        "Errada: referir-se exige preposição 'a' ('às quais nos referimos')."
      ]
    },
    {
      id: "q-pt-clas-03",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'É fundamental QUE todos os usuários façam backup semanal', a palavra destacada classifica-se morfologicamente como:",
      options: [
        "Pronome relativo.",
        "Conjunção integrante.",
        "Advérbio de intensidade.",
        "Preposição acidental.",
        "Interjeição."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não retoma substantivo anterior.",
        "Correta: introduz oração subordinada substantiva subjetiva ('É fundamental ISSO').",
        "Errada: não modifica adjetivo ou verbo com intensidade.",
        "Errada: não equivale a 'de'.",
        "Errada: não expressa emoção."
      ]
    },
    {
      id: "q-pt-clas-04",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a palavra 'SE' atua como índice de indeterminação do sujeito.",
      options: [
        "Configuraram-se todos os roteadores do prédio.",
        "Precisa-se de técnicos especializados em redes.",
        "Se o sistema falhar, acione o suporte.",
        "O servidor feriu-se ao abrir o gabinete.",
        "Alugam-se salas comerciais no centro."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: partícula apassivadora (VTD + se + sujeito paciente 'todos os roteadores').",
        "Correta: verbo transitivo indireto ('precisar de') + 'se' = índice de indeterminação do sujeito (verbo permanece no singular).",
        "Errada: conjunção subordinativa condicional.",
        "Errada: pronome reflexivo.",
        "Errada: partícula apassivadora (VTD + se + sujeito paciente 'salas comerciais')."
      ]
    },
    {
      id: "q-pt-clas-05",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O sistema travou, POIS havia excesso de requisições simultâneas', a conjunção 'POIS' tem valor:",
      options: [
        "Conclusivo.",
        "Explicativo / Causal.",
        "Adversativo.",
        "Alternativo.",
        "Concessivo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'pois' só é conclusivo quando vem deslocado DEPOIS do verbo, entre vírgulas.",
        "Correta: anteposto ao verbo, 'pois' tem valor explicativo/causal (equivale a 'porque').",
        "Errada: não expressa oposição.",
        "Errada: não expressa alternância.",
        "Errada: não expressa concessão."
      ]
    },
    {
      id: "q-pt-clas-06",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'A documentação técnica está MEIO desatualizada', a palavra 'MEIO' classifica-se como:",
      options: [
        "Numeral fracionário.",
        "Adjetivo.",
        "Advérbio de intensidade (invariável).",
        "Substantivo masculino.",
        "Pronome indefinido."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: não indica metade numérica.",
        "Errada: se fosse adjetivo, flexionaria ('meia').",
        "Correta: modifica o adjetivo 'desatualizada' com sentido de 'um pouco / parcialmente', permanecendo invariável.",
        "Errada: não está substantivado.",
        "Errada: não acompanha nem substitui substantivo."
      ]
    },
    {
      id: "q-pt-clas-07",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual conjunção abaixo pode substituir 'PORÉM' sem alterar o sentido de oposição na frase 'O código compilou, porém apresentou alertas'?",
      options: [
        "Portanto.",
        "Todavia.",
        "Porquanto.",
        "Conforme.",
        "Logo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: conclusiva.",
        "Correta: 'todavia' é conjunção coordenativa adversativa, assim como 'porém', 'mas', 'contudo' e 'entretanto'.",
        "Errada: explicativa/causal (equivale a 'porque').",
        "Errada: conformativa.",
        "Errada: conclusiva."
      ]
    },
    {
      id: "q-pt-clas-08",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na frase 'O relatório QUE entregamos ontem foi elogiado', o vocábulo 'QUE' é:",
      options: [
        "Conjunção integrante.",
        "Pronome relativo.",
        "Conjunção explicativa.",
        "Partícula expletiva.",
        "Preposição."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não inicia oração substantiva substituível por 'isso'.",
        "Correta: retoma o substantivo 'relatório' e pode ser substituído por 'o qual'.",
        "Errada: não introduz explicação.",
        "Errada: exerce função sintática de objeto direto de 'entregamos', não sendo expletiva.",
        "Errada: não é preposição."
      ]
    },
    {
      id: "q-pt-clas-09",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Assinale a alternativa em que a locução conjuntiva expressa ideia de PROPORÇÃO.",
      options: [
        "À medida que os usuários acessavam, o servidor consumia mais memória.",
        "Na medida em que os usuários acessavam, o servidor consumia mais memória.",
        "A fim de que todos acessassem, ampliamos a banda.",
        "Visto que todos acessaram, o servidor caiu.",
        "Desde que todos acessem, o teste será válido."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: 'à medida que' (com crase) expressa proporcionalidade.",
        "Errada: 'na medida em que' tem valor causal/explicativo (equivale a 'já que'), não proporcional.",
        "Errada: 'a fim de que' expressa finalidade.",
        "Errada: 'visto que' expressa causa.",
        "Errada: 'desde que' expressa condição."
      ]
    },
    {
      id: "q-pt-clas-10",
      subjectId: "portugues",
      topicId: "pt-classes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em 'A equipe trabalhou BASTANTE para concluir a migração', a palavra 'BASTANTE' classifica-se como:",
      options: [
        "Adjetivo.",
        "Advérbio de intensidade.",
        "Pronome indefinido.",
        "Substantivo.",
        "Preposição."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: modifica um verbo ('trabalhou'), não um substantivo.",
        "Correta: modifica o verbo 'trabalhou' indicando intensidade ('muito'), sendo invariável.",
        "Errada: pronome indefinido acompanha substantivo e flexiona ('bastantes tarefas').",
        "Errada: não é núcleo nominal.",
        "Errada: não liga termos."
      ]
    }
  ]
});