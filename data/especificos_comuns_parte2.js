window.OSASCO_DB.registerModule({
  topics: [
    // =========================================================================
    // TÓPICO 4: REDES DE COMPUTADORES, OSI/TCP-IP, SEGURANÇA E LGPD
    // =========================================================================
    {
      id: "esp-redes-seguranca-lgpd",
      subjectId: "especificos_comuns",
      cargo: "AMBOS",
      title: "Redes de Computadores (OSI/TCP-IP), Protocolos, Segurança da Informação e LGPD",
      summary: [
        "Modelo OSI (7 camadas — APSTNDF): 7. Aplicação, 6. Apresentação, 5. Sessão, 4. Transporte (TCP/UDP — Segmentos), 3. Rede (IP, ICMP, Roteadores — Pacotes), 2. Enlace (MAC Address, Switch, Ethernet/Wi-Fi — Quadros), 1. Física (Cabos UTP/Fibra, Hub, Sinais elétricos/ópticos — Bits).",
        "Arquitetura TCP/IP (4 camadas): Aplicação (HTTP/80, HTTPS/443, FTP/20-21, SSH/22, Telnet/23, SMTP/25, DNS/53, DHCP/67-68, POP3/110, IMAP/143, RDP/3389), Transporte (TCP = orientado à conexão, confiável, controle de fluxo; UDP = não orientado, sem handshake, baixa latência), Internet (IPv4 32 bits, IPv6 128 bits, NAT, ICMP) e Acesso à Rede.",
        "Endereçamento IPv4 e Sub-redes: Classes privadas (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 (172.16 a 172.31) e 192.168.0.0/16. Loopback: 127.0.0.0/8 (127.0.0.1). Cálculo de hosts válidos na sub-rede: 2ʰ - 2 (onde h = bits de host; desconta-se endereço de rede e broadcast). Ex: /24 tem 8 bits de host → 2⁸ - 2 = 254 hosts.",
        "Segurança da Informação (Pilares CID + Autenticidade e Não Repúdio): Confidencialidade (acesso apenas a autorizados — criptografia), Integridade (dado não alterado indevidamente — hash SHA-256), Disponibilidade (acesso garantido quando necessário — redundância/backup), Autenticidade (identidade comprovada) e Não Repúdio/Irretratabilidade (autor não pode negar autoria — assinatura digital).",
        "Criptografia e Malwares: Simétrica (mesma chave para cifrar e decifrar — AES, rápida) vs. Assimétrica (par de chaves: Pública e Privada — RSA; para confidencialidade cifra-se com a Pública do destinatário; para Assinatura Digital cifra-se o hash com a Privada do remetente). Malwares: Ransomware (sequestra dados com criptografia e exige resgate), Phishing (engenharia social por e-mail/site falso), Trojan/Cavalo de Troia (parece legítimo, abre backdoor), Worm (autorreplicante pela rede sem precisar de hospedeiro), Spyware/Keylogger.",
        "LGPD (Lei 13.709/2018): Dado Pessoal (identifica ou torna identificável pessoa natural) vs. Dado Pessoal Sensível (origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico). Papéis: Titular (dono dos dados), Controlador (toma as decisões sobre o tratamento), Operador (realiza o tratamento em nome do controlador) e Encarregado/DPO (canal de comunicação entre controlador, titulares e ANPD)."
      ],
      example: {
        statement: "Uma rede corporativa recebeu o bloco 192.168.10.0/26. Quantos endereços IP válidos podem ser atribuídos a hosts (computadores/impressoras) nessa sub-rede?",
        solution: "Um endereço IPv4 tem 32 bits. Com máscara /26, sobram h = 32 - 26 = 6 bits para host.\nFórmula de hosts válidos: 2ʰ - 2 = 2⁶ - 2 = 64 - 2 = 62 hosts válidos (192.168.10.1 a 192.168.10.62; .0 é rede e .63 é broadcast)."
      },
      flashcards: [
        {
          q: "Quais portas padrão correspondem a: SSH, DNS, HTTP, HTTPS, SMTP e RDP?",
          a: "SSH = 22 | DNS = 53 | HTTP = 80 | HTTPS = 443 | SMTP = 25 (ou 587) | RDP = 3389."
        },
        {
          q: "Na Assinatura Digital (criptografia assimétrica), qual chave o remetente usa para assinar e qual chave o destinatário usa para verificar?",
          a: "O remetente assina (cifra o hash) com sua própria CHAVE PRIVADA. Qualquer destinatário verifica a assinatura usando a CHAVE PÚBLICA do remetente."
        },
        {
          q: "Na LGPD, quem é o Controlador, quem é o Operador e quem é o Encarregado (DPO)?",
          a: "Controlador: decide sobre o tratamento dos dados. Operador: executa o tratamento em nome do controlador. Encarregado (DPO): canal de comunicação entre controlador, titulares e ANPD."
        }
      ]
    },

    // =========================================================================
    // TÓPICO 5: SUPORTE TÉCNICO, SO, HARDWARE E DOCUMENTAÇÃO TÉCNICA
    // =========================================================================
    {
      id: "esp-suporte-so-hardware",
      subjectId: "especificos_comuns",
      cargo: "AMBOS",
      title: "Suporte Técnico, Sistemas Operacionais (Windows/Linux), Hardware e Documentação",
      summary: [
        "Arquitetura de Hardware: CPU (ULA = cálculos lógicos/aritméticos; UC = decodifica e controla instruções; Registradores = memória mais rápida e interna ao processador). Hierarquia de Memória (da mais rápida/cara para a mais lenta/barata): Registradores → Cache (L1, L2, L3) → Memória Principal (RAM - volátil) → Armazenamento Secundário (SSD NVMe/SATA, HDD - não volátil).",
        "Manutenção Preventiva vs. Corretiva e BIOS/UEFI: Preventiva evita falhas (limpeza interna, troca de pasta térmica, monitoramento S.M.A.R.T., atualizações); Corretiva restaura equipamento já inoperante. POST (Power-On Self-Test): autoteste inicial de hardware executado pelo firmware (BIOS/UEFI) ao ligar o computador; bipes de erro indicam falha de RAM, vídeo, etc.",
        "Sistemas Operacionais (Windows e Linux): Gerenciamento de Processos, Memória Virtual (paginação/swap), Sistemas de Arquivos (Windows: NTFS suporta permissões ACL, criptografia EFS e arquivos maiores que 4 GB; FAT32 limita arquivos a 4 GB; Linux: ext4, XFS). Comandos Linux essenciais: ls (listar), cd (mudar diretório), pwd (caminho atual), cp (copiar), mv (mover/renomear), rm (remover), mkdir (criar pasta), chmod (permissões r=4, w=2, x=1), chown (dono), ps/top/htop (processos), grep (buscar texto), df -h (espaço em disco).",
        "Ferramentas de Diagnóstico de Rede (Windows/Linux): ping (testa conectividade via ICMP), tracert / traceroute (rastreia saltos/roteadores até o destino), ipconfig / ip addr (exibe configuração IP/MAC/Gateway), nslookup / dig (consulta resolução de nomes DNS), netstat / ss (exibe conexões ativas e portas em escuta).",
        "Gestão de Suporte (ITIL v4) e Documentação Técnica: Incidente (interrupção não planejada ou queda na qualidade de um serviço — foco em restaurar rápido a operação) vs. Problema (causa raiz de um ou mais incidentes). Níveis de Suporte: N1 (Service Desk — triagem, registro, primeiro atendimento), N2 (suporte técnico especializado/presencial), N3 (engenharia, desenvolvedores, fornecedores). Tipos de Backup: Completo/Full (copia tudo, restauração mais rápida), Incremental (copia apenas o alterado desde o último backup de qualquer tipo — mais rápido para gravar, exige o Full + todos os incrementais para restaurar) e Diferencial (copia tudo alterado desde o último Full — exige apenas o Full + último diferencial para restaurar)."
      ],
      example: {
        statement: "No Linux, um administrador executou `chmod 750 deploy.sh`. Quais permissões foram atribuídas ao Dono (User), ao Grupo (Group) e aos Outros (Others)?",
        solution: "Cada dígito octal soma: Leitura (r = 4) + Escrita (w = 2) + Execução (x = 1).\n• Dono = 7 (4 + 2 + 1) → rwx (leitura, escrita e execução).\n• Grupo = 5 (4 + 0 + 1) → r-x (leitura e execução).\n• Outros = 0 (0 + 0 + 0) → --- (nenhuma permissão)."
      },
      flashcards: [
        {
          q: "Qual a diferença entre Backup Incremental e Backup Diferencial na hora de restaurar os dados?",
          a: "Incremental exige o último Backup Completo + TODOS os incrementais subsequentes na ordem. Diferencial exige apenas o último Backup Completo + o ÚLTIMO backup diferencial."
        },
        {
          q: "Na gestão de serviços de TI (ITIL), qual a diferença entre Incidente e Problema?",
          a: "Incidente é a interrupção não planejada de um serviço (ex: servidor caiu agora). Problema é a causa raiz subjacente a um ou mais incidentes (ex: vazamento de memória no serviço que derruba o servidor)."
        },
        {
          q: "Qual a principal limitação do sistema de arquivos FAT32 em comparação ao NTFS?",
          a: "O FAT32 não suporta arquivos individuais maiores que 4 GB e não possui controle nativo de permissões de segurança (ACLs) nem journaling."
        }
      ]
    }
  ],

  traps: [
    {
      id: "trap-esp-rede-01",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      trap: "Inverter as chaves na Assinatura Digital vs. Criptografia para Confidencialidade.",
      example: "Afirmar que na assinatura digital o remetente assina com a chave pública do destinatário.",
      howToAvoid: "Assinatura = só você pode assinar por você → usa a SUA Chave Privada. Sigilo/Confidencialidade = só o destinatário pode abrir → cifra com a Chave Pública DELE."
    },
    {
      id: "trap-esp-rede-02",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      trap: "Esquecer de subtrair 2 (-2) ao calcular a quantidade de hosts válidos de uma sub-rede IPv4.",
      example: "Responder que uma rede /24 possui 256 endereços válidos para dispositivos.",
      howToAvoid: "2⁸ = 256 endereços totais, mas o primeiro é o Endereço de Rede e o último é o Broadcast. Hosts válidos = 2ʰ - 2 = 254."
    },
    {
      id: "trap-esp-sup-01",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      trap: "Confundir Backup Incremental com Diferencial.",
      example: "Dizer que o backup diferencial exige todos os backups da semana para restauração.",
      howToAvoid: "Diferencial acumula tudo desde o último Full (só precisa de 2 fitas/arquivos para restaurar: Full + último Diferencial). Incremental só pega o delta desde o backup anterior (precisa de toda a cadeia)."
    }
  ],

  questions: [
    // --- 10 QUESTÕES: REDES, OSI/TCP-IP, SEGURANÇA E LGPD ---
    {
      id: "q-esp-rede-01",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No modelo de referência OSI, em qual camada operam, respectivamente, um Switch Ethernet tradicional (camada 2) e um Roteador IP?",
      options: [
        "Física e Enlace.",
        "Enlace e Rede.",
        "Rede e Transporte.",
        "Enlace e Transporte.",
        "Sessão e Aplicação."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: na camada Física operam cabos, conectores, repetidores e hubs.",
        "Correta: Switches Ethernet encaminham quadros baseados em endereço MAC na camada de Enlace (Camada 2); Roteadores encaminham pacotes baseados em endereço IP na camada de Rede (Camada 3).",
        "Errada: Transporte é a camada 4 (TCP/UDP).",
        "Errada: Roteador atua na camada 3 (Rede).",
        "Errada: camadas superiores."
      ]
    },
    {
      id: "q-esp-rede-02",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Uma sub-rede IPv4 utiliza a máscara de rede `255.255.255.240` (notação CIDR `/28`). Qual é a quantidade máxima de endereços IP válidos que podem ser atribuídos a hosts nessa sub-rede?",
      options: [
        "12",
        "14",
        "16",
        "30",
        "62"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: cálculo incorreto.",
        "Correta: Em /28, restam 32 - 28 = 4 bits para host. Hosts válidos = 2⁴ - 2 = 16 - 2 = 14 endereços IP.",
        "Errada: 16 é o total de endereços do bloco, sem descontar o endereço de rede e o de broadcast.",
        "Errada: 30 corresponde a uma máscara /27 (2⁵ - 2).",
        "Errada: 62 corresponde a uma máscara /26 (2⁶ - 2)."
      ]
    },
    {
      id: "q-esp-rede-03",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Para garantir a AUTENTICIDADE e o NÃO REPÚDIO de um documento eletrônico enviado por meio de assinatura digital com criptografia assimétrica, o remetente deve:",
      options: [
        "Cifrar o resumo (hash) do documento utilizando a chave pública do destinatário.",
        "Cifrar o resumo (hash) do documento utilizando a sua própria chave privada.",
        "Cifrar todo o documento com uma chave simétrica compartilhada via e-mail.",
        "Utilizar apenas o protocolo HTTP sem TLS.",
        "Compartilhar sua chave privada com o destinatário para validação."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: usar a chave pública do destinatário garante confidencialidade, não assinatura/autenticidade.",
        "Correta: a assinatura digital é gerada cifrando o hash do documento com a chave privada do remetente; o destinatário valida usando a chave pública do remetente.",
        "Errada: criptografia simétrica não garante não repúdio.",
        "Errada: HTTP não oferece segurança criptográfica.",
        "Errada: a chave privada jamais deve ser compartilhada."
      ]
    },
    {
      id: "q-esp-rede-04",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual protocolo da camada de Aplicação é responsável pela atribuição automática e dinâmica de endereços IP, máscara de sub-rede, gateway padrão e servidores DNS aos dispositivos de uma rede local?",
      options: [
        "DNS",
        "DHCP",
        "SNMP",
        "ICMP",
        "ARP"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: DNS traduz nomes de domínio em endereços IP.",
        "Correta: DHCP (Dynamic Host Configuration Protocol — portas UDP 67/68) automatiza a configuração IP dos hosts.",
        "Errada: SNMP é usado para gerenciamento e monitoramento de ativos de rede.",
        "Errada: ICMP é protocolo de diagnóstico e controle de erros na camada de Rede (ex: ping).",
        "Errada: ARP resolve endereço IP em endereço físico MAC na rede local."
      ]
    },
    {
      id: "q-esp-rede-05",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "De acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018), qual dos dados abaixo é expressamente classificado como DADO PESSOAL SENSÍVEL?",
      options: [
        "Número do CPF.",
        "Endereço residencial completo.",
        "Dado biométrico ou referente à saúde do titular.",
        "Placa de veículo automotor.",
        "Número de matrícula funcional."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: CPF é dado pessoal comum (identificador), não sensível.",
        "Errada: endereço é dado pessoal comum.",
        "Correta: o art. 5º, II da LGPD define como sensíveis dados sobre origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico.",
        "Errada: dado pessoal comum.",
        "Errada: dado pessoal comum."
      ]
    },
    {
      id: "q-esp-rede-06",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um ataque cibernético invadiu os servidores de uma instituição, criptografou todos os bancos de dados e arquivos compartilhados e exibiu uma mensagem exigindo pagamento em criptomoedas para liberar a chave de descriptografia. Esse malware classifica-se como:",
      options: [
        "Adware.",
        "Ransomware.",
        "Rootkit.",
        "Sniffer.",
        "Keylogger."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: exibe propagandas indesejadas.",
        "Correta: Ransomware sequestra dados ou bloqueia o sistema mediante criptografia, exigindo resgate (ransom).",
        "Errada: conjunto de ferramentas para ocultar a presença de invasor/malware no sistema.",
        "Errada: ferramenta de captura e análise de tráfego de rede.",
        "Errada: captura teclas digitadas pelo usuário."
      ]
    },
    {
      id: "q-esp-rede-07",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na LGPD, a pessoa natural indicada pelo controlador e operador para atuar como canal de comunicação entre o controlador, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD) é denominada:",
      options: [
        "Titular.",
        "Operador.",
        "Encarregado (DPO).",
        "Auditor Externo.",
        "Curador de Dados."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: Titular é a pessoa natural a quem se referem os dados pessoais.",
        "Errada: Operador realiza o tratamento em nome do controlador.",
        "Correta: o Encarregado (Data Protection Officer — DPO) faz a ponte entre controlador, titulares e ANPD.",
        "Errada: figura não prevista com essa definição.",
        "Errada: figura inexistente na lei."
      ]
    },
    {
      id: "q-esp-rede-08",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual protocolo da camada de Transporte caracteriza-se por ser NÃO orientado à conexão, não realizar handshake prévio nem retransmissão de pacotes perdidos, sendo ideal para streaming de vídeo e chamadas VoIP em tempo real?",
      options: [
        "TCP",
        "UDP",
        "FTP",
        "HTTPS",
        "SSH"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: TCP é orientado à conexão (three-way handshake) e garante entrega ordenada.",
        "Correta: UDP (User Datagram Protocol) prioriza baixa latência e velocidade sem overhead de controle de conexão.",
        "Errada: protocolo de aplicação sobre TCP.",
        "Errada: protocolo de aplicação sobre TCP.",
        "Errada: protocolo de aplicação sobre TCP."
      ]
    },
    {
      id: "q-esp-rede-09",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual faixa de endereços IPv4 abaixo pertence aos blocos reservados para redes PRIVADAS (não roteáveis diretamente na internet pública, conforme RFC 1918)?",
      options: [
        "8.8.8.0/24",
        "172.20.0.0/16",
        "192.169.1.0/24",
        "11.0.0.0/8",
        "200.150.10.0/24"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: IP público (Google DNS).",
        "Correta: o bloco privado Classe B vai de 172.16.0.0 a 172.31.255.255 (172.16.0.0/12), onde 172.20.0.0/16 está inserido.",
        "Errada: o bloco privado é 192.168.0.0/16 (192.169 é público!).",
        "Errada: o bloco privado é 10.0.0.0/8.",
        "Errada: IP público."
      ]
    },
    {
      id: "q-esp-rede-10",
      subjectId: "especificos_comuns",
      topicId: "esp-redes-seguranca-lgpd",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "O pilar básico da Segurança da Informação que assegura que a informação não foi alterada, corrompida ou destruída de forma não autorizada durante o armazenamento ou transmissão denomina-se:",
      options: [
        "Confidencialidade.",
        "Integridade.",
        "Disponibilidade.",
        "Irretratabilidade.",
        "Escalabilidade."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: protege contra acesso/divulgação não autorizada.",
        "Correta: Integridade garante a exatidão e completude dos dados contra modificações indevidas.",
        "Errada: garante que os sistemas e dados estejam acessíveis quando requisitados.",
        "Errada: impede a negação de autoria.",
        "Errada: atributo de arquitetura de sistemas."
      ]
    },

    // --- 10 QUESTÕES: SUPORTE TÉCNICO, SO, HARDWARE E DOCUMENTAÇÃO ---
    {
      id: "q-esp-sup-01",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: true,
      stem: "Uma rotina corporativa realiza um Backup Completo (Full) aos domingos e Backups Diferenciais de segunda a sexta-feira. Caso ocorra uma falha catastrófica no servidor na sexta-feira pela manhã, quais backups serão necessários para restaurar os dados até o estado da noite de quinta-feira?",
      options: [
        "Apenas o backup diferencial de quinta-feira.",
        "O backup completo de domingo e todos os diferenciais de segunda, terça, quarta e quinta-feira.",
        "O backup completo de domingo e apenas o backup diferencial de quinta-feira.",
        "Apenas o backup completo de domingo.",
        "Os backups diferenciais de segunda e quinta-feira apenas."
      ],
      answerIndex: 2,
      explanations: [
        "Errada: o diferencial contém apenas os dados modificados desde domingo, exigindo também o Full de domingo.",
        "Errada: exigir toda a cadeia é característica do backup INCREMENTAL, não do diferencial.",
        "Correta: como o backup diferencial copia tudo o que foi alterado desde o último Full, bastam apenas 2 conjuntos: o Full de domingo + o último Diferencial (quinta-feira).",
        "Errada: perderia as alterações de segunda a quinta.",
        "Errada: faltaria o Full de domingo."
      ]
    },
    {
      id: "q-esp-sup-02",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "No sistema operacional Linux, qual comando deve ser utilizado para alterar as permissões de acesso de um arquivo chamado `backup.sh`, concedendo leitura, escrita e execução ao proprietário, leitura e execução ao grupo, e nenhuma permissão aos demais usuários?",
      options: [
        "chown 750 backup.sh",
        "chmod 750 backup.sh",
        "chmod 640 backup.sh",
        "chmod 755 backup.sh",
        "ls -la 750 backup.sh"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: `chown` altera o proprietário/grupo do arquivo, não as permissões numéricas.",
        "Correta: `chmod` altera permissões; 7 (rwx) para dono, 5 (r-x) para grupo, 0 (---) para outros.",
        "Errada: 640 não concede permissão de execução (x) ao dono nem ao grupo.",
        "Errada: 755 concede leitura e execução (5) aos demais usuários.",
        "Errada: `ls` lista arquivos."
      ]
    },
    {
      id: "q-esp-sup-03",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Ao pressionar o botão de ligar de um computador, o firmware (BIOS/UEFI) executa uma rotina inicial de diagnóstico para verificar memória RAM, placa de vídeo, teclado e controladoras antes de carregar o sistema operacional. Essa rotina chama-se:",
      options: [
        "MBR (Master Boot Record).",
        "POST (Power-On Self-Test).",
        "S.M.A.R.T.",
        "Swap / Paginação.",
        "Defrag."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: setor de inicialização no disco.",
        "Correta: POST (Power-On Self-Test) testa os componentes essenciais de hardware no boot.",
        "Errada: tecnologia de monitoramento de integridade de discos HDD/SSD.",
        "Errada: mecanismo de memória virtual do SO.",
        "Errada: desfragmentação de disco."
      ]
    },
    {
      id: "q-esp-sup-04",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Um analista de suporte precisa verificar o caminho completo de roteadores (saltos) pelos quais os pacotes passam até alcançar o servidor `www.osasco.sp.leg.br` em uma estação Windows. Qual utilitário de linha de comando deve ser executado?",
      options: [
        "ipconfig /flushdns",
        "tracert www.osasco.sp.leg.br",
        "net user",
        "chkdsk /f",
        "sfc /scannow"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: limpa o cache DNS local.",
        "Correta: `tracert` (no Windows; `traceroute` no Linux) exibe cada salto (hop) e latência até o destino.",
        "Errada: gerencia contas de usuários locais.",
        "Errada: verifica e repara erros no sistema de arquivos do disco.",
        "Errada: verifica e restaura arquivos protegidos do sistema Windows."
      ]
    },
    {
      id: "q-esp-sup-05",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Considerando a hierarquia de memória de um computador moderno, assinale a alternativa que ordena os tipos de memória da MAIS RÁPIDA (menor latência) para a MAIS LENTA.",
      options: [
        "Memória RAM → Cache L1 → Registradores → SSD.",
        "Registradores → Cache L1 → Memória RAM → SSD.",
        "Cache L1 → Registradores → SSD → Memória RAM.",
        "SSD → Memória RAM → Cache L1 → Registradores.",
        "Registradores → Memória RAM → Cache L1 → SSD."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: Registradores e Cache são mais rápidos que a RAM.",
        "Correta: Registradores (dentro do núcleo da CPU) > Cache L1/L2/L3 > Memória Principal (RAM) > Armazenamento Secundário (SSD/HDD).",
        "Errada: ordem incorreta.",
        "Errada: ordem invertida.",
        "Errada: Cache L1 é mais rápida que a RAM."
      ]
    },
    {
      id: "q-esp-sup-06",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Na gestão de serviços de TI (ITIL), qualquer interrupção não planejada de um serviço de TI ou redução na qualidade de um serviço é definida como:",
      options: [
        "Incidente.",
        "Problema.",
        "Mudança Padrão.",
        "Requisição de Serviço.",
        "Acordo de Nível Operacional."
      ],
      answerIndex: 0,
      explanations: [
        "Correta: definição oficial de Incidente no ITIL (o objetivo do gerenciamento de incidentes é restaurar a operação normal o mais rápido possível).",
        "Errada: Problema é a causa raiz de um ou mais incidentes.",
        "Errada: alteração pré-autorizada de baixo risco.",
        "Errada: solicitação formal de algo novo ou padrão (ex: reset de senha, instalação de software).",
        "Errada: contrato interno entre equipes de TI (OLA)."
      ]
    },
    {
      id: "q-esp-sup-07",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Ao tentar gravar uma imagem ISO de 6,5 GB em um pen drive formatado em FAT32, o sistema operacional exibe erro informando que o arquivo é grande demais para o sistema de arquivos de destino. Isso ocorre porque o FAT32 possui limite máximo de tamanho por arquivo individual de:",
      options: [
        "2 GB.",
        "4 GB (menos 1 byte).",
        "8 GB.",
        "16 GB.",
        "32 GB."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: limite do antigo FAT16.",
        "Correta: o FAT32 utiliza 32 bits para armazenar o tamanho do arquivo, limitando cada arquivo individual a 4 GB - 1 byte (4.294.967.295 bytes). Para arquivos maiores, utiliza-se NTFS ou exFAT.",
        "Errada: incorreto.",
        "Errada: incorreto.",
        "Errada: 32 GB é o limite prático comum da ferramenta de formatação nativa do Windows para partições FAT32, não o tamanho do arquivo."
      ]
    },
    {
      id: "q-esp-sup-08",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Qual comando Linux exibe o espaço em disco livre e utilizado de todos os sistemas de arquivos montados em formato legível para humanos (KB, MB, GB)?",
      options: [
        "du -s",
        "df -h",
        "free -m",
        "top -u",
        "ps aux"
      ],
      answerIndex: 1,
      explanations: [
        "Errada: `du` calcula o tamanho de diretórios/arquivos específicos.",
        "Correta: `df -h` (disk free --human-readable) mostra a ocupação de cada partição/sistema de arquivos.",
        "Errada: `free -m` exibe o uso de memória RAM e Swap em megabytes.",
        "Errada: `top` monitora processos e uso de CPU/memória em tempo real.",
        "Errada: `ps aux` lista os processos em execução."
      ]
    },
    {
      id: "q-esp-sup-09",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "A limpeza periódica de poeira interna em gabinetes, a substituição preventiva da pasta térmica do processador e a verificação dos logs de saúde dos discos são exemplos de manutenção:",
      options: [
        "Corretiva emergencial.",
        "Preventiva.",
        "Evolutiva de software.",
        "Adaptativa de interface.",
        "Reativa pós-falha."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: corretiva ocorre após a quebra/falha.",
        "Correta: manutenção preventiva é programada com o objetivo de reduzir a probabilidade de falhas e degradação de desempenho.",
        "Errada: refere-se a novas funcionalidades em código.",
        "Errada: refere-se a adaptação de software a novo ambiente.",
        "Errada: sinônimo de corretiva."
      ]
    },
    {
      id: "q-esp-sup-10",
      subjectId: "especificos_comuns",
      topicId: "esp-suporte-so-hardware",
      cargo: "AMBOS",
      source: "Inédita — Estilo Avança SP",
      isTrap: false,
      stem: "Sobre a documentação técnica de sistemas e infraestrutura de TI, assinale a alternativa CORRETA.",
      options: [
        "Deve ser elaborada apenas após o encerramento definitivo do sistema, sem necessidade de atualização.",
        "Diagramas de topologia de rede, inventário de ativos, procedimentos operacionais padrão (POP) e dicionários de dados reduzem a dependência de conhecimento tácito individual e aceleram o atendimento de suporte.",
        "Substitui completamente a necessidade de backups periódicos.",
        "Deve ser mantida exclusivamente em papel impresso sem controle de versão.",
        "É dispensável quando a equipe possui mais de três analistas."
      ],
      answerIndex: 1,
      explanations: [
        "Errada: documentação deve ser contínua e atualizada a cada mudança.",
        "Correta: documentação técnica estruturada padroniza atendimentos (POP), facilita auditorias, onboarding e resolução rápida de incidentes.",
        "Errada: documentação não restaura dados operacionais.",
        "Errada: deve ser digital, versionada e acessível à equipe autorizada.",
        "Errada: equipes maiores exigem ainda mais padronização documental."
      ]
    }
  ]
});