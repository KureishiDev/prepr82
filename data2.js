const fullData1 = [
    {
        term: "Most Check Point deployments use Gaia but which product deployment utilizes special Check Point code (with unification in R81.10)?",
        options: [
            "Small Business and Branch Office Appliances",
            "Rugged Appliances",
            "Scalable Platforms",
            "Enterprise Network Security Appliances"
        ],
        def: "Scalable Platforms",
        explanation: "As Scalable Platforms (Sistemas Maestro/Chassis) utilizavam um código especial (SP) antes da versão R81.10, momento em que o código foi unificado com a linha de Appliances tradicionais."
    },
    {
        term: "When configuring Anti-Spoofing, which tracking options can an Administrator select?",
        options: [
            "Drop Packet, Alert, None",
            "Log, Allow Packets, Email",
            "Log, Alert, None",
            "Log, Send SNMP Trap, Email"
        ],
        def: "Log, Alert, None",
        explanation: "Na configuração de tracking de Anti-Spoofing na topologia da interface, as opções válidas para o rastreamento são gerar um Log, gerar um Alert ou não rastrear (None)."
    },
    {
        term: "Choose what BEST describes the reason why querying logs now are very fast.",
        options: [
            "Indexing Engine indexes logs for faster search results.",
            "The amount of logs being stored is less than previous versions.",
            "SmartConsole now queries results directly from the Security Gateway.",
            "New Smart-1 appliances double the physical memory install."
        ],
        def: "Indexing Engine indexes logs for faster search results.",
        explanation: "A engine de indexação Solr permite buscas extremamente rápidas e estruturadas em bilhões de logs sem precisar ler arquivo por arquivo no disco."
    },
    {
        term: "Which Threat Prevention Software Blade provides protection from malicious software that can infect your network computers? (Choose the best answer.)",
        options: [
            "Content Awareness",
            "IPS",
            "Anti-Virus",
            "Anti-Malware"
        ],
        def: "Anti-Virus",
        explanation: "O Blade Anti-Virus previne infecções examinando tráfego HTTP, SMTP, FTP e outros protocolos em busca de assinaturas conhecidas de malwares baseadas na ThreatCloud."
    },
    {
        term: "Rugged appliances are small appliances with ruggedized hardware and like Quantum Spark appliance they use which operating system?",
        options: [
            "Red Hat Enterprise Linux version 5",
            "Gaia embedded",
            "Centos Linux",
            "Gaia"
        ],
        def: "Gaia embedded",
        explanation: "Equipamentos focados em SMB (Quantum Spark) e infraestrutura crítica/IoT (Rugged) não usam a versão completa do Gaia, mas sim uma versão enxuta focada em Edge chamada Gaia Embedded."
    },
    {
        term: "Application Control/URL filtering database library is known as:",
        options: [
            "AppWiki",
            "Application-Forensic Database",
            "Application database",
            "Application Library"
        ],
        def: "AppWiki",
        explanation: "O Check Point AppWiki é a maior biblioteca categorizada de aplicativos e widgets da internet, fornecendo a base de dados em tempo real para os módulos de Application Control e URL Filtering."
    },
    {
        term: "In order to see real-time and historical graph views of Security Gateway statistics in SmartView Monitor, what feature needs to be enabled on the Security Gateway?",
        options: [
            "None - the data is available by default",
            "Monitoring Blade",
            "SNMP",
            "Logging & Monitoring"
        ],
        def: "Monitoring Blade",
        explanation: "Embora o firewall possa passar o tráfego e logar os drops, o envio de estatísticas de CPU, Ram e gráficos em tempo real de tráfego para o SmartView Monitor exige que o Blade 'Monitoring' esteja ativado."
    },
    {
        term: "Which of the following technologies extracts detailed information from packets and stores that information in state tables?",
        options: [
            "INSPECT Engine",
            "Application Layer Firewall",
            "Next-Generation Firewall",
            "Packet Filtering"
        ],
        def: "INSPECT Engine",
        explanation: "A INSPECT Engine é o núcleo patenteado da Check Point de Stateful Inspection que compila pacotes, extrai o contexto da conexão e armazena esse status nas State Tables do kernel."
    },
    {
        term: "Which Check Point software blade prevents malicious files from entering a network using virus signatures and anomaly-based protections from ThreatCloud?",
        options: [
            "Anti-spam and Email Security",
            "Anti-Virus",
            "Application Control",
            "Firewall"
        ],
        def: "Anti-Virus",
        explanation: "O Anti-Virus Blade detecta e previne malwares usando a vasta base de assinaturas mantida atualizada pela inteligência colaborativa da ThreatCloud."
    },
    {
        term: "When changes are made to a Rule base, it is important to _______________ to enforce changes.",
        options: [
            "Publish database",
            "Save changes",
            "Install policy",
            "Activate policy"
        ],
        def: "Install policy",
        explanation: "As mudanças no SmartConsole (mesmo após publicadas no banco de dados do Management) só serão ativas (enforced) quando você der o comando 'Install Policy', compilando-as para o kernel do Gateway."
    },
    {
        term: "The purpose of the Communication Initialization process is to establish a trust between the Security Management Server and the Check Point gateways. Which statement best describes this Secure Internal Communication (SIC)?",
        options: [
            "New firewalls can easily establish the trust by using the expert password defined on the SMS and the SMS IP address.",
            "After successful initialization, the gateway can communicate with any Check Point node that possesses a SIC certificate signed by the same ICA.",
            "A SIC certificate is automatically generated on the gateway because the gateway hosts a subordinate CA to the SMS ICA.",
            "Secure Internal Communications authenticates the security gateway to the SMS before http communications are allowed."
        ],
        def: "After successful initialization, the gateway can communicate with any Check Point node that possesses a SIC certificate signed by the same ICA.",
        explanation: "A comunicação segura e autenticada entre todos os módulos (SMS, Log Servers e Gateways) baseia-se na validação cruzada do Certificado emitido pela Internal Certificate Authority (ICA) do ambiente."
    },
    {
        term: "Which of the following licenses are considered temporary?",
        options: [
            "Perpetual and Trial",
            "Subscription and Perpetual",
            "Evaluation and Subscription",
            "Plug-and-play (Trial) and Evaluation"
        ],
        def: "Plug-and-play (Trial) and Evaluation",
        explanation: "Licenças Trial (geralmente geradas dinamicamente como PnP) e Evaluation (fornecidas pela Check Point com duração pré-determinada) expiram e exigem substituição."
    },
    {
        term: "Which application is used for the central management and deployment of licenses and packages?",
        options: [
            "SmartProvisioning",
            "Deployment Agent",
            "SmartLicense",
            "SmartUpdate"
        ],
        def: "SmartUpdate",
        explanation: "Historicamente, o SmartUpdate é a ferramenta central (acessível pelo SmartConsole) usada para anexar contratos, atrelar licenças a IPs de gateway e validar vencimentos."
    },
    {
        term: "Which of the following is NOT a valid deployment option?",
        options: [
            "Distributed",
            "All-in-one (stand-alone)",
            "CloudGuard",
            "Bridge Mode"
        ],
        def: "CloudGuard",
        explanation: "Embora o CloudGuard seja um PRODUTO (para IaaS/PaaS), os termos técnicos para *modos de deployment* da arquitetura são Standalone, Distributed ou Bridge Mode."
    },
    {
        term: "When should you generate new licenses?",
        options: [
            "Only when the license is upgraded.",
            "When the existing license expires, the license is upgraded, or the IP address associated with the license changes.",
            "Before installing contract files.",
            "After a device upgrade."
        ],
        def: "When the existing license expires, the license is upgraded, or the IP address associated with the license changes.",
        explanation: "Qualquer mudança na entidade amarrada à licença — como vencimento do prazo, upgrade do SKU (tipo de licença) ou alteração do IP/MAC atrelado — requer a re-geração do certificado de licença."
    },
    {
        term: "What are the types of Software Containers?",
        options: [
            "Smart Console, Security Management, and Security Gateway",
            "Security Management, Security Gateway, and Endpoint Security",
            "Security Management, Log & Monitoring, and Security Policy",
            "Security Management, Standalone, and Security Gateway"
        ],
        def: "Security Management, Security Gateway, and Endpoint Security",
        explanation: "Os 'Software Containers' no modelo de licenciamento Blade da Check Point delimitam o ambiente: Gerenciamento (Management), Enforcement (Gateway) ou Estações (Endpoint)."
    },
    {
        term: "A Check Point Software license consists of two components, the Software Blade and the Software Container. There are ______ types of Software Containers: ________.",
        options: [
            "Two; Endpoint Security and Security Gateway",
            "Three; Security Management, Security Gateway, and Endpoint Security",
            "Two; Security Management and Endpoint Security",
            "Three; Security Gateway, Endpoint Security, and Gateway Management"
        ],
        def: "Three; Security Management, Security Gateway, and Endpoint Security",
        explanation: "Os containers de licenciamento ditam a função primária do host: Security Management (para o servidor central), Security Gateway (para firewalls na borda) e Endpoint Security (para agentes instalados nos PCs)."
    },
    {
        term: "Fill in the blank: SmartConsole, SmartEvent GUI client, and ___________ allow viewing of billions of consolidated logs and shows them as prioritized security events.",
        options: [
            "SmartTracker",
            "SmartMonitor",
            "SmartView Web Application",
            "SmartReporter"
        ],
        def: "SmartView Web Application",
        explanation: "A SmartView Web Application é a versão via browser do SmartEvent e do Logs & Monitor, acessada remotamente para extração e visualização massiva de logs de eventos em dashboards."
    },
    {
        term: "Security Zones do no work with what type of defined rule?",
        options: [
            "IPS bypass rule",
            "Firewall rule",
            "Application Control rule",
            "Manual NAT rule"
        ],
        def: "Manual NAT rule",
        explanation: "Regras Manuais de NAT exigem IP de Origem e Destino explícitos na camada 3 para efetuar a tradução correta; o uso de uma 'Zone' (agrupamento de interfaces) quebra a lógica de tradução estrita dessa regra."
    },
    {
        term: "Which single Security Blade can be turned on to block both malicious files from being downloaded as well as block websites known to host malware?",
        options: [
            "Anti-Bot",
            "None - both URL Filtering and Anti-Virus are required for this.",
            "None - both Anti-Virus and Anti-Bot are required for this",
            "Anti-Virus"
        ],
        def: "Anti-Virus",
        explanation: "O Anti-Virus faz varredura não só nos payloads dos arquivos sendo transmitidos, mas também pode bloquear conexões a origens de malwares mapeadas e conhecidas na ThreatCloud."
    },
    {
        term: "Is it possible to have more than one administrator connected to a Security Management Server at once?",
        options: [
            "No, only one administrator at a time can connect to a Security Management Server",
            "Yes, but only if all connected administrators connect with read-only permissions.",
            "Yes, but only one of those administrators will have write-permissions. All others will have read-only permission.",
            "Yes, but objects edited by one administrator will be locked for editing by others until the session is published."
        ],
        def: "Yes, but objects edited by one administrator will be locked for editing by others until the session is published.",
        explanation: "Com a administração concorrente, múltiplos admins podem ter permissão de escrita, mas qualquer objeto modificado fica com um 'cadeado' para os demais, para evitar regras sobrepostas corrompidas."
    },
    {
        term: "When using Automatic Hide NAT, what is enabled by default?",
        options: [
            "HTTPS Inspection",
            "Static Route",
            "Source Port Address Translation (PAT)",
            "Static NAT"
        ],
        def: "Source Port Address Translation (PAT)",
        explanation: "O Hide NAT oculta inúmeros IPs de uma rede interna sob um único IP público. Ele consegue fazer o controle de retorno dessa multiplexação de IPs usando PAT (Port Address Translation)."
    },
    {
        term: "What is the default shell for the command line interface?",
        options: [
            "Normal",
            "Admin",
            "Expert",
            "Clish"
        ],
        def: "Clish",
        explanation: "O 'clish' (Check Point Shell) é ativado nativamente ao logar via SSH ou Console, provendo acesso aos comandos proprietários focados em interfaces, roteamento e updates do SO."
    },
    {
        term: "What is the main difference between Static NAT and Hide NAT?",
        options: [
            "Static NAT only allows incoming connections to protect your network.",
            "Static NAT only allows outgoing connections. Hide NAT allows incoming and outgoing connections.",
            "Static NAT allow incoming and outgoing connections. Hide NAT only allows outgoing connections.",
            "Hide NAT only allows incoming connections to protect your network."
        ],
        def: "Static NAT allow incoming and outgoing connections. Hide NAT only allows outgoing connections.",
        explanation: "O NAT Estático (Mapeamento 1:1) suporta conexão de fora pra dentro (Inbound) e de dentro pra fora (Outbound). O Hide NAT mascara múltiplos usuários internos por baixo dos panos e bloqueia conexões proativas oriundas da internet."
    },
    {
        term: "Which deployment adds a Security Gateway to an existing environment without changing IP routing?",
        options: [
            "Remote",
            "Distributed",
            "Bridge Mode",
            "Standalone"
        ],
        def: "Bridge Mode",
        explanation: "Operando de modo invisível no nível de Switch (Camada 2), o Bridge Mode inspeciona os frames e pacotes sem assumir IPs ou rotear o tráfego ativamente entre diferentes subredes."
    },
    {
        term: "Which tool allows for the automatic updating of the Gaia OS and Check Point products installed on the Gaia OS?",
        options: [
            "CPAUE - Check Point Automatic Update Engine",
            "CPUSE - Check Point Upgrade Service Engine",
            "CPDAS - Check Point Deployment Agent Service",
            "CPASE - Check Point Automatic Service Engine"
        ],
        def: "CPUSE - Check Point Upgrade Service Engine",
        explanation: "CPUSE (Deployment Agent) fornece integração perfeita na WebUI do Gaia para busca, download via rede e aplicação automatizada de patches de SO e pacotes Check Point."
    },
    {
        term: "What kind of NAT enables Source Port Address Translation by default?",
        options: [
            "Automatic Static NAT",
            "Manual Static NAT",
            "Manual Hide NAT",
            "Automatic Hide NAT"
        ],
        def: "Automatic Hide NAT",
        explanation: "Para espremer vários computadores em uma interface externa, o Automatic Hide NAT utiliza o Source Port Translation (modificando as portas dinamicamente) em background."
    },
    {
        term: "With URL Filtering, what portion of the traffic is sent to the Check Point Online Web Service for analysis?",
        options: [
            "The IP address of the source machine.",
            "The complete communication is sent for inspection.",
            "The host portion of the URL.",
            "The end user credentials."
        ],
        def: "The host portion of the URL.",
        explanation: "Por privacidade de rede e eficiência computacional, o firewall não manda os dados da página ou da sua LAN pra nuvem, ele checa apenas a URL solicitada (Domínio/Host) para classificar o tráfego."
    },
    {
        term: "What default layers are included when creating a new policy layer?",
        options: [
            "Firewall, Application Control and IPSec VPN",
            "Application Control, URL Filtering and Threat Prevention",
            "Firewall, Application Control and IPS",
            "Access Control, Threat Prevention and HTTPS Inspection"
        ],
        def: "Access Control, Threat Prevention and HTTPS Inspection",
        explanation: "Estas são as três sub-árvores nativas de um pacote de políticas (Policy Package) R81, que abrigam controle de acesso, emulações de ameaças e certificado SSL do tráfego."
    },
    {
        term: "After a new Log Server is added to the environment and the SIC trust has been established with the SMS what will the gateways do?",
        options: [
            "Gateways will send new firewall logs to the new Log Server as soon as the SIC trust is set up between the SMS and the new Log Server.",
            "Logs are not automatically forwarded to a new Log Server. SmartConsole must be used to manually configure each gateway to send its logs to the server.",
            "The firewalls will detect the new Log Server after the next policy install and redirect the new logs to the new Log Server.",
            "The gateways can only send logs to an SMS and cannot send logs to a Log Server. Log Servers are proprietary log archive servers."
        ],
        def: "Logs are not automatically forwarded to a new Log Server. SmartConsole must be used to manually configure each gateway to send its logs to the server.",
        explanation: "A criação do SIC não engatilha tráfego passivo. O administrador precisará abrir as propriedades do objeto 'Gateway' no SmartConsole e configurar explicitamente o novo servidor como alvo dos logs."
    },
    {
        term: "Log query results can be exported to what file format?",
        options: [
            "Text (txt)",
            "Comma Separated Value (csv)",
            "Portable Document Format (pdf)",
            "Word Document (docx)"
        ],
        def: "Comma Separated Value (csv)",
        explanation: "No Logs & Monitor, as linhas das auditorias podem ser selecionadas e facilmente extraídas em arquivo CSV, permitindo tratamento flexível em ferramentas como Excel."
    },
    {
        term: "In order to modify Security Policies the administrator can use which of the following tools? (Choose the best answer.)",
        options: [
            "SmartConsole or mgmt_cli (API) on any computer where SmartConsole is installed.",
            "mgmt_cli (API) or WebUI on Security Gateway and SmartConsole on the Security Management Server.",
            "SmartConsole and WebUI on the Security Management Server.",
            "Command line of the Security Management Server or mgmt_cli.exe on any Windows computer."
        ],
        def: "SmartConsole or mgmt_cli (API) on any computer where SmartConsole is installed.",
        explanation: "A base de regras pode ser modelada manualmente por um operador humano logado num cliente GUI (SmartConsole), ou de forma dev-ops utilizando a API via chamadas mgmt_cli automatizadas."
    },
    {
        term: "There are four policy types available for each policy package. What are those policy types?",
        options: [
            "Access Control, Threat Prevention, NAT and HTTPS Inspection",
            "Access Control, Custom Threat Prevention, Autonomous Threat Prevention and HTTPS Inspection",
            "There are only three policy types: Access Control, Threat Prevention and NAT.",
            "Access Control, Threat Prevention, Mobile Access and HTTPS Inspection"
        ],
        def: "Access Control, Custom Threat Prevention, Autonomous Threat Prevention and HTTPS Inspection",
        explanation: "As novas arquiteturas de políticas em versões mais recentes suportam Custom Threat (onde você constrói os perfis peça por peça) e Autonomous Threat (onde o algoritmo faz auto-ajuste baseando-se em nuvem)."
    },
    {
        term: "Gaia has two default user accounts that cannot be deleted. What are those user accounts?",
        options: [
            "Control and Monitor",
            "Admin and Default",
            "Expert and Clish",
            "Admin and Monitor"
        ],
        def: "Admin and Monitor",
        explanation: "Independentemente do hardware subjacente, o Gaia OS manterá os profiles imutáveis do 'admin' (acesso primário) e do 'monitor' (operador read-only de sistema) blindados no ambiente."
    },
    {
        term: "To increase security, the administrator has modified the Core protection 'Host Port Scan' from 'Medium' to 'High' Predefined Sensitivity. Which Policy should the administrator install after Publishing the changes?",
        options: [
            "The Access Control & HTTPS Inspection Policy.",
            "The Access Control Policy.",
            "The Access Control and Threat Prevention Policies.",
            "The Threat Prevention Policy."
        ],
        def: "The Access Control Policy.",
        explanation: "Estranhamente para alguns, a defesa ativa e proteções centrais contra anomalias e negação de serviço em Níveis Inferiores (Core Protections) ficam atreladas à instalação da 'Access Control Policy', e não da Threat Prevention."
    },
    {
        term: "Which is a main component of the Check Point security management architecture?",
        options: [
            "SmartConsole",
            "Endpoint VPN client",
            "Proxy Server",
            "Identity Collector"
        ],
        def: "SmartConsole",
        explanation: "A arquitetura de gerência unificada da Check Point é inteiramente controlada, auditada e manipulada pelos administradores usando a aplicação cliente rica chamada SmartConsole."
    },
    {
        term: "Which of the following is considered a \"Subscription Blade\", requiring renewal every 1-3 years?",
        options: [
            "Identity Awareness Blade",
            "Firewall Blade",
            "IPS blade",
            "IPSEC VPN Blade"
        ],
        def: "IPS blade",
        explanation: "Enquanto blades centrais e o SO são vitalícios para o hardware (perpétuos), módulos que dependem ativamente da pesquisa laboratorial de atualizações (Intrusion Prevention, Anti-bot) são assinaturas de contrato (Subscription)."
    },
    {
        term: "Which of the following log queries would show only dropped packets with source address of 192.168.1.1 and destination address of 172.26.1.1?",
        options: [
            "192.168.1.1 OR 172.26.1.1 AND action:Drop",
            "src:192.168.1.1 AND dst:172.26.1.1 AND action:Drop",
            "192.168.1.1 AND 172.26.1.1 AND drop",
            "src:192.168.1.1 OR dst:172.26.1.1 AND action:Drop"
        ],
        def: "src:192.168.1.1 AND dst:172.26.1.1 AND action:Drop",
        explanation: "A sintaxe de busca avançada indexada no log viewer utiliza designações chaves (src para Source e dst para Destination) ligadas pelo operador de inclusão restrita AND."
    },
    {
        term: "Stateful Inspection compiles and registers connections where?",
        options: [
            "Connection Cache",
            "State Table",
            "Network Table",
            "State Cache"
        ],
        def: "State Table",
        explanation: "O segredo de não ter que inspecionar duas regras para a mesma viajem de tráfego é o motor que arquiva os envelopes conhecidos do Socket e Portas na 'State Table' de memória volátil."
    },
    {
        term: "A SAM rule Is implemented to provide what function or benefit?",
        options: [
            "Handle traffic as defined in the policy.",
            "Monitor sequence activity.",
            "Block suspicious activity.",
            "Allow security audits."
        ],
        def: "Block suspicious activity.",
        explanation: "Suspicious Activity Monitoring (SAM) é ativado em emergências de rede ou DDOS. Ele fecha portas de tráfego malicioso suspeito antes que os pacotes precisem percorrer toda a checagem detalhada das Policy Rules."
    },
    {
        term: "Name the utility that is used to block activities that appear to be suspicious.",
        options: [
            "Penalty Box",
            "Stealth rule",
            "Suspicious Activity Monitoring (SAM)",
            "Drop Rule in the rulebase"
        ],
        def: "Suspicious Activity Monitoring (SAM)",
        explanation: "A engine SAM interage em baixo nível (no fw Kernel do Edge), descartando imediatamente fluxos de atacantes assim que as assinaturas e comportamentos agressivos são validados."
    },
    {
        term: "When URL Filtering is set, what identifying data gets sent to the Check Point Online Web Service?",
        options: [
            "The URL and IP address are sent to the Check Point Online Web Service",
            "The full URL, including page data, is sent to the Check Point Online Web Service",
            "The host part of the URL is sent to the Check Point Online Web Service",
            "The URL and server certificate are sent to the Check Point Online Web Service"
        ],
        def: "The host part of the URL is sent to the Check Point Online Web Service",
        explanation: "O firewall Check Point preza a privacidade dos strings da query do usuário, fragmentando a análise: envia-se à base na nuvem apenas o núcleo do Domínio/Host, preservando caminhos restritos."
    },
    {
        term: "Core Protections are installed as part of what Policy?",
        options: [
            "Access Control Policy.",
            "Threat Prevention Policy.",
            "Mobile Access Policy.",
            "Desktop Firewall Policy"
        ],
        def: "Access Control Policy.",
        explanation: "Mecanismos básicos contra Port Scans e anomalias de IP dependem fundamentalmente de onde as conexões começam e para onde vão, fazendo parte por consequência do pacote primário de Controle de Acesso."
    },
    {
        term: "Which default Gaia user has full read/write access?",
        options: [
            "altuser",
            "monitor",
            "superuser",
            "admin"
        ],
        def: "admin",
        explanation: "O 'admin' é a identidade suprema do First Time Wizard, e possui todas as permissões para montar discos, mudar tabelas ARP e apagar arquivos logicos de configuração do Gateway."
    },
    {
        term: "In HTTPS Inspection policy, what actions are available in the \"Actions\" column of a rule?",
        options: [
            "Inspect, \"Bypass\"",
            "Inspect, \"Bypass\", \"Block\"",
            "Detect, \"Bypass\"",
            "Inspect, \"Bypass\", \"Categorize\""
        ],
        def: "Inspect, \"Bypass\"",
        explanation: "Nas regras explícitas que quebram túneis encriptados, o Gateway tem duas saídas: Interceptar e abrir aquele pacote com Certificado Local ('Inspect') ou pular a quebra de criptografia ('Bypass')."
    },
    {
        term: "What is UserCheck?",
        options: [
            "Messaging tool used to verify a user s credentials.",
            "Communication tool used to notify an administrator when a new user is created.",
            "Administrator tool used to monitor users on their network.",
            "Communication tool used to inform a user about a website or application they are trying to access."
        ],
        def: "Communication tool used to inform a user about a website or application they are trying to access.",
        explanation: "O UserCheck mostra um Splash Screen educativo de conscientização da empresa (Avisando 'Esta página viola regras, deseja prosseguir?' ou justificando um bloqueio restrito) direto no Browser ou via Pop-Up local."
    },
    {
        term: "Name the authentication method that requires token authenticator.",
        options: [
            "DynamicID",
            "TACACS",
            "Radius",
            "SecureID"
        ],
        def: "SecureID",
        explanation: "A integração do Check Point com as engrenagens de senhas RSA é suportada pelo método nativo 'SecureID', que processa o gerador dinâmico de chaves dos Hard Tokens."
    },
    {
        term: "Fill in the blank: With the User Directory Software Blade, you can create user definitions on a(n) ___________ Server.",
        options: [
            "SMTP",
            "LDAP",
            "SecurID",
            "NT domain"
        ],
        def: "LDAP",
        explanation: "Em vez de criar contas duplicadas isoladas na base local do SmartConsole, ativa-se o User Directory. Ele cria conectores (Queries) para basear todos os logins remotos em árvores de domínio baseadas em LDAP."
    },
    {
        term: "In large organizations where there are a number of managed Check Point firewalls that generate a lot of logs it is recommended to Install the Log Server on a dedicated computer. Which statement is FALSE?",
        options: [
            "A dedicated SmartEvent server is required for a separate Log Server to be deployed in the SmartEvent server.",
            "A Log Server has a SIC certificate which allows secure communication with the SMS and Security Gateways.",
            "The dedicated Log Server must be the same version as the Security Management Server.",
            "More than one Log Server can be installed."
        ],
        def: "The dedicated Log Server must be the same version as the Security Management Server.",
        explanation: "Log Servers robustos podem estar versões de Major Release atrás ou à frente do SMS primário caso compatibilidade de hotfixes sejam mantidas; eles não demandam obrigatoriedade de ser a mesma versão para receber pacotes indexados."
    },
    {
        term: "What are the two types of NAT supported by the Security Gateway?",
        options: [
            "Source and Destination",
            "Hide and Static",
            "Static and Source",
            "Destination and Hide"
        ],
        def: "Hide and Static",
        explanation: "Escondendo origens Múltiplas vs Uma (Hide NAT) e mapeando portões bidirecionais diretos entre Endereços Unicos Um-pra-Um (Static NAT)."
    },
    {
        term: "Name the pre-defined Roles included in Gaia OS.",
        options: [
            "AdminRole",
            "AdminRole, cloningAdminRole, and Monitor Role",
            "ReadWriteRole, and ReadyOnly Role",
            "AdminRole, and MonitorRole"
        ],
        def: "AdminRole",
        explanation: "No modelo unificado de sistema Role-Based Access Control do Portal de comando do SO Gaia, a hierarquia absoluta vem embutida de fabrica sendo atrelada ao 'AdminRole'."
    },
    {
        term: "Fill in the blank: Browser-based Authentication sends users to a web page to acquire identities using ___________.",
        options: [
            "User Directory",
            "Captive Portal and Transparent Kerberos Authentication",
            "Captive Portal",
            "UserCheck"
        ],
        def: "Captive Portal",
        explanation: "Enquanto o cliente Windows faz a leitura de Logon por baixo dos panos, o fluxo explícito via Browser exige que o Firewall intercepte o tráfego HTTP 80/443 e apresente ativamente uma página Web (Captive Portal) para o input manual do visitante."
    },
    {
        term: "Secure Internal Communication (SIC) is handled by what process?",
        options: [
            "CPD",
            "CPM",
            "HTTPS",
            "FWD"
        ],
        def: "CPD",
        explanation: "CPD (Check Point Daemon) trabalha fora dos olhares na porta superior TCP 18191. Seu único propósito é garantir que todos os pacotes trocados entre caixas estão criptografados usando os hashes verificados do Certificado Interno (SIC)."
    },
    {
        term: "In a Distributed deployment, the Security Gateway and the Security Management software are installed on what platforms?",
        options: [
            "Different computers or appliances.",
            "In Azure and AWS cloud environments.",
            "Both on virtual machines or both on appliances but not mixed.",
            "Different computers or appliances."
        ],
        def: "Different computers or appliances.",
        explanation: "O deployment Standalone é tudo num chassi só; a Distributed, no entanto, segmenta responsabilidades físicas, colocando as Regras e Gerencia em uma caixa (ou VM separada) e o trabalho duro de roteamento nas caixas de Borda."
    },
    {
        term: "Which of the following cannot be configured in an Access Role Object?",
        options: [
            "Users",
            "Networks",
            "Machines",
            "Time"
        ],
        def: "Time",
        explanation: "Regras restritivas baseadas em Horários (Time Objects) compõem a grade base de Regra Inteira e não ficam agrupadas em objetos puramente focados no mapeamento de credenciais e topologias MAC (Access Roles)."
    },
    {
        term: "What are the key components that make up the Check Point Three-Tier Architecture?",
        options: [
            "Gaia WebUI Portal, Security Management and Security Gateway installed together on same server",
            "Security Dashboard, Management Database Server, Firewall",
            "Web Security Console, Log Server, Firewall",
            "SmartConsole, Security Management Server, Security Gateway"
        ],
        def: "SmartConsole, Security Management Server, Security Gateway",
        explanation: "A arquitetura de três camadas da Check Point é composta pelo cliente de interface (SmartConsole), o servidor central de gerenciamento de políticas (Security Management Server) e o ponto de aplicação na rede (Security Gateway)."
    },
    {
        term: "What provides the trusted client option in SmartConsole?",
        options: [
            "IP address(es) allowed to connect to the Gaia Portal",
            "IP address(es) allowed to connect to the Security Management Server using SmartConsole",
            "IP address(es) allowed to connect to the Security Management Server using ssh",
            "IP address(es) allowed to connect to the Security Gateway(s)"
        ],
        def: "IP address(es) allowed to connect to the Security Management Server using SmartConsole",
        explanation: "A opção 'Trusted Clients' define especificamente quais endereços IP ou redes estão autorizados a estabelecer uma conexão GUI (via SmartConsole) com o Security Management Server."
    },
    {
        term: "Identify the default username and password for a newly installed Check Point appliance.",
        options: [
            "admin/password",
            "admin/Chkp1234",
            "cpadmin/cpadmin",
            "admin/admin"
        ],
        def: "admin/admin",
        explanation: "Nas instalações fresh-install do Gaia OS em appliances Check Point, as credenciais padrão de fábrica são 'admin' para usuário e 'admin' para senha (que devem ser alteradas no First Time Wizard)."
    },
    {
        term: "What is the main purpose of objects in SmartConsole?",
        options: [
            "They are essential for defining security policies, network topologies, and other network configurations.",
            "The objects represent potential targets of a DoS attack.",
            "The objects serve as a target of an Access Control Policy.",
            "The objects are items which has to be placed in the Track column of a security policy."
        ],
        def: "They are essential for defining security policies, network topologies, and other network configurations.",
        explanation: "Objetos são a base da orientação a objetos do Check Point. Eles representam elementos lógicos (redes, hosts, serviços) e são reutilizados para construir as políticas de segurança e topologias de rede de forma eficiente."
    }
];