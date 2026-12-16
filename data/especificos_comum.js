window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 1: PROGRAMAÇÃO, ESTRUTURAS DE DADOS, POO, WEB, APIs E GIT
    // =========================================================================
    {
      id: "esp-prog-poo-web",
      subjectId: "especificos_comuns",
      cargo: "AMBOS",
      title: "Algoritmos, Estruturas de Dados, POO, Web (HTML/CSS/JS), APIs REST e Git",
      summary: [
        "Estruturas de Dados clássicas: Pilha (Stack) = LIFO (Last-In, First-Out — o último a entrar é o primeiro a sair, ex: desfazer/Ctrl+Z, pilha de chamadas); Fila (Queue) = FIFO (First-In, First-Out — o primeiro a entrar é o primeiro a sair, ex: fila de impressão); Lista Encadeada (nós com dado + ponteiro); Árvore Binária de Busca (ABB: subárvore esquerda menor que a raiz, subárvore direita maior).",
        "Complexidade Assintótica (Big-O): O(1) constante (acesso a índice de array/hash); O(log n) logarítmica (Busca Binária em vetor ordenado); O(n) linear (busca sequencial); O(n log n) (Merge Sort, Quick Sort médio); O(n²) quadrática (Bubble Sort, Insertion Sort, Selection Sort).",
        "Os 4 Pilares da POO (APIE): Abstração (focar no essencial do domínio), Encapsulamento (proteger atributos com modificadores private/protected e expor getters/setters), Herança (reuso de atributos/métodos de uma superclasse — relação 'É UM') e Polimorfismo (sobrescrita/@Override em tempo de execução ou sobrecarga/@Overload na mesma classe).",
        "Web e APIs REST: HTML5 (estrutura semântica: <header>, <nav>, <main>, <article>, <footer>); CSS3 (Box Model: content, padding, border, margin; Flexbox e Grid); JavaScript (tipos primitivos, === compara valor e tipo, DOM, Promises/async-await). HTTP/REST: GET (consulta idempotente), POST (criação), PUT (atualização completa idempotente), PATCH (atualização parcial), DELETE (remoção). Códigos HTTP: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized (falta autenticação), 403 Forbidden (autenticado, mas sem permissão), 404 Not Found, 500 Internal Server Error.",
        "Controle de Versão (Git): git init, git clone, git status, git add (envia para Staging Area), git commit (grava no repositório local), git push (envia ao remoto), git pull (baixa e faz merge), git branch / git checkout -b (cria/troca ramo), git merge (une branches)."
      ],
      example: {
        statement: "Em uma Pilha inicialmente vazia, executam-se as operações: push(10), push(20), pop(), push(30), push(40), pop(), pop(). Qual elemento fica no topo da pilha ao final?",
        solution: "1) push(10) → [10]\n2) push(20) → [10, 20]\n3) pop() remove 20 → [10]\n4) push(30) → [10, 30]\n5) push(40) → [10, 30, 40]\n6) pop() remove 40 → [10, 30]\n7) pop() remove 30 → [10]\nElemento restante no topo: 10."
      },
      flashcards: [
        {
          q: "Qual a diferença entre Pilha (Stack) e Fila (Queue)?",
          a: "Pilha segue LIFO (Last-In, First-Out — último que entra é o primeiro que sai). Fila segue FIFO (First-In, First-Out — primeiro que entra é o primeiro que sai)."
        },
        {
          q: "Qual a diferença entre os códigos HTTP 401 Unauthorized e 403 Forbidden?",
          a: "401 indica que o cliente NÃO está autenticado (credenciais ausentes ou inválidas). 403 indica que o cliente ESTÁ autenticado, mas NÃO tem permissão/autorização para acessar o recurso."
        },
        {
          q: "Qual a diferença entre Sobrescrita (Override) e Sobrecarga (Overload) na POO?",
          a: "Sobrescrita (@Override) redefine na subclasse um método herdado da superclasse com a MESMA assinatura. Sobrecarga (@Overload) cria métodos com o MESMO nome na mesma classe, porém com parâmetros diferentes."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 2: BANCO DE DADOS RELACIONAL, MODELAGEM E SQL
    // =========================================================================
    {
      id: "esp-banco-dados-sql",
      subjectId: "especificos_comuns",
      cargo: "AMBOS",
      title: "Banco de Dados Relacional, Modelagem (MER/DER), Normalização e SQL",
      summary: [
        "Modelagem Conceitual (MER/DER): Entidades (retângulos), Atributos (elipses — simples, composto, multivalorado, determinante/chave) e Relacionamentos (losangos). Cardinalidades: 1:1, 1:N (a chave primária do lado '1' migra como Chave Estrangeira/FK para o lado 'N') e N:N (gera uma nova tabela associativa com as PKs das duas entidades).",
        "Chaves e Integridade: Chave Primária (PK — identifica unicamente cada tupla, não aceita NULL nem duplicidade); Chave Estrangeira (FK — garante integridade referencial apontando para uma PK); Chave Candidata (atributos que poderiam ser PK); Chave Alternativa (candidata não escolhida como PK).",
        "Normalização: 1FN (eliminar atributos multivalorados e compostos — valores atômicos); 2FN (estar na 1FN + eliminar dependências parciais em chaves compostas); 3FN (estar na 2FN + eliminar dependências transitivas entre atributos não-chave).",
        "Propriedades ACID das Transações: Atomicidade (tudo ou nada — COMMIT/ROLLBACK), Consistência (leva o BD de um estado válido a outro), Isolamento (transações concorrentes não interferem entre si) e Durabilidade (após COMMIT, dados persistem mesmo após queda de energia).",
        "Sublinguagens SQL: DDL (estrutura: CREATE, ALTER, DROP, TRUNCATE); DML (dados: INSERT, UPDATE, DELETE); DQL (consultas: SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY); DCL (controle: GRANT, REVOKE); TCL (transações: COMMIT, ROLLBACK, SAVEPOINT). Atenção: WHERE filtra linhas ANTES do agrupamento; HAVING filtra grupos DEPOIS do GROUP BY."
      ],
      example: {
        statement: "Escreva uma consulta SQL que liste o nome do departamento e o total de servidores apenas dos departamentos que possuem mais de 5 servidores ativos, ordenados do maior para o menor total.",
        solution: "SELECT departamento, COUNT(*) AS total\nFROM servidores\nWHERE ativo = 1\nGROUP BY departamento\nHAVING COUNT(*) > 5\nORDER BY total DESC;"
      },
      flashcards: [
        {
          q: "Qual a diferença entre WHERE e HAVING no SQL?",
          a: "WHERE filtra registros individuais ANTES da agregação (não aceita funções como COUNT/SUM). HAVING filtra grupos resultantes APÓS o GROUP BY (aceita funções de agregação)."
        },
        {
          q: "Qual a diferença entre DELETE, TRUNCATE e DROP no SQL?",
          a: "DELETE (DML) remove linhas com possibilidade de WHERE e gera log para ROLLBACK. TRUNCATE (DDL) apaga todas as linhas da tabela de uma vez e reinicia contadores. DROP (DDL) exclui a estrutura inteira da tabela do banco."
        },
        {
          q: "O que caracteriza a Terceira Forma Normal (3FN)?",
          a: "A tabela já está na 2FN e nenhum atributo não-chave depende funcionalmente de outro atributo não-chave (elimina a dependência transitiva)."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 3: ENGENHARIA DE SOFTWARE, ÁGIL, UML E TESTES
    // =========================================================================
    {
      id: "esp-eng-software-uml-testes",
      subjectId: "especificos_comuns",
      cargo: "AMBOS",
      title: "Engenharia de Software, Metodologias Ágeis (Scrum/Kanban), UML e Testes",
      summary: [
        "Ciclos de Vida: Cascata/Waterfall (sequencial rígido, entrega apenas no final); Incremental (entregas funcionais em incrementos); Espiral (foco forte em análise de riscos a cada ciclo).",
        "Engenharia de Requisitos: Requisitos Funcionais (RF — o que o sistema FAZ, funcionalidades de negócio); Requisitos Não Funcionais (RNF — qualidades/restrições técnicas como desempenho, segurança, disponibilidade, usabilidade, linguagem/SO); Regras de Negócio (RN — políticas e leis da organização).",
        "Scrum: Papéis = Product Owner (PO — dono do produto, gerencia e prioriza o Product Backlog), Scrum Master (facilitador, remove impedimentos, garante o processo ágil) e Developers (equipe auto-organizável que constrói o incremento). Eventos (time-boxed): Sprint (1 a 4 semanas), Sprint Planning, Daily Scrum (15 min diários), Sprint Review (inspeção do incremento com stakeholders) e Sprint Retrospective (melhoria contínua do processo/equipe). Artefatos: Product Backlog, Sprint Backlog e Incremento.",
        "Kanban: gestão visual de fluxo contínuo, limitação do trabalho em progresso (WIP — Work In Progress) e medição de Lead Time e Cycle Time.",
        "UML 2.5: Diagramas Estruturais (Classes, Objetos, Componentes, Implantação, Pacotes) vs. Diagramas Comportamentais (Casos de Uso — <<include>> obrigatório vs. <<extend>> opcional; Sequência — troca de mensagens ao longo do tempo; Atividades — fluxo de trabalho; Máquina de Estados).",
        "Testes de Software: Caixa-Branca (estrutural — conhece o código-fonte, caminhos, ramos) vs. Caixa-Preta (funcional — testa entradas e saídas sem ver o código, particionamento de equivalência e análise de valor limite). Níveis: Unitário → Integração → Sistema → Aceitação. Regressão: reexecutar testes após alterações para garantir que nada quebrou."
      ],
      example: {
        statement: "Classifique cada item em RF (Requisito Funcional) ou RNF (Requisito Não Funcional):\n1) 'O sistema deve emitir protocolo em PDF após o cadastro da solicitação.'\n2) 'O sistema deve responder às consultas em menos de 2 segundos e operar 99,9% do tempo.'",
        solution: "1) RF (descreve uma funcionalidade/ação executada pelo sistema).\n2) RNF (descreve restrições de desempenho/tempo de resposta e disponibilidade)."
      },
      flashcards: [
        {
          q: "No Scrum, qual a diferença entre Sprint Review e Sprint Retrospective?",
          a: "Sprint Review inspeciona o PRODUTO (incremento entregue) junto aos stakeholders. Sprint Retrospective inspeciona o PROCESSO, as pessoas e as ferramentas da equipe para melhorar a próxima Sprint."
        },
        {
          q: "Na UML, qual a diferença entre <<include>> e <<extend>> no Diagrama de Casos de Uso?",
          a: "<<include>> representa uma inclusão OBRIGATÓRIA (o caso base sempre executa o incluído). <<extend>> representa um comportamento OPCIONAL/condicional."
        },
        {
          q: "Qual a diferença entre Teste de Caixa-Preta e Teste de Caixa-Branca?",
          a: "Caixa-Preta (funcional) avalia entradas e saídas sem conhecer o código interno. Caixa-Branca (estrutural) analisa a lógica interna, caminhos e estruturas do código-fonte."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-esp-prog-01",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      trap: "Inverter LIFO (Pilha) e FIFO (Fila) ou afirmar que Busca Binária funciona em lista desordenada.",
      example: "Marcar que Fila é LIFO ou que Busca Binária tem complexidade O(log n) em qualquer vetor.",
      howToAvoid: "Pilha de pratos = último colocado em cima sai primeiro (LIFO). Fila de banco = primeiro que chega é atendido primeiro (FIFO). Busca Binária EXIGE vetor previamente ordenado."
    },
    {
      id: "trap-esp-sql-01",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      trap: "Usar função de agregação (COUNT, SUM, AVG) dentro da cláusula WHERE ou comparar NULL com '='.",
      example: "Escrever 'WHERE COUNT(*) > 3' ou 'WHERE email = NULL'.",
      howToAvoid: "Para filtrar agregações, use HAVING após GROUP BY. Para verificar nulo em SQL, use sempre 'IS NULL' ou 'IS NOT NULL'."
    },
    {
      id: "trap-esp-eng-01",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      trap: "Dizer que o Scrum Master é o chefe/gerente que distribui tarefas ou que o PO é quem escreve o código.",
      example: "Afirmar que o Scrum Master prioriza o Product Backlog.",
      howToAvoid: "Quem gerencia e prioriza o Product Backlog é o Product Owner (PO). O Scrum Master é um líder servidor/facilitador que remove impedimentos."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: PROGRAMAÇÃO, POO, WEB, APIs E GIT ---
    {
      id: "q-esp-prog-01",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Sobre estruturas de dados e algoritmos de busca, assinale a alternativa CORRETA.",
      options: [
        "Uma Fila (Queue) opera segundo o princípio LIFO (Last-In, First-Out).",
        "A Busca Binária apresenta complexidade de tempo O(log n) no pior caso, exigindo que a estrutura esteja ordenada.",
        "Uma Pilha (Stack) permite a remoção direta de elementos do meio sem remover os superiores.",
        "O algoritmo Bubble Sort possui complexidade O(log n) no pior caso.",
        "A Busca Sequencial exige que os dados estejam ordenados previamente."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: Fila opera em FIFO (First-In, First-Out).",
        "Correta: a Busca Binária divide o espaço de busca pela metade a cada passo, alcançando O(log n) desde que os elementos estejam ordenados.",
        "Errada: Pilha só permite inserção (push) e remoção (pop) pelo topo.",
        "Errada: Bubble Sort tem complexidade O(n²).",
        "Errada: Busca Sequencial funciona em estruturas desordenadas com complexidade O(n)."
      ]
    },
    {
      id: "q-esp-prog-02",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na Programação Orientada a Objetos (POO), o mecanismo que permite ocultar os detalhes internos de implementação de uma classe, restringindo o acesso direto aos seus atributos e expondo apenas métodos públicos controlados, é conhecido como:",
      options: [
        "Polimorfismo paramétrico.",
        "Herança múltipla.",
        "Encapsulamento.",
        "Sobrecarga de operadores.",
        "Acoplamento forte."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: polimorfismo refere-se às múltiplas formas de resposta a uma mesma mensagem.",
        "Errada: herança trata de reutilização hierárquica entre classes.",
        "Correta: encapsulamento protege o estado interno do objeto (ex: atributos private + métodos getters/setters).",
        "Errada: sobrecarga é variação de assinatura de métodos.",
        "Errada: acoplamento forte é uma má prática de dependência excessiva."
      ]
    },
    {
      id: "q-esp-prog-03",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma API RESTful, um cliente envia uma requisição com token de autenticação válido, porém seu perfil de usuário ('operador') não possui permissão para excluir registros administrativos. Qual código de status HTTP deve ser retornado pela API?",
      options: [
        "200 OK",
        "204 No Content",
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: indica sucesso.",
        "Errada: indica sucesso sem corpo de resposta.",
        "Errada: 401 indica ausência ou invalidez de autenticação (o servidor não sabe quem é o usuário).",
        "Correta: 403 Forbidden indica que o servidor reconheceu a identidade do usuário, mas nega a autorização/permissão para o recurso.",
        "Errada: indica recurso inexistente."
      ]
    },
    {
      id: "q-esp-prog-04",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No sistema de controle de versão Git, qual comando é utilizado para registrar definitivamente as alterações preparadas na área de staging no histórico do repositório local?",
      options: [
        "git add",
        "git commit",
        "git fetch",
        "git status",
        "git clone"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'git add' apenas move alterações para a Staging Area (Index).",
        "Correta: 'git commit' cria um snapshot permanente no repositório local.",
        "Errada: 'git fetch' baixa referências do repositório remoto sem mesclar.",
        "Errada: 'git status' exibe o estado da árvore de trabalho e staging.",
        "Errada: 'git clone' copia um repositório remoto."
      ]
    },
    {
      id: "q-esp-prog-05",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em JavaScript, qual será o resultado da expressão `(5 == '5') && (5 === '5')`?",
      options: [
        "true",
        "false",
        "undefined",
        "NaN",
        "Erro de sintaxe"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: embora `5 == '5'` seja `true` (coerção de tipo), `5 === '5'` é `false` (tipos diferentes: number vs string). `true && false` resulta em `false`.",
        "Correta: o operador `===` (igualdade estrita) verifica valor e tipo sem coerção; logo `5 === '5'` é `false`.",
        "Errada: operadores lógicos retornam booleano.",
        "Errada: não é operação aritmética inválida.",
        "Errada: a sintaxe é perfeitamente válida."
      ]
    },
    {
      id: "q-esp-prog-06",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No modelo de caixa do CSS (CSS Box Model), qual propriedade define o espaçamento INTERNO entre o conteúdo do elemento e a sua borda?",
      options: [
        "margin",
        "padding",
        "outline",
        "border-spacing",
        "float"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'margin' é o espaçamento externo, fora da borda.",
        "Correta: 'padding' cria o preenchimento interno entre o conteúdo e a borda.",
        "Errada: 'outline' é um contorno traçado fora da borda sem ocupar espaço no layout.",
        "Errada: controla espaçamento entre células de tabela.",
        "Errada: controla flutuação de posicionamento."
      ]
    },
    {
      id: "q-esp-prog-07",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre os métodos HTTP utilizados em serviços web REST, quais deles são classificados como IDEMPOTENTES (múltiplas requisições idênticas produzem o mesmo estado final no servidor que uma única requisição)?",
      options: [
        "Apenas POST.",
        "GET, PUT e DELETE.",
        "POST e PATCH apenas.",
        "Apenas GET.",
        "POST e DELETE apenas."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: POST não é idempotente (cada chamada pode criar um novo recurso).",
        "Correta: GET (leitura), PUT (substituição completa) e DELETE (remoção do mesmo recurso) são idempotentes.",
        "Errada: POST não é idempotente.",
        "Errada: PUT e DELETE também são idempotentes.",
        "Errada: POST não é idempotente."
      ]
    },
    {
      id: "q-esp-prog-08",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual tag semântica do HTML5 deve ser utilizada para delimitar o bloco principal de links de navegação de um site?",
      options: [
        "<section>",
        "<aside>",
        "<nav>",
        "<article>",
        "<footer>"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: representa uma seção temática genérica.",
        "Errada: representa conteúdo tangencial/barra lateral.",
        "Correta: <nav> é o elemento semântico destinado à navegação principal.",
        "Errada: representa conteúdo independente e autocontido.",
        "Errada: representa o rodapé."
      ]
    },
    {
      id: "q-esp-prog-09",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em uma Árvore Binária de Busca (ABB), qual percurso (travessia) visita os nós exatamente em ordem crescente de suas chaves?",
      options: [
        "Pré-ordem (Raiz, Esquerda, Direita).",
        "Em-ordem / Simétrico (Esquerda, Raiz, Direita).",
        "Pós-ordem (Esquerda, Direita, Raiz).",
        "Percurso em largura (BFS).",
        "Percurso reverso (Raiz, Direita, Esquerda)."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: visita a raiz primeiro.",
        "Correta: o percurso Em-ordem (In-order: Esquerda → Raiz → Direita) retorna todos os elementos da ABB ordenados de forma crescente.",
        "Errada: visita a raiz por último.",
        "Errada: visita nível por nível.",
        "Errada: não ordena."
      ]
    },
    {
      id: "q-esp-prog-10",
      subjectId: "especificos_comuns",
      topicId: "esp-prog-poo-web",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considere o pseudocódigo:\n`x ← 1; para i de 1 até 4 faça x ← x * i; fim-para; escreva(x);`\nQual valor será exibido ao final da execução?",
      options: [
        "4",
        "10",
        "16",
        "24",
        "120"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: apenas o valor final de i.",
        "Errada: 10 seria a soma (1+2+3+4).",
        "Errada: 4².",
        "Correta: o algoritmo calcula 4! (fatorial de 4): 1 × 1 × 2 × 3 × 4 = 24.",
        "Errada: 120 seria 5!."
      ]
    },

    // --- 10 QUESTÕES: BANCO DE DADOS RELACIONAL, MODELAGEM E SQL ---
    {
      id: "q-esp-sql-01",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Deseja-se consultar os códigos dos setores que possuem mais de 10 equipamentos cadastrados na tabela `EQUIPAMENTOS(id, nome, setor_id)`. Assinale a consulta SQL CORRETA.",
      options: [
        "SELECT setor_id, COUNT(*) FROM EQUIPAMENTOS WHERE COUNT(*) > 10 GROUP BY setor_id;",
        "SELECT setor_id, COUNT(*) FROM EQUIPAMENTOS GROUP BY setor_id HAVING COUNT(*) > 10;",
        "SELECT setor_id, COUNT(*) FROM EQUIPAMENTOS HAVING COUNT(*) > 10;",
        "SELECT setor_id, SUM(*) FROM EQUIPAMENTOS GROUP BY setor_id WHERE COUNT(*) > 10;",
        "SELECT setor_id FROM EQUIPAMENTOS GROUP BY id HAVING COUNT(*) > 10;"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: funções de agregação não podem ser usadas na cláusula WHERE.",
        "Correta: agrupa-se por `setor_id` e filtra-se o resultado da agregação com `HAVING COUNT(*) > 10`.",
        "Errada: falta a cláusula `GROUP BY setor_id`.",
        "Errada: `SUM(*)` é sintaticamente inválido e WHERE não aceita agregação.",
        "Errada: agrupar pela chave primária `id` gera grupos de tamanho 1."
      ]
    },
    {
      id: "q-esp-sql-02",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre as propriedades ACID das transações em Sistemas Gerenciadores de Bancos de Dados (SGBDs), a propriedade que garante que uma transação seja executada por completo ou, em caso de falha, tenha todos os seus efeitos desfeitos (tudo ou nada) é a:",
      options: [
        "Atomicidade.",
        "Consistência.",
        "Isolamento.",
        "Durabilidade.",
        "Disponibilidade."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Atomicidade assegura a indivisibilidade da transação (COMMIT confirma tudo; ROLLBACK desfaz tudo).",
        "Errada: Consistência garante que as regras/restrições de integridade do banco sejam respeitadas.",
        "Errada: Isolamento garante que transações simultâneas não vejam estados intermediários umas das outras.",
        "Errada: Durabilidade garante a persistência permanente após o COMMIT.",
        "Errada: não faz parte da sigla ACID."
      ]
    },
    {
      id: "q-esp-sql-03",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na modelagem relacional, ao mapear um relacionamento binário de cardinalidade muitos-para-muitos (N:N) entre as entidades `ANALISTA` e `PROJETO`, o procedimento padrão consiste em:",
      options: [
        "Inserir a chave primária de ANALISTA como chave estrangeira em PROJETO apenas.",
        "Inserir a chave primária de PROJETO como chave estrangeira em ANALISTA apenas.",
        "Criar uma terceira tabela associativa contendo as chaves primárias de ambas as entidades como chaves estrangeiras.",
        "Fundir as duas entidades em uma única tabela obrigatória.",
        "Eliminar as chaves primárias de ambas as entidades."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: isso resolve relacionamento 1:N.",
        "Errada: isso resolve relacionamento 1:N.",
        "Correta: relacionamentos N:N exigem uma tabela intermediária/associativa com as FKs referenciando as PKs das duas tabelas envolvidas.",
        "Errada: fusão ocorre em casos específicos de 1:1.",
        "Errada: viola a integridade de entidade."
      ]
    },
    {
      id: "q-esp-sql-04",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual comando SQL pertence à sublinguagem DDL (Data Definition Language)?",
      options: [
        "INSERT",
        "UPDATE",
        "ALTER TABLE",
        "SELECT",
        "GRANT"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: DML.",
        "Errada: DML.",
        "Correta: CREATE, ALTER, DROP e TRUNCATE são comandos DDL (definição da estrutura).",
        "Errada: DQL.",
        "Errada: DCL."
      ]
    },
    {
      id: "q-esp-sql-05",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um banco de dados relacional, uma tabela encontra-se na Primeira Forma Normal (1FN) quando:",
      options: [
        "Não possui chaves estrangeiras.",
        "Todos os seus atributos contêm apenas valores atômicos (indivisíveis), sem grupos repetitivos ou atributos multivalorados.",
        "Não possui dependências transitivas entre atributos não-chave.",
        "Possui apenas um atributo como chave primária.",
        "Está totalmente desnormalizada para leitura rápida."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: tabelas na 1FN podem ter chaves estrangeiras.",
        "Correta: a 1FN exige atomicidade dos valores em cada célula da tabela (sem listas/vetores dentro de uma coluna).",
        "Errada: essa é a definição da 3FN.",
        "Errada: 1FN admite chave primária composta.",
        "Errada: é o primeiro passo da normalização."
      ]
    },
    {
      id: "q-esp-sql-06",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual tipo de junção (JOIN) no SQL retorna TODOS os registros da tabela da esquerda e os registros correspondentes da tabela da direita, preenchendo com NULL as colunas da direita quando não houver correspondência?",
      options: [
        "INNER JOIN",
        "LEFT OUTER JOIN (LEFT JOIN)",
        "RIGHT OUTER JOIN (RIGHT JOIN)",
        "CROSS JOIN",
        "SELF JOIN restrito"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: INNER JOIN retorna apenas registros com correspondência em ambas as tabelas.",
        "Correta: LEFT JOIN preserva todos os registros da tabela à esquerda.",
        "Errada: RIGHT JOIN preserva todos os registros da tabela à direita.",
        "Errada: CROSS JOIN faz o produto cartesiano.",
        "Errada: não garante preservação total da esquerda."
      ]
    },
    {
      id: "q-esp-sql-07",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A restrição de integridade que assegura que o valor de uma chave estrangeira (FK) em uma tabela filha deve corresponder a um valor existente na chave primária (PK) da tabela pai (ou ser NULL, quando permitido) denomina-se:",
      options: [
        "Integridade de Domínio.",
        "Integridade Referencial.",
        "Integridade de Vazio.",
        "Integridade Semântica Externa.",
        "Integridade de Hash."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: integridade de domínio restringe o tipo/faixa de valores válidos de uma coluna.",
        "Correta: integridade referencial mantém a consistência entre chaves estrangeiras e chaves primárias referenciadas.",
        "Errada: termo inexistente.",
        "Errada: termo inexistente.",
        "Errada: termo inexistente."
      ]
    },
    {
      id: "q-esp-sql-08",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual comando SQL é utilizado para conceder privilégios de acesso (como SELECT ou INSERT) a um usuário do banco de dados?",
      options: [
        "REVOKE",
        "GRANT",
        "COMMIT",
        "ALTER USER",
        "ALLOW"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: REVOKE revoga/retira privilégios.",
        "Correta: GRANT (DCL) concede permissões a usuários ou papéis.",
        "Errada: COMMIT efetiva transações.",
        "Errada: altera propriedades da conta, não concede privilégios de objeto.",
        "Errada: não é comando SQL padrão."
      ]
    },
    {
      id: "q-esp-sql-09",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Para selecionar registros da tabela `CHAMADOS` em que a coluna `data_fechamento` ainda não foi preenchida (está nula), a cláusula WHERE correta é:",
      options: [
        "WHERE data_fechamento = NULL",
        "WHERE data_fechamento == 'NULL'",
        "WHERE data_fechamento IS NULL",
        "WHERE data_fechamento <> NULL",
        "WHERE NOT data_fechamento"
      ],
      answerIndex: 2,
      explanations: [
        "Errada: comparações com `= NULL` retornam UNKNOWN (falso no WHERE).",
        "Errada: compara com a string literal 'NULL'.",
        "Correta: em SQL padrão, valores nulos são testados exclusivamente com `IS NULL` ou `IS NOT NULL`.",
        "Errada: `<> NULL` também retorna UNKNOWN.",
        "Errada: sintaxe inválida no SQL padrão."
      ]
    },
    {
      id: "q-esp-sql-10",
      subjectId: "especificos_comuns",
      topicId: "esp-banco-dados-sql",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual cláusula SQL elimina linhas duplicadas no conjunto de resultados de uma consulta SELECT?",
      options: [
        "UNIQUE",
        "DISTINCT",
        "SINGLE",
        "ONLY",
        "FILTER"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: UNIQUE é constraint de criação de tabela.",
        "Correta: `SELECT DISTINCT coluna FROM tabela` remove tuplas repetidas da saída.",
        "Errada: palavra-chave inexistente para esse fim.",
        "Errada: palavra-chave inexistente para esse fim.",
        "Errada: palavra-chave inexistente para esse fim."
      ]
    },

    // --- 10 QUESTÕES: ENGENHARIA DE SOFTWARE, UML, ÁGIL E TESTES ---
    {
      id: "q-esp-eng-01",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "No framework ágil Scrum, qual papel é o único responsável por gerenciar o Product Backlog, definindo e priorizando os itens de maior valor para o negócio?",
      options: [
        "Scrum Master.",
        "Product Owner.",
        "Tech Lead.",
        "Gerente de Projetos.",
        "Stakeholder externo."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o Scrum Master facilita o processo e remove impedimentos.",
        "Correta: o Product Owner (PO) é o responsável exclusivo pela gestão, ordenação e clareza do Product Backlog.",
        "Errada: papel não definido oficialmente pelo Scrum Guide.",
        "Errada: papel inexistente no Scrum.",
        "Errada: stakeholders sugerem demandas, mas apenas o PO gerencia o backlog."
      ]
    },
    {
      id: "q-esp-eng-02",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na UML 2.5, qual diagrama pertence à categoria dos diagramas ESTRUTURAIS?",
      options: [
        "Diagrama de Sequência.",
        "Diagrama de Casos de Uso.",
        "Diagrama de Classes.",
        "Diagrama de Atividades.",
        "Diagrama de Máquina de Estados."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: comportamental.",
        "Errada: comportamental.",
        "Correta: o Diagrama de Classes modela a arquitetura estática (classes, atributos, métodos e relacionamentos), sendo o principal diagrama estrutural da UML.",
        "Errada: comportamental.",
        "Errada: comportamental."
      ]
    },
    {
      id: "q-esp-eng-03",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre testes de software, o tipo de teste que verifica a estrutura interna do código-fonte, analisando caminhos lógicos, desvios condicionais e laços de repetição, é denominado:",
      options: [
        "Teste de Caixa-Preta.",
        "Teste de Caixa-Branca.",
        "Teste de Usabilidade.",
        "Teste Alfa de Aceitação.",
        "Teste Exploratório de Interface."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: Caixa-Preta foca apenas nas entradas e saídas funcionais.",
        "Correta: Teste de Caixa-Branca (estrutural) exige acesso e análise do código interno.",
        "Errada: foca na experiência do usuário.",
        "Errada: foca na validação de negócio.",
        "Errada: foca na interface."
      ]
    },
    {
      id: "q-esp-eng-04",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No Diagrama de Casos de Uso da UML, quando um caso de uso A incorpora obrigatoriamente o comportamento de um caso de uso B todas as vezes em que A é executado, utiliza-se o relacionamento estereotipado como:",
      options: [
        "<<extend>>",
        "<<include>>",
        "<<generalize>>",
        "<<deploy>>",
        "<<abstract>>"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: <<extend>> indica comportamento opcional ou condicional.",
        "Correta: <<include>> indica inclusão obrigatória de comportamento comum.",
        "Errada: representa herança entre atores ou casos de uso.",
        "Errada: usado em diagrama de implantação.",
        "Errada: não é estereótipo de relacionamento entre casos de uso."
      ]
    },
    {
      id: "q-esp-eng-05",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em Engenharia de Requisitos, a especificação 'O sistema web da Câmara Municipal deve ser compatível com os navegadores Chrome, Edge e Firefox, além de suportar 500 usuários simultâneos' classifica-se como:",
      options: [
        "Requisito Funcional.",
        "Requisito Não Funcional.",
        "Caso de Uso Primário.",
        "História de Usuário de Negócio.",
        "Diagrama de Implantação."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: não descreve uma função de negócio específica, mas qualidades e restrições operacionais.",
        "Correta: portabilidade/compatibilidade e desempenho/escalabilidade são Requisitos Não Funcionais.",
        "Errada: caso de uso descreve interação funcional.",
        "Errada: histórias descrevem funcionalidades de valor para o usuário.",
        "Errada: é um artefato UML, não classificação de requisito."
      ]
    },
    {
      id: "q-esp-eng-06",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual evento do Scrum tem duração máxima (time-box) de 15 minutos e ocorre todos os dias para que os Developers inspecionem o progresso em direção à Meta da Sprint?",
      options: [
        "Sprint Planning.",
        "Sprint Review.",
        "Daily Scrum.",
        "Sprint Retrospective.",
        "Refinement Meeting."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: tem time-box de até 8 horas (para Sprints de 1 mês).",
        "Errada: tem time-box de até 4 horas.",
        "Correta: a Daily Scrum é uma reunião diária de 15 minutos focada no alinhamento do trabalho das próximas 24 horas.",
        "Errada: tem time-box de até 3 horas.",
        "Errada: refinamento é uma atividade contínua, não um evento formal com time-box de 15 min."
      ]
    },
    {
      id: "q-esp-eng-07",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Após uma correção de bug ou adição de nova funcionalidade em um sistema, executa-se novamente um conjunto de testes já existentes para garantir que as partes que funcionavam anteriormente não foram afetadas. Esse procedimento chama-se:",
      options: [
        "Teste de Carga.",
        "Teste de Regressão.",
        "Teste de Estresse.",
        "Teste de Mutação.",
        "Teste de Penetração."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: avalia desempenho sob carga esperada.",
        "Correta: Teste de Regressão verifica se alterações recentes introduziram efeitos colaterais em funcionalidades antigas.",
        "Errada: leva o sistema além dos limites normais.",
        "Errada: avalia a qualidade dos próprios casos de teste.",
        "Errada: avalia vulnerabilidades de segurança."
      ]
    },
    {
      id: "q-esp-eng-08",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No método ágil Kanban, a prática de limitar a quantidade máxima de tarefas simultâneas em cada coluna do quadro é denominada:",
      options: [
        "Burn-down.",
        "Limite de WIP (Work In Progress).",
        "Velocity.",
        "Time-box.",
        "Planning Poker."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: gráfico usado no Scrum para acompanhar trabalho restante.",
        "Correta: o limite de WIP evita gargalos, reduz a troca de contexto e acelera o fluxo de entrega.",
        "Errada: métrica de pontos entregues por Sprint no Scrum.",
        "Errada: limite de tempo máximo de um evento.",
        "Errada: técnica de estimativa relativa."
      ]
    },
    {
      id: "q-esp-eng-09",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na sequência tradicional dos níveis de teste de software (do mais granular para o mais abrangente), a ordem CORRETA é:",
      options: [
        "Sistema → Integração → Unidade → Aceitação.",
        "Unidade → Integração → Sistema → Aceitação.",
        "Aceitação → Sistema → Integração → Unidade.",
        "Integração → Unidade → Aceitação → Sistema.",
        "Unidade → Sistema → Aceitação → Integração."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: ordem incorreta.",
        "Correta: testa-se primeiro cada componente isolado (Unidade), depois a comunicação entre módulos (Integração), depois o software completo (Sistema) e por fim a validação com o cliente/usuário (Aceitação).",
        "Errada: ordem invertida.",
        "Errada: ordem incorreta.",
        "Errada: ordem incorreta."
      ]
    },
    {
      id: "q-esp-eng-10",
      subjectId: "especificos_comuns",
      topicId: "esp-eng-software-uml-testes",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "De acordo com o Manifesto Ágil, qual valor é priorizado em detrimento de 'Documentação abrangente'?",
      options: [
        "Processos e ferramentas.",
        "Software em funcionamento.",
        "Negociação de contratos.",
        "Seguir um plano rígido.",
        "Hierarquia corporativa."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: 'Indivíduos e interações' mais que processos e ferramentas.",
        "Correta: 'Software em funcionamento mais que documentação abrangente'.",
        "Errada: 'Colaboração com o cliente' mais que negociação de contratos.",
        "Errada: 'Responder a mudanças' mais que seguir um plano.",
        "Errada: não consta no Manifesto Ágil."
      ]
    }
  ]
});