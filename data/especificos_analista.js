window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 1 [ANALISTA]: SERVIDORES, VIRTUALIZAÇÃO, CLOUD E RAID
    // =========================================================================
    {
      id: "ana-servidores-cloud-raid",
      subjectId: "especificos_analista",
      cargo: "ANALISTA",
      title: "Servidores, Virtualização (Hypervisors), Cloud Computing e RAID",
      summary: [
        "Virtualização e Hypervisors: Tipo 1 (Bare-Metal — roda diretamente sobre o hardware físico, ex: VMware ESXi, Microsoft Hyper-V Server, KVM, Xen) vs. Tipo 2 (Hosted — roda sobre um SO hospedeiro, ex: VirtualBox, VMware Workstation). Containers (Docker) compartilham o kernel do SO hospedeiro, sendo mais leves e rápidos que VMs completas.",
        "Modelos de Serviço em Nuvem (Cloud Computing): IaaS (Infraestrutura como Serviço — provedor entrega VMs, redes, storage; cliente gerencia SO, runtime e aplicação, ex: AWS EC2, Azure VMs); PaaS (Plataforma como Serviço — provedor gerencia hardware + SO + runtime; cliente gerencia apenas código e dados, ex: Heroku, Azure App Service, Google App Engine); SaaS (Software como Serviço — aplicação pronta para uso final, ex: Microsoft 365, Google Workspace).",
        "Modelos de Implantação Cloud: Nuvem Pública (infraestrutura compartilhada entre múltiplos clientes/tenants), Nuvem Privada (uso exclusivo de uma organização), Nuvem Híbrida (integração entre privada/on-premises e pública) e Multi-Cloud (uso de múltiplos provedores públicos).",
        "Níveis de RAID: RAID 0 (Striping — divide dados em blocos entre ≥2 discos; máxima performance, ZERO tolerância a falhas); RAID 1 (Mirroring — espelhamento entre ≥2 discos; tolera falha de 1 disco, capacidade útil = 50%); RAID 5 (Striping com paridade distribuída — exige ≥3 discos; tolera falha de 1 disco, capacidade útil = N - 1); RAID 6 (Paridade dupla — exige ≥4 discos; tolera falha de até 2 discos simultâneos); RAID 10 / 1+0 (Espelhamento + Striping — exige ≥4 discos; alta performance + redundância).",
        "Armazenamento em Rede: DAS (Direct Attached Storage — ligado direto ao servidor), NAS (Network Attached Storage — acesso em nível de ARQUIVO via SMB/NFS sobre rede IP) e SAN (Storage Area Network — rede dedicada de alta velocidade em nível de BLOCO via Fibre Channel ou iSCSI)."
      ],
      example: {
        statement: "Um servidor de arquivos possui 4 discos físicos de 2 TB cada configurados em RAID 5. Qual será a capacidade útil de armazenamento e quantos discos podem falhar simultaneamente sem perda de dados?",
        solution: "• Capacidade útil no RAID 5 = (N - 1) × tamanho do disco = (4 - 1) × 2 TB = 6 TB (2 TB ficam distribuídos para paridade).\n• Tolerância a falhas = apenas 1 disco por vez (se falharem 2 discos ao mesmo tempo, os dados são perdidos)."
      },
      flashcards: [
        {
          q: "Qual a diferença entre Hypervisor Tipo 1 (Bare-Metal) e Tipo 2 (Hosted)?",
          a: "Tipo 1 é instalado diretamente sobre o hardware físico sem SO intermediário (ex: VMware ESXi, KVM). Tipo 2 roda como um aplicativo dentro de um SO convencional (ex: VirtualBox)."
        },
        {
          q: "Compare RAID 0, RAID 1 e RAID 5 quanto à tolerância a falhas e número mínimo de discos.",
          a: "RAID 0 (≥2 discos): zero tolerância a falhas. RAID 1 (≥2 discos): tolera 1 disco (espelhamento). RAID 5 (≥3 discos): tolera 1 disco (paridade distribuída, perde 1 disco de capacidade)."
        },
        {
          q: "Qual a principal diferença entre NAS e SAN?",
          a: "NAS fornece armazenamento em nível de ARQUIVOS (protocolos SMB/CIFS, NFS) sobre a rede LAN comum. SAN fornece armazenamento em nível de BLOCOS (Fibre Channel, iSCSI) em uma rede dedicada de alta velocidade."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 2 [ANALISTA]: WINDOWS SERVER (AD, GPO) E LINUX AVANÇADO
    // =========================================================================
    {
      id: "ana-winserver-linux",
      subjectId: "especificos_analista",
      cargo: "ANALISTA",
      title: "Administração Windows Server (Active Directory, GPO) e Linux Avançado",
      summary: [
        "Active Directory Domain Services (AD DS): estrutura hierárquica composta por Floresta (Forest — limite de segurança), Árvore (Tree), Domínio (Domain — limite administrativo e de políticas) e Unidades Organizacionais (OU — contêineres usados para organizar usuários/computadores e vincular GPOs). Controlador de Domínio (DC) autentica via Kerberos (porta 88) e consulta diretório via LDAP (porta 389 / LDAPS 636).",
        "GPO (Group Policy Object): políticas de configuração e segurança aplicadas em ordem de precedência LSDOU: 1º Local → 2º Site → 3º Domínio → 4º OU (Unidade Organizacional — a última aplicada prevalece em caso de conflito, salvo opção 'Imposto/Enforced'). Comando para forçar atualização imediata: `gpupdate /force`.",
        "FSMO (Flexible Single Master Operations): 5 papéis mestres do AD — 2 por floresta (Schema Master, Domain Naming Master) e 3 por domínio (PDC Emulator, RID Master, Infrastructure Master).",
        "Administração Linux Avançada: Gerenciamento de serviços com systemd (`systemctl start/stop/restart/enable/status serviço`), análise de logs (`journalctl -u serviço`, `/var/log/syslog`, `/var/log/auth.log`), agendamento de tarefas (`crontab -e`: minuto hora dia_mês mês dia_semana comando), gerenciamento de pacotes (APT no Debian/Ubuntu: `apt update && apt upgrade`; DNF/YUM no RHEL/Rocky) e processos (`kill -9 PID` envia SIGKILL forçado; `kill -15 PID` envia SIGTERM gracioso)."
      ],
      example: {
        statement: "Em um domínio Active Directory, uma GPO configurada no nível de Domínio define tempo de bloqueio de tela em 15 minutos, enquanto outra GPO vinculada à OU 'Financeiro' define 5 minutos (sem bloqueio de herança nem imposição). Qual tempo será aplicado aos usuários da OU 'Financeiro'?",
        solution: "Será aplicado o tempo de 5 minutos. Pela ordem de precedência LSDOU (Local → Site → Domínio → OU), a GPO vinculada à Unidade Organizacional (OU) é processada por último e sobrescreve configurações conflitantes do Domínio."
      },
      flashcards: [
        {
          q: "Qual a ordem de precedência de aplicação das GPOs no Active Directory (regra LSDOU)?",
          a: "1º Local → 2º Site → 3º Domínio → 4º OU (Unidade Organizacional). A política mais específica (OU) sobrescreve as anteriores."
        },
        {
          q: "Qual protocolo padrão de autenticação o Active Directory utiliza e em qual porta TCP/UDP ele opera?",
          a: "Protocolo Kerberos, operando na porta 88 (enquanto o protocolo LDAP de consulta ao diretório opera na porta 389)."
        },
        {
          q: "No Linux, qual a diferença entre `kill -15 PID` (SIGTERM) e `kill -9 PID` (SIGKILL)?",
          a: "`kill -15` (SIGTERM) solicita o encerramento gracioso do processo (permitindo fechar arquivos e liberar recursos). `kill -9` (SIGKILL) força o encerramento imediato pelo kernel sem possibilidade de captura pelo processo."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 3 [ANALISTA]: REDES AVANÇADAS (VLAN/VPN/FIREWALL) E GOVERNANÇA (ITIL/COBIT)
    // =========================================================================
    {
      id: "ana-redes-governanca",
      subjectId: "especificos_analista",
      cargo: "ANALISTA",
      title: "Redes Avançadas (VLAN, VPN, Firewall, Roteamento) e Governança (ITIL v4 / COBIT)",
      summary: [
        "VLAN (Virtual LAN — IEEE 802.1Q): segmenta logicamente uma rede física em múltiplos domínios de broadcast isolados no Switch (Camada 2). Portas Access pertencem a uma única VLAN (ligam estações finais); portas Trunk transportam tráfego de múltiplas VLANs marcadas com tag 802.1Q (ligam switches entre si ou switch a roteador).",
        "Roteamento e NAT: Roteamento Estático (rotas inseridas manualmente pelo administrador) vs. Dinâmico (protocolos OSPF — estado de enlace, RIP — vetor de distância, BGP — roteamento entre sistemas autônomos na Internet). NAT (Network Address Translation) traduz endereços IP privados internos em IP público roteável na Internet.",
        "Firewall, IDS/IPS e VPN: Firewall de Filtragem de Pacotes (stateless), Stateful Inspection (monitora o estado das conexões ativas) e WAF (Web Application Firewall — Camada 7). IDS (Sistema de Detecção de Intrusão — apenas alerta) vs. IPS (Sistema de Prevenção de Intrusão — atua inline e bloqueia o ataque). VPN (Virtual Private Network): cria túnel criptografado sobre rede pública; principais protocolos: IPsec (Camada 3 — Site-to-Site ou Remote Access) e TLS/SSL VPN (OpenVPN, WireGuard).",
        "ITIL v4 (Gerenciamento de Serviços de TI): Foco na cocriação de valor. Componentes do Sistema de Valor de Serviço (SVS): Princípios Orientadores (Foco no valor, Comece onde você está, Progrida iterativamente com feedback, Colabore e promova visibilidade, Pense e trabalhe holisticamente, Mantenha simples e prático, Otimize e automatize), Governança, Cadeia de Valor de Serviço (Planejar, Melhorar, Engajar, Desenho e Transição, Obtenção/Construção, Entrega e Suporte), Práticas e Melhoria Contínua.",
        "COBIT 2019 (Governança e Gestão de TI Corporativa): Distingue claramente Governança (avaliar, dirigir e monitorar — domínio EDM, responsabilidade do Conselho/Alta Direção) de Gestão (planejar, construir, executar e monitorar — domínios APO, BAI, DSS e MEA, responsabilidade da Diretoria Executiva)."
      ],
      example: {
        statement: "Em uma rede com 3 VLANs distintas (VLAN 10 Administrativo, VLAN 20 Legislativo, VLAN 30 Visitantes) configuradas em um switch Layer 2, como um computador da VLAN 10 consegue se comunicar com um servidor na VLAN 20?",
        solution: "Como VLANs isolam domínios de broadcast na Camada 2, a comunicação entre VLANs diferentes (Inter-VLAN Routing) exige obrigatoriamente um dispositivo de Camada 3 (um Roteador — técnica 'Router-on-a-Stick' via porta Trunk 802.1Q — ou um Switch Layer 3)."
      },
      flashcards: [
        {
          q: "Qual padrão IEEE define o encapsulamento/marcação (tagging) de VLANs em links Trunk?",
          a: "Padrão IEEE 802.1Q."
        },
        {
          q: "Qual a diferença fundamental entre IDS e IPS?",
          a: "IDS (Intrusion Detection System) opera de forma passiva monitorando cópias do tráfego e gerando alertas. IPS (Intrusion Prevention System) opera em linha (inline) e bloqueia/descarta pacotes maliciosos automaticamente."
        },
        {
          q: "No COBIT 2019, qual domínio trata exclusivamente da Governança de TI e quais 4 domínios tratam da Gestão de TI?",
          a: "Governança = EDM (Avaliar, Dirigir e Monitorar). Gestão = APO (Alinhar, Planejar e Organizar), BAI (Construir, Adquirir e Implementar), DSS (Entregar, Serviços e Suporte) e MEA (Monitorar, Avaliar e Analisar)."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-ana-raid-01",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      trap: "Achar que RAID 0 oferece redundância/tolerância a falhas.",
      example: "Marcar que RAID 0 tolera a perda de 1 disco.",
      howToAvoid: "O '0' de RAID 0 significa ZERO redundância! Se 1 único disco falhar no RAID 0, todo o arranjo é perdido."
    },
    {
      id: "trap-ana-gpo-01",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      trap: "Inverter a ordem de precedência das GPOs (achando que o Domínio vence a OU).",
      example: "Afirmar que uma GPO de Domínio sobrescreve uma GPO de Unidade Organizacional (OU).",
      howToAvoid: "Lembre-se da sigla LSDOU (Local → Site → Domínio → OU): a última aplicada é sempre a mais específica (OU), que prevalece sobre as anteriores."
    },
    {
      id: "trap-ana-cobit-01",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      trap: "Misturar Governança com Gestão no COBIT 2019.",
      example: "Classificar o domínio DSS (Entregar, Serviços e Suporte) como domínio de Governança.",
      howToAvoid: "No COBIT 2019, Governança é APENAS o domínio EDM (Avaliar, Dirigir e Monitorar). Os outros 4 (APO, BAI, DSS, MEA) são domínios de Gestão."
    }
  ],

  questions: [
    // --- 10 QUESTÕES [ANALISTA]: SERVIDORES, VIRTUALIZAÇÃO, CLOUD E RAID ---
    {
      id: "q-ana-srv-01",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Um analista de infraestrutura precisa configurar um servidor com 4 discos rígidos de 1 TB cada, garantindo tolerância à falha simultânea de até 2 discos sem perda de dados. Qual nível de RAID atende a esse requisito?",
      options: [
        "RAID 0",
        "RAID 1",
        "RAID 5",
        "RAID 6",
        "RAID 0+1 com 2 discos"
      ],
      answerIndex: 3,
      explanations: [
        "Errada: RAID 0 não possui tolerância a falhas.",
        "Errada: RAID 1 espelha pares, mas não garante falha arbitrária de quaisquer 2 discos em um conjunto de 4 sem perda.",
        "Errada: RAID 5 possui paridade simples e tolera a falha de apenas 1 disco.",
        "Correta: RAID 6 utiliza paridade dupla distribuída, exigindo no mínimo 4 discos e suportando a falha simultânea de até 2 discos quaisquer.",
        "Errada: RAID 0+1 exige no mínimo 4 discos."
      ]
    },
    {
      id: "q-ana-srv-02",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No modelo de computação em nuvem em que o provedor gerencia toda a infraestrutura física, virtualização, sistema operacional e ambiente de execução (runtime), cabendo à equipe de TI da Câmara Municipal apenas implantar o código da aplicação e gerenciar seus dados, tem-se:",
      options: [
        "IaaS (Infrastructure as a Service).",
        "PaaS (Platform as a Service).",
        "SaaS (Software as a Service).",
        "DaaS (Desktop as a Service).",
        "Bare-Metal On-Premises."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: em IaaS, o cliente gerencia o sistema operacional, middleware e runtime.",
        "Correta: PaaS fornece a plataforma pronta para desenvolvimento/deploy de aplicações sem que o cliente precise administrar SO ou patches de servidor.",
        "Errada: em SaaS, o software já é entregue pronto para o usuário final.",
        "Errada: refere-se a desktops virtuais.",
        "Errada: infraestrutura local física."
      ]
    },
    {
      id: "q-ana-srv-03",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual das soluções abaixo representa um Hypervisor do Tipo 1 (Bare-Metal), instalado diretamente sobre o hardware do servidor físico?",
      options: [
        "Oracle VM VirtualBox.",
        "VMware Workstation Player.",
        "VMware ESXi.",
        "Parallels Desktop.",
        "QEMU em modo usuário."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: VirtualBox é Hypervisor Tipo 2 (roda sobre Windows/Linux/macOS).",
        "Errada: VMware Workstation é Tipo 2.",
        "Correta: VMware ESXi (assim como Microsoft Hyper-V Server e KVM) é um Hypervisor Tipo 1 Bare-Metal voltado a servidores.",
        "Errada: Tipo 2.",
        "Errada: Tipo 2."
      ]
    },
    {
      id: "q-ana-srv-04",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre armazenamento corporativo, uma arquitetura SAN (Storage Area Network) diferencia-se de um NAS (Network Attached Storage) principalmente porque a SAN:",
      options: [
        "Opera exclusivamente via protocolo HTTP e FTP.",
        "Fornece acesso em nível de bloco (block-level) por meio de rede dedicada de alta velocidade (como Fibre Channel ou iSCSI).",
        "Não permite que servidores instalem sistemas operacionais sobre seus volumes.",
        "Utiliza apenas cabos coaxiais de baixa velocidade.",
        "É restrita a arquivos de mídia domésticos."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: protocolos incorretos.",
        "Correta: a SAN expõe LUNs em nível de bloco para os servidores (que enxergam como discos locais), enquanto o NAS compartilha sistemas de arquivos (SMB/NFS) na rede LAN.",
        "Errada: servidores podem inclusive dar boot via SAN.",
        "Errada: usa fibra óptica (Fibre Channel) ou Ethernet de alta velocidade (iSCSI).",
        "Errada: solução corporativa."
      ]
    },
    {
      id: "q-ana-srv-05",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em comparação com Máquinas Virtuais (VMs) tradicionais, os Containers (como Docker) apresentam menor consumo de recursos e inicialização quase instantânea porque:",
      options: [
        "Emulam uma BIOS completa e um kernel separado para cada container.",
        "Compartilham o mesmo kernel do sistema operacional hospedeiro, isolando apenas processos, sistema de arquivos e rede em espaço de usuário.",
        "Não utilizam isolamento de processos nem namespaces.",
        "Exigem um hypervisor Tipo 2 obrigatório para cada imagem.",
        "Armazenam dados apenas na memória cache L1 da CPU."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: isso descreve máquinas virtuais completas.",
        "Correta: containers utilizam recursos do kernel Linux/Windows hospedeiro (namespaces e cgroups) sem virtualizar hardware completo.",
        "Errada: utilizam namespaces e cgroups para isolamento.",
        "Errada: não exigem hypervisor Tipo 2.",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-srv-06",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma organização mantém seus bancos de dados sigilosos em servidores locais (on-premises) e utiliza recursos elásticos da AWS para absorver picos de acesso em seu portal público, integrando ambos os ambientes. Esse modelo de implantação em nuvem é denominado:",
      options: [
        "Nuvem Comunitária.",
        "Nuvem Híbrida.",
        "Nuvem Exclusivamente Pública.",
        "SaaS Privado.",
        "Edge Computing Isolado."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: nuvem comunitária é compartilhada por organizações com interesses comuns.",
        "Correta: Nuvem Híbrida combina nuvem privada (ou on-premises) com nuvem pública interconectadas.",
        "Errada: há infraestrutura privada integrada.",
        "Errada: termo impreciso.",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-srv-07",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em um arranjo RAID 1 composto por dois discos de 4 TB cada, a capacidade útil disponível para gravação de dados será de:",
      options: [
        "2 TB",
        "4 TB",
        "6 TB",
        "8 TB",
        "1 TB"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: seria metade de um disco.",
        "Correta: no RAID 1 (espelhamento/mirroring), os dados são gravados identicamente em ambos os discos, resultando em 50% da capacidade bruta total = 4 TB.",
        "Errada: incorreto.",
        "Errada: 8 TB seria RAID 0 (sem redundância).",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-srv-08",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A característica essencial da Computação em Nuvem que permite aumentar ou diminuir automaticamente recursos computacionais (CPU, memória, instâncias) conforme a demanda de tráfego varia é chamada de:",
      options: [
        "Elasticidade rápida.",
        "Acoplamento estático.",
        "Virtualização monolítica.",
        "Provisionamento manual fixo.",
        "Latência determinística."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Elasticidade rápida (Rapid Elasticity) é uma das 5 características essenciais definidas pelo NIST para Cloud Computing.",
        "Errada: incorreto.",
        "Errada: incorreto.",
        "Errada: na nuvem o provisionamento é sob demanda (on-demand self-service).",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-srv-09",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual protocolo de armazenamento em rede permite encapsular comandos SCSI dentro de pacotes TCP/IP, possibilitando montar uma SAN sobre infraestrutura Ethernet padrão?",
      options: [
        "iSCSI",
        "SMTP",
        "POP3",
        "Telnet",
        "SNMP"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: iSCSI (Internet Small Computer Systems Interface) transporta comandos de bloco SCSI sobre redes IP/Ethernet.",
        "Errada: protocolo de envio de e-mail.",
        "Errada: protocolo de recebimento de e-mail.",
        "Errada: acesso remoto não criptografado.",
        "Errada: gerenciamento de rede."
      ]
    },
    {
      id: "q-ana-srv-10",
      subjectId: "especificos_analista",
      topicId: "ana-servidores-cloud-raid",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em ambientes virtualizados, o recurso que captura o estado exato (disco, memória e configurações) de uma máquina virtual em um determinado instante, permitindo reverter rapidamente caso uma atualização falhe, é denominado:",
      options: [
        "Snapshot.",
        "Defrag.",
        "Sysprep.",
        "Overclock.",
        "Partitioning."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Snapshot preserva o ponto no tempo da VM (não deve substituir backup definitivo de longo prazo, mas é ideal antes de atualizações).",
        "Errada: desfragmentação de disco.",
        "Errada: preparação de imagem do Windows.",
        "Errada: aumento de frequência de clock.",
        "Errada: particionamento de disco."
      ]
    },

    // --- 10 QUESTÕES [ANALISTA]: WINDOWS SERVER (AD, GPO) E LINUX AVANÇADO ---
    {
      id: "q-ana-win-01",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "No Active Directory do Windows Server, qual é a ordem padrão de processamento e precedência das Objetos de Política de Grupo (GPOs), da primeira a ser aplicada até a última (que prevalece em caso de conflito, sem imposição)?",
      options: [
        "OU → Domínio → Site → Local.",
        "Local → Site → Domínio → OU.",
        "Site → Local → OU → Domínio.",
        "Domínio → OU → Local → Site.",
        "Local → Domínio → OU → Site."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: ordem invertida.",
        "Correta: regra LSDOU (Local → Site → Domínio → Unidade Organizacional); a última aplicada (OU) sobrescreve as anteriores.",
        "Errada: ordem incorreta.",
        "Errada: ordem incorreta.",
        "Errada: ordem incorreta."
      ]
    },
    {
      id: "q-ana-win-02",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual comando deve ser executado no Prompt de Comando de uma estação Windows ingressada no domínio para forçar a atualização imediata das políticas de grupo (GPOs) de usuário e computador sem aguardar o intervalo automático?",
      options: [
        "gpresult /r",
        "gpupdate /force",
        "ipconfig /renew",
        "netdom verify",
        "dcpromo /force"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: `gpresult` exibe o conjunto resultante de políticas aplicadas, mas não força atualização.",
        "Correta: `gpupdate /force` reaplica imediatamente todas as GPOs.",
        "Errada: renova concessão DHCP.",
        "Errada: verifica relação de confiança.",
        "Errada: comando legado de promoção de controlador de domínio."
      ]
    },
    {
      id: "q-ana-win-03",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Em distribuições Linux modernas que utilizam `systemd`, qual comando habilita o serviço `nginx` para iniciar automaticamente durante o boot do sistema operacional?",
      options: [
        "systemctl start nginx",
        "systemctl enable nginx",
        "systemctl status nginx",
        "service nginx reload",
        "journalctl -u nginx"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: `start` apenas inicia o serviço na sessão atual, sem ativar no boot.",
        "Correta: `systemctl enable nginx` cria os links simbólicos necessários para inicialização automática no boot (e `enable --now` já inicia imediatamente).",
        "Errada: apenas exibe o status.",
        "Errada: recarrega arquivos de configuração.",
        "Errada: exibe logs do serviço."
      ]
    },
    {
      id: "q-ana-win-04",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No agendador de tarefas `cron` do Linux, a linha de configuração `30 2 * * 1-5 /usr/local/bin/backup.sh` executará o script:",
      options: [
        "A cada 30 minutos, 2 vezes por dia, todos os dias.",
        "Às 02h30 da manhã, de segunda a sexta-feira.",
        "Às 02h30 da manhã, apenas nos dias 1 e 5 de cada mês.",
        "Às 30 minutos após cada hora, apenas em fevereiro.",
        "Todos os sábados e domingos às 02h30."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: o primeiro campo é o minuto exato (30), não intervalo (*/30).",
        "Correta: campos do cron: Minuto (30) | Hora (2) | Dia do Mês (*) | Mês (*) | Dia da Semana (1-5 = segunda a sexta).",
        "Errada: o 5º campo representa dia da semana (0/7=domingo, 1=segunda ... 5=sexta).",
        "Errada: o 2º campo é hora (2h).",
        "Errada: fim de semana seria 0,6 ou 6-7."
      ]
    },
    {
      id: "q-ana-win-05",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No Active Directory Domain Services (AD DS), qual dos papéis mestres de operação única (FSMO) atua como fonte autoritativa de horário para todo o domínio e processa alterações urgentes de senha?",
      options: [
        "Schema Master.",
        "Domain Naming Master.",
        "PDC Emulator (Emulador de PDC).",
        "RID Master.",
        "Infrastructure Master."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: controla alterações no esquema de classes/atributos da floresta.",
        "Errada: controla adição/remoção de domínios na floresta.",
        "Correta: o PDC Emulator sincroniza o relógio (NTP) do domínio (essencial para o Kerberos) e centraliza replicação urgente de senhas e bloqueios de conta.",
        "Errada: distribui blocos de identificadores relativos (RIDs) aos DCs.",
        "Errada: atualiza referências de objetos entre domínios."
      ]
    },
    {
      id: "q-ana-win-06",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No DNS (Domain Name System), qual tipo de registro associa um nome de host (FQDN) diretamente a um endereço IPv4 de 32 bits?",
      options: [
        "Registro A.",
        "Registro AAAA.",
        "Registro MX.",
        "Registro PTR.",
        "Registro CNAME."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Registro A (Address) mapeia nome → IPv4.",
        "Errada: AAAA mapeia nome → IPv6 (128 bits).",
        "Errada: MX (Mail Exchanger) aponta para servidores de e-mail.",
        "Errada: PTR realiza resolução reversa (IP → nome).",
        "Errada: CNAME cria um apelido (alias) apontando para outro nome canônico."
      ]
    },
    {
      id: "q-ana-win-07",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um administrador Linux precisa localizar todas as linhas que contêm a palavra 'ERROR' (ignorando maiúsculas/minúsculas) dentro do arquivo `/var/log/syslog`. Qual comando executa essa tarefa corretamente?",
      options: [
        "grep -i \"ERROR\" /var/log/syslog",
        "find /var/log/syslog -name ERROR",
        "chmod -i ERROR /var/log/syslog",
        "cat -r ERROR /var/log/syslog",
        "ls -i ERROR /var/log/syslog"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: `grep` filtra padrões de texto dentro de arquivos, e a flag `-i` torna a busca case-insensitive.",
        "Errada: `find` busca arquivos por nome/atributos na árvore de diretórios.",
        "Errada: `chmod` altera permissões.",
        "Errada: `cat` exibe conteúdo completo sem filtro.",
        "Errada: `ls` lista diretórios."
      ]
    },
    {
      id: "q-ana-win-08",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No Active Directory, qual contêiner lógico é utilizado para agrupar usuários, grupos e computadores dentro de um domínio com o objetivo principal de delegar controle administrativo e vincular Políticas de Grupo (GPOs)?",
      options: [
        "Unidade Organizacional (OU).",
        "Sub-rede IPv6.",
        "Tabela de Roteamento.",
        "Zona Reversa DNS.",
        "Partition Table GPT."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: Unidades Organizacionais (OUs) estruturam hierarquicamente os objetos dentro de um domínio para aplicação granular de GPOs e delegação.",
        "Errada: conceito de rede.",
        "Errada: conceito de rede.",
        "Errada: conceito de DNS.",
        "Errada: particionamento de disco."
      ]
    },
    {
      id: "q-ana-win-09",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No Linux, qual arquivo armazena as informações básicas das contas de usuários locais (nome de login, UID, GID, diretório home e shell padrão), sendo legível por todos os usuários do sistema?",
      options: [
        "/etc/shadow",
        "/etc/passwd",
        "/etc/fstab",
        "/etc/resolv.conf",
        "/etc/hosts"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: `/etc/shadow` guarda os hashes criptografados das senhas e é restrito ao root.",
        "Correta: `/etc/passwd` contém os metadados das contas de usuários (sem as senhas reais).",
        "Errada: `/etc/fstab` define a montagem automática de sistemas de arquivos.",
        "Errada: `/etc/resolv.conf` define servidores DNS.",
        "Errada: `/etc/hosts` mapeia nomes locais estáticos para IPs."
      ]
    },
    {
      id: "q-ana-win-10",
      subjectId: "especificos_analista",
      topicId: "ana-winserver-linux",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual registro DNS é utilizado para resolução reversa (converter um endereço IP em um nome de domínio)?",
      options: [
        "PTR",
        "TXT",
        "SRV",
        "SOA",
        "NS"
      ],
      answerIndex: 0,
      explanations: [
        "Correta: PTR (Pointer) realiza o mapeamento reverso IP → Nome na zona `in-addr.arpa` (IPv4) ou `ip6.arpa` (IPv6).",
        "Errada: TXT armazena textos arbitrários (SPF, DKIM, validações).",
        "Errada: SRV localiza serviços específicos (como controladores AD).",
        "Errada: SOA (Start of Authority) guarda informações administrativas da zona.",
        "Errada: NS indica os servidores de nomes autoritativos."
      ]
    },

    // --- 10 QUESTÕES [ANALISTA]: REDES AVANÇADAS (VLAN/VPN/FIREWALL) E GOVERNANÇA ---
    {
      id: "q-ana-gov-01",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "No framework COBIT 2019, os objetivos de governança e gestão são organizados em cinco domínios. Qual domínio pertence exclusivamente à GOVERNANÇA de TI (sob responsabilidade do Conselho/Alta Direção)?",
      options: [
        "APO (Alinhar, Planejar e Organizar).",
        "BAI (Construir, Adquirir e Implementar).",
        "EDM (Avaliar, Dirigir e Monitorar).",
        "DSS (Entregar, Serviços e Suporte).",
        "MEA (Monitorar, Avaliar e Analisar)."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: APO é domínio de Gestão.",
        "Errada: BAI é domínio de Gestão.",
        "Correta: EDM (Evaluate, Direct and Monitor) é o único domínio de Governança no COBIT 2019.",
        "Errada: DSS é domínio de Gestão.",
        "Errada: MEA é domínio de Gestão."
      ]
    },
    {
      id: "q-ana-gov-02",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Para interligar dois switches gerenciáveis permitindo que o tráfego de múltiplas VLANs (VLAN 10, VLAN 20 e VLAN 30) atravesse um único enlace físico mantendo a identificação de cada rede virtual, a porta de interconexão deve ser configurada em modo:",
      options: [
        "Access, utilizando o padrão IEEE 802.1X.",
        "Trunk, utilizando encapsulamento/tagging IEEE 802.1Q.",
        "Half-Duplex sem tag.",
        "PortFast isolado.",
        "Loopback estático."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: porta Access pertence a uma única VLAN e 802.1X é controle de acesso baseado em porta.",
        "Correta: portas Trunk transportam múltiplas VLANs simultaneamente inserindo um cabeçalho de 4 bytes (tag VLAN ID) definido pelo padrão IEEE 802.1Q.",
        "Errada: incorreto.",
        "Errada: PortFast acelera convergência STP em portas de acesso.",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-gov-03",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Uma solução de segurança instalada em linha (inline) no perímetro da rede, capaz de inspecionar pacotes em tempo real, detectar assinaturas de ataques e bloquear automaticamente o tráfego malicioso antes que atinja os servidores internos, denomina-se:",
      options: [
        "IDS passivo.",
        "IPS (Intrusion Prevention System).",
        "Servidor DHCP.",
        "Switch não gerenciável.",
        "Repetidor óptico."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: IDS apenas detecta e alerta, sem bloquear o fluxo.",
        "Correta: o IPS atua inline e toma ações ativas de bloqueio/descarte contra intrusões.",
        "Errada: distribui endereços IP.",
        "Errada: encaminha quadros Ethernet sem inspeção de segurança.",
        "Errada: regenera sinal físico."
      ]
    },
    {
      id: "q-ana-gov-04",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na arquitetura ITIL v4, qual é o propósito da prática de 'Gerenciamento de Mudanças' (atualmente denominada Habilitação de Mudança / Change Enablement)?",
      options: [
        "Restaurar o serviço o mais rápido possível após uma queda não planejada.",
        "Maximizar o número de mudanças bem-sucedidas de serviços e produtos, garantindo que os riscos sejam devidamente avaliados, autorizando as mudanças e gerenciando o cronograma.",
        "Registrar apenas reclamações de usuários finais sobre impressoras.",
        "Substituir todos os servidores físicos a cada seis meses.",
        "Eliminar a necessidade de testes antes da implantação em produção."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: isso é Gerenciamento de Incidentes.",
        "Correta: definição oficial do propósito de Change Enablement no ITIL v4.",
        "Errada: incorreto.",
        "Errada: incorreto.",
        "Errada: incorreto."
      ]
    },
    {
      id: "q-ana-gov-05",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual protocolo de roteamento dinâmico interno (IGP) utiliza o algoritmo de Estado de Enlace (Link-State / Dijkstra) e organiza a rede em áreas (como a Área 0 ou Backbone)?",
      options: [
        "RIPv1",
        "OSPF",
        "BGP",
        "ARP",
        "ICMP"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: RIP utiliza Vetor de Distância (contagem de saltos).",
        "Correta: OSPF (Open Shortest Path First) é protocolo Link-State hierárquico baseado em áreas.",
        "Errada: BGP é protocolo externo (EGP / Path-Vector) utilizado entre Sistemas Autônomos (AS) na Internet.",
        "Errada: resolução IP → MAC.",
        "Errada: controle e diagnóstico."
      ]
    },
    {
      id: "q-ana-gov-06",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual mecanismo de rede traduz múltiplos endereços IP privados de uma rede local interna em um único endereço IP público válido para acesso à Internet, diferenciando as sessões simultâneas pelas portas TCP/UDP?",
      options: [
        "PAT / NAT Overload (NAPT).",
        "VLAN Trunking.",
        "Spanning Tree Protocol (STP).",
        "DNS Round Robin.",
        "RAID 5."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: PAT (Port Address Translation) ou NAT Overload mapeia vários IPs privados para um único IP público usando portas de origem distintas.",
        "Errada: segmentação de camada 2.",
        "Errada: evita loops em redes comutadas (camada 2).",
        "Errada: balanceamento de carga via DNS.",
        "Errada: arranjo de discos."
      ]
    },
    {
      id: "q-ana-gov-07",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Para interligar de forma segura e criptografada a sede da Câmara Municipal de Osasco a um anexo externo através da Internet pública, operando na camada de Rede (Camada 3), utiliza-se tipicamente uma VPN Site-to-Site baseada na suíte de protocolos:",
      options: [
        "IPsec (AH / ESP / IKE).",
        "Telnet.",
        "FTP ativo.",
        "SNMPv1.",
        "HTTP/1.1."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: IPsec (Internet Protocol Security) provê autenticação, integridade e confidencialidade diretamente na camada IP (Camada 3).",
        "Errada: texto claro sem criptografia.",
        "Errada: transferência de arquivos sem criptografia.",
        "Errada: gerenciamento sem criptografia.",
        "Errada: web sem criptografia."
      ]
    },
    {
      id: "q-ana-gov-08",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual protocolo da camada de Enlace evita loops de comutação (broadcast storms) em topologias redundantes com múltiplos switches interligados, bloqueando logicamente portas redundantes até que ocorra falha no caminho principal?",
      options: [
        "STP (Spanning Tree Protocol — IEEE 802.1D).",
        "DHCP.",
        "OSPF.",
        "SMTP.",
        "LDAP."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: o STP (e sua evolução RSTP — 802.1w) elege uma Root Bridge e coloca portas redundantes em estado Blocking para eliminar loops de Camada 2.",
        "Errada: camada de Aplicação.",
        "Errada: roteamento de Camada 3.",
        "Errada: e-mail.",
        "Errada: diretório."
      ]
    },
    {
      id: "q-ana-gov-09",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual dos itens abaixo é um dos sete Princípios Orientadores do ITIL v4?",
      options: [
        "Foco no valor.",
        "Documentação rígida acima da entrega.",
        "Isolamento entre equipes técnicas e usuários.",
        "Automatizar processos caóticos sem otimizá-los antes.",
        "Ignorar o estado atual e recomeçar sempre do zero."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: 'Foco no valor' (Focus on value) é o primeiro princípio orientador do ITIL v4.",
        "Errada: contraria 'Mantenha simples e prático'.",
        "Errada: contraria 'Colabore e promova visibilidade'.",
        "Errada: contraria 'Otimize e automatize' (deve-se otimizar antes de automatizar).",
        "Errada: contraria 'Comece onde você está'."
      ]
    },
    {
      id: "q-ana-gov-10",
      subjectId: "especificos_analista",
      topicId: "ana-redes-governanca",
      cargo: "ANALISTA",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um firewall que não apenas verifica endereços IP e portas de origem/destino de cada pacote isoladamente, mas também mantém em memória uma tabela com o estado das conexões ativas (permitindo automaticamente pacotes de retorno pertencentes a uma sessão legítima já estabelecida), é classificado como:",
      options: [
        "Stateless Packet Filter.",
        "Stateful Inspection Firewall.",
        "Hub de Camada 1.",
        "Proxy reverso sem estado.",
        "Switch não gerenciável."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: Stateless inspeciona cada pacote isoladamente sem guardar contexto da sessão.",
        "Correta: Stateful Inspection rastreia o estado das conexões (SYN, ESTABLISHED, etc.) na state table.",
        "Errada: equipamento de camada física.",
        "Errada: sem estado.",
        "Errada: camada 2."
      ]
    }
  ]
});