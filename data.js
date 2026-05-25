const fullData = [
    {
        term: "Which Check Point component is typically responsible for storing and managing logs from security gateways in a distributed environment?",
        options: ["SmartConsole", "Security Gateway", "Multi-Domain Log Module (MLM)", "Customer Management Administration (CMA)"],
        def: "Multi-Domain Log Module (MLM)",
        explanation: "O MLM (Multi-Domain Log Module) é dedicado ao armazenamento e gerenciamento de logs em ambientes distribuídos, aliviando a carga do servidor de gerenciamento principal."
    },
    {
        term: "Which command shows detailed information about VPN tunnels?",
        options: ["cat $FWDIR/conf/vpn.conf", "cpview", "vpn tu", "vpn tu tlist"],
        def: "vpn tu",
        explanation: "The command 'vpn tu' is the correct command to show detailed information about VPN tunnels in a Check Point environment."
    },
    {
        term: "DLP and Mobile Access Policy are examples of what type of Policy?",
        options: ["Unified Policies", "Shared Policies", "Inspection Policies", "Standard Policies"],
        def: "Shared Policies",
        explanation: "DLP (Data Loss Prevention) and Mobile Access Policy are examples of Shared Policies because they can be applied across multiple security gateways and devices."
    },
    {
        term: "Which type of Endpoint Identity Agent includes packet tagging and computer authentication?",
        options: ["Full", "Complete", "Custom", "Light"],
        def: "Full",
        explanation: "The Full Endpoint Identity Agent includes packet tagging and computer authentication features, making it a comprehensive solution for endpoint security."
    },
    {
        term: "What are the three types of UserCheck messages?",
        options: ["block, action, and warn", "action, inform, and ask", "inform, ask, and drop", "ask, block, and notify"],
        def: "ask, block, and notify",
        explanation: "The correct types of UserCheck messages are ask, block, and notify. They are used to prompt users for action, block access, and notify users about security events."
    },
    {
        term: "What are two basic rules Check Point recommends for building an effective security policy?",
        options: ["Accept Rule and Drop Rule", "Explicit Rule and Implied Rule", "Cleanup Rule and Stealth Rule", "NAT Rule and Reject Rule"],
        def: "Cleanup Rule and Stealth Rule",
        explanation: "The Cleanup Rule defines action for traffic that does not match any other rules, while the Stealth Rule helps hide the existence of the firewall."
    },
    {
        term: "Fill in the blank: When LDAP is integrated with Check Point Security Management, it is then referred to as _______.",
        options: ["User Directory", "UserCheck", "User Center", "User Administration"],
        def: "User Directory",
        explanation: "When LDAP is integrated with Check Point Security Management, it is referred to as User Directory, allowing centralized user authentication."
    },
    {
        term: "One of major features in SmartConsole is concurrent administration. Which of the following is NOT possible considering that AdminA, AdminB and AdminC are editing the same Security Policy?",
        options: ["AdminB sees a pencil icon next the rule that AdminB is currently editing.", "AdminA and AdminB are editing the same rule at the same time.", "AdminC sees a lock icon which indicates that the rule is locked for editing.", "AdminA, AdminB and AdminC are editing three different rules at the same time."],
        def: "AdminA and AdminB are editing the same rule at the same time.",
        explanation: "SmartConsole prevents overlapping changes. If AdminA is editing a rule, it is locked, so AdminB cannot edit that exact same rule simultaneously."
    },
    {
        term: "A Check Point Software license consists of two components, the Software Blade and the Software Container. There are _____ types of Software Containers: _____.",
        options: ["Two; Endpoint Security and Security Gateway", "Two; Security Management and Endpoint Security", "Three; Security Management, Security Gateway, and Endpoint Security", "Three; Security Gateway, Endpoint Security, and Gateway Management"],
        def: "Three; Security Management, Security Gateway, and Endpoint Security",
        explanation: "There are three types of Software Containers in a Check Point Software license: Security Management, Security Gateway, and Endpoint Security."
    },
    {
        term: "When configuring LDAP with User Directory integration, changes applied to a User Directory template are:",
        options: ["Not reflected for any users who are using that template.", "Reflected immediately for all users who are using that template.", "Not reflected for any users unless the local user template is changed.", "Reflected for all users who are using that template and if the local user template is changed as well."],
        def: "Reflected immediately for all users who are using that template.",
        explanation: "Changes made to a User Directory template are immediately reflected for all users tied to that template without needing to update local user templates separately."
    },
    {
        term: "Which one of the following is the preferred licensing model? Select the BEST answer.",
        options: ["Central licensing because it ties the package license to the IP-address of the Security Management Server and has no dependency on the gateway.", "Central licensing because it ties the package license to the MAC-address of the Security Management Server's Mgmt-interface and has no dependency on the gateway.", "Local licensing because it ties the package license to the IP-address of the gateway and has no dependency of the Security Management Server.", "Local licensing because it ties the package license to the MAC-address of the gateway management interface and has no Security Management Server dependency."],
        def: "Central licensing because it ties the package license to the IP-address of the Security Management Server and has no dependency on the gateway.",
        explanation: "Central licensing tied to the SMS IP-address allows for scalable, centralized management and control of licenses independently of individual gateways."
    },
    {
        term: "What Check Point tool is used to automatically update Check Point products for the Gaia OS?",
        options: ["Check Point INSPECT Engine", "Check Point Upgrade Installation Service", "Check Point Update Engine", "Check Point Upgrade Service Engine (CPUSE)"],
        def: "Check Point Upgrade Service Engine (CPUSE)",
        explanation: "CPUSE is a unified upgrade framework that enables seamless and automated software updates for Check Point products, including the Gaia OS."
    },
    {
        term: "In which deployment is the security management server and Security Gateway installed on the same appliance?",
        options: ["Switch", "Distributed", "Standalone", "Remote"],
        def: "Standalone",
        explanation: "In a Standalone deployment, the security management server and Security Gateway are installed on the same appliance, providing a simple solution for smaller environments."
    },
    {
        term: "In the Check Point three-tiered architecture, which of the following is NOT a function of the Security Management Server?",
        options: ["Store firewall logs to hard drive storage.", "Verify and compile Security Policies.", "Manage the object database.", "Display policies and logs on the administrator's workstation."],
        def: "Display policies and logs on the administrator's workstation.",
        explanation: "Displaying policies and logs is the function of the SmartConsole GUI (the Administrator's workstation client), not the Security Management Server itself."
    },
    {
        term: "Can you use the same layer in multiple policies or rulebases?",
        options: ["No - each layer must be unique.", "No - layers cannot be shared or reused, but an identical one can be created.", "Yes - but it must be copied and pasted with a different name.", "Yes - a layer can be shared with multiple policies and rules."],
        def: "Yes - a layer can be shared with multiple policies and rules.",
        explanation: "It is possible to use the same layer in multiple policies and rulebases, allowing for reusability and consistency across different security configurations."
    },
    {
        term: "Gaia includes Check Point Upgrade Service Engine (CPUSE), which can directly receive updates for what components?",
        options: ["Licensed Check Point products for the Gaia operating system and the Gaia operating system itself.", "The CPUSE engine and the Gaia operating system.", "The Gaia operating system only.", "The Security Gateway (SG) and Security Management Server (SMS) software and the CPUSE engine."],
        def: "Licensed Check Point products for the Gaia operating system and the Gaia operating system itself.",
        explanation: "CPUSE can directly receive updates for licensed Check Point products for the Gaia OS, as well as updates for the Gaia operating system itself."
    },
    {
        term: "After a new Log Server is added to the environment and the SIC trust has been established with the SMS what will the gateways do?",
        options: ["Gateways will send new firewall logs to the new Log Server as soon as the SIC trust is set up.", "Logs are not automatically forwarded to a new Log Server. SmartConsole must be used to manually configure each gateway.", "The gateways can only send logs to an SMS and cannot send logs to a Log Server.", "The firewalls will detect the new Log Server after the next policy install and redirect logs."],
        def: "Logs are not automatically forwarded to a new Log Server. SmartConsole must be used to manually configure each gateway.",
        explanation: "Logs are not automatically forwarded to a new Log Server just by establishing SIC. Each gateway must be configured manually through SmartConsole."
    },
    {
        term: "Which of the following is a valid deployment option?",
        options: ["Router only deployment", "CloudSec deployment", "Standalone deployment", "Disliked deployment"],
        def: "Standalone deployment",
        explanation: "Standalone deployment refers to a single, independent security gateway that operates on its own without being part of a larger distributed architecture."
    },
    {
        term: "If there are two administrators logged in at the same time to the SmartConsole, and there are objects locked for editing, what must be done to make them available to other administrators? Choose the BEST answer.",
        options: ["Save and install the Policy.", "Publish or discard the session.", "Revert the session.", "Delete older versions of database."],
        def: "Publish or discard the session.",
        explanation: "The best way to make locked objects available to other administrators is to either publish or discard the session, which releases the lock on the objects."
    },
    {
        term: "Check Point Update Service Engine (CPUSE), also known as Deployment Agent [DA], is an advanced and intuitive mechanism for software deployment on Gaia OS. What software packages are supported for deployment?",
        options: ["It supports deployments of Major Versions and Blink packages only.", "It supports deployments of single HotFixes (HF), of HotFix Accumulators (Jumbo), and of Major Versions.", "It supports deployments of single HotFixes (HF), and of Major Versions. Blink Packages and HotFix Accumulators (Jumbo) are not supported.", "It supports deployments of single HotFixes (HF), of HotFix Accumulators (Jumbo), but not of Major Versions."],
        def: "It supports deployments of single HotFixes (HF), of HotFix Accumulators (Jumbo), and of Major Versions.",
        explanation: "CPUSE supports deployments of single HotFixes (HF), HotFix Accumulators (Jumbo), and Major Versions."
    },
    {
        term: "What is the RFC number that act as a best practice guide for NAT?",
        options: ["RFC 793", "RFC 1918", "RFC 1939", "RFC 1950"],
        def: "RFC 1918",
        explanation: "RFC 1918 defines private IP address ranges that are commonly used for NAT implementations to conserve public IP addresses."
    },
    {
        term: "A stateful inspection firewall works by registering connection data and compiling this information. Where is the information stored?",
        options: ["In State tables.", "In the Sessions table.", "In a CSV file on the firewall hard drive located in $FWDIR/conf/.", "In the system SMEM memory pool."],
        def: "In State tables.",
        explanation: "State tables keep track of the state of network connections, including source and destination IP addresses, ports, and connection status."
    },
    {
        term: "URL Filtering employs a technology, which educates users on web usage policy in real time. What is the name of that technology?",
        options: ["UserCheck", "Harmony Endpoint", "URL categorization", "WebCheck"],
        def: "UserCheck",
        explanation: "UserCheck allows users to understand and adhere to web usage policies by providing real-time notifications and guidance."
    },
    {
        term: "Choose what BEST describes a Session.",
        options: ["Sessions ends when policy is pushed to the Security Gateway.", "Starts when an Administrator publishes all the changes made on SmartConsole.", "Sessions locks the policy package for editing.", "Starts when an Administrator logs in through SmartConsole and ends when the Administrator logs out."],
        def: "Starts when an Administrator logs in through SmartConsole and ends when the Administrator logs out.",
        explanation: "A session tracks the activity and changes made by the Administrator from login until logout."
    },
    {
        term: "Tom has connected to the Management Server remotely using SmartConsole and is in the process of making some Rule Base changes, when he suddenly loses connectivity. Connectivity is restored shortly afterward. What will happen to the changes already made?",
        options: ["Tom will have to reboot his SmartConsole computer, clear the cache, and restore changes.", "Tom will have to reboot his SmartConsole computer, and access the Management cache store on that computer.", "Tom's changes will be lost since he lost connectivity and he will have to start again.", "Tom's changes will have been stored on the Management when he reconnects and he will not lose any of his work."],
        def: "Tom's changes will have been stored on the Management when he reconnects and he will not lose any of his work.",
        explanation: "Changes are automatically stored on the Management Server, so when connectivity is restored, unpublished work is not lost."
    },
    {
        term: "What is the default shell of Gaia CLI?",
        options: ["Expert", "clish", "Bash", "Read-only"],
        def: "clish",
        explanation: "O shell padrão de linha de comando do Gaia OS é o 'clish' (Check Point shell). Ele é um ambiente focado na configuração da appliance."
    },
    {
        term: "Which Check Point software blade provides protection from zero-day and undiscovered threats?",
        options: ["Threat Emulation", "Threat Extraction", "Firewall", "Application Control"],
        def: "Threat Emulation",
        explanation: "Threat Emulation provides protection from zero-day and undiscovered threats by running potentially malicious files in a virtual sandbox environment."
    },
    {
        term: "Which icon in the WebUI indicates that read/write access is enabled?",
        options: ["Padlock", "Book", "Eyeglasses", "Pencil"],
        def: "Pencil",
        explanation: "The pencil icon is commonly used to represent read/write access in the WebUI, indicating the ability to both view and modify."
    },
    {
        term: "In SmartConsole, on which tab are Permissions and Administrators defined?",
        options: ["MANAGE & SETTINGS", "LOGS & MONITOR", "SECURITY POLICIES", "GATEWAYS & SERVERS"],
        def: "MANAGE & SETTINGS",
        explanation: "Toda a configuração voltada para administradores locais do console, definição de permissões e perfis ocorre na aba 'Manage and Settings'."
    },
    {
        term: "Name one limitation of using Security Zones in the network?",
        options: ["Security zones will not work in Automatic NAT rules", "Security zones cannot be used in network topology", "Security zones will not work in firewall policy layer", "Security zone will not work in Manual NAT rules"],
        def: "Security zone will not work in Manual NAT rules",
        explanation: "Security zones will not work in Manual NAT rules, which require specific IP addresses and ports to be defined explicitly."
    },
    {
        term: "What are the three main components of Check Point security management architecture?",
        options: ["SmartConsole, Security Management Server, Security Gateway", "SmartConsole, Security Policy Server, Logs & Monitoring", "Smart Console, Standalone, Security Management Server", "Policy-Client, Security Management Server, Security Gateway"],
        def: "SmartConsole, Security Management Server, Security Gateway",
        explanation: "A arquitetura consiste no SmartConsole (UI), no Security Management Server (que guarda as políticas) e no Security Gateway (que faz o enforcement)."
    },
    {
        term: "Which software blade enables Access Control policies to accept, drop, or limit web site access based on user, group, and/or machine?",
        options: ["Identity Awareness", "Application Control", "Data Awareness", "Threat Emulation"],
        def: "Identity Awareness",
        explanation: "Identity Awareness provides granular control over who can access specific websites based on their identity (user, group, machine)."
    },
    {
        term: "Using the SmartConsole, which pre-defined Permission Profile should be assigned to an administrator that requires full access to audit all configurations without modifying them?",
        options: ["Super User", "Full Access", "Read Only All", "Editor"],
        def: "Read Only All",
        explanation: "The 'Read Only All' profile allows the user to view all configurations and settings but does not grant permission to make any changes."
    },
    {
        term: "Security Gateway software blades must be attached to what?",
        options: ["Security Gateway container", "Security Gateway", "Management server", "Management container"],
        def: "Security Gateway",
        explanation: "Software blades are directly attached to the Security Gateway itself in order to provide specific security functionalities (Firewall, IPS, VPN, etc)."
    },
    {
        term: "What are the two deployment options available for a security gateway?",
        options: ["Standalone and Distributed", "Local and Remote", "Bridge and Switch", "Cloud and Router"],
        def: "Standalone and Distributed",
        explanation: "Standalone deployment involves a single appliance handling management and gateway duties, while Distributed deployment separates them."
    },
    {
        term: "Which default Gaia user has full read/write access?",
        options: ["admin", "monitor", "altuser", "superuser"],
        def: "admin",
        explanation: "The 'admin' user in Gaia is specifically designed to have full read/write access by default."
    },
    {
        term: "Why is a Central License the preferred and recommended method of licensing?",
        options: ["Central Licensing ties to the IP address of the management server and is not dependent on the IP of any gateway in the event it changes.", "Central Licensing ties to the IP address of a gateway and can be changed to any gateway if needed.", "Central Licensing is the only option when deploying Gaia", "Central Licensing is actually not supported with Gaia."],
        def: "Central Licensing ties to the IP address of the management server and is not dependent on the IP of any gateway in the event it changes.",
        explanation: "Isso garante mais flexibilidade de design, permitindo substituir ou alterar gateways sem quebrar a estrutura principal de licenciamento."
    },
    {
        term: "Fill in the blanks: Gaia can be configured using _______ the ________.",
        options: ["GaiaUI; command line interface", "WebUI; Gaia Interface", "Gaia Interface; GaiaUI", "Command line interface; WebUI"],
        def: "Command line interface; WebUI",
        explanation: "Gaia can be configured using both the Command Line Interface (CLI) and the graphical WebUI (Gaia Portal)."
    },
    {
        term: "When dealing with policy layers, what two layer types can be utilized?",
        options: ["Inbound Layers and Outbound Layers", "Ordered Layers and Inline Layers", "R81.10 does not support Layers", "Structured Layers and Overlap Layers"],
        def: "Ordered Layers and Inline Layers",
        explanation: "O sistema permite usar Ordered Layers (avaliadas em sequência) e Inline Layers (sub-camadas embutidas dentro de uma regra específica)."
    },
    {
        term: "When comparing Stateful Inspection and Packet Filtering, what is a benefit that Stateful Inspection offers over Packet Filtering?",
        options: ["Stateful Inspection offers no benefits over Packet Filtering.", "Stateful Inspection does not use memory to record the protocol used by the connection.", "Stateful Inspection offers unlimited connections because of virtual memory usage.", "Only one rule is required for each connection."],
        def: "Only one rule is required for each connection.",
        explanation: "Stateful Inspection automatically maintains bidirectional connection state information, requiring only one rule per conexão, diferente do Packet Filtering."
    },
    {
        term: "Which of the following is NOT a valid application navigation tab in SmartConsole?",
        options: ["WEBUI & COMMAND LINE", "GATEWAYS & SERVERS", "SECURITY POLICIES", "LOGS & MONITOR"],
        def: "WEBUI & COMMAND LINE",
        explanation: "WEBUI & COMMAND LINE is not a tab. SmartConsole primarily focuses on Gateways & Servers, Security Policies, and Logs & Monitor."
    },
    {
        term: "Which type of Check Point license is tied to the IP address of a specific Security Gateway and cannot be transferred to a gateway that has a different IP address?",
        options: ["Corporate", "Local", "Formal", "Central"],
        def: "Local",
        explanation: "Local licenses are explicitly tied to the IP address of a specific Security Gateway e não podem ser movidas dinamicamente pelo SMS."
    },
    {
        term: "When enabling tracking on a rule, what is the default option?",
        options: ["Accounting Log", "Extended Log", "Detailed Log", "Log"],
        def: "Log",
        explanation: "O modo padrão é 'Log', que grava o evento na base da Check Point de forma silenciosa e captura dados básicos de tráfego."
    },
    {
        term: "An administrator can use section titles to more easily navigate between large rule bases. Which of these statements is FALSE?",
        options: ["Section titles are not sent to the gateway side.", "A Sectional Title can be used to disable multiple rules by disabling only the sectional title.", "Sectional Titles do not need to be created in the SmartConsole.", "These sections are simple visual divisions of the Rule Base and do not hinder the order of rule enforcement."],
        def: "A Sectional Title can be used to disable multiple rules by disabling only the sectional title.",
        explanation: "Section titles são puramente visuais. Eles não podem ser usados para desabilitar múltiplas regras de uma vez; cada regra deve ser desligada individualmente."
    },
    {
        term: "By default, which port is used to connect to the GAiA Portal?",
        options: ["4434", "80", "8080", "443"],
        def: "443",
        explanation: "A porta 443 é o padrão HTTPS usado para fornecer uma conexão web segura ao GAiA Portal."
    },
    {
        term: "In which scenario is it a valid option to transfer a license from one hardware device to another?",
        options: ["From a 4400 Appliance to an HP Open Server", "From an IBM Open Server to a 2200 Appliance", "From an IBM Open Server to an HP Open Server", "From a 4400 Appliance to a 2200 Appliance"],
        def: "From an IBM Open Server to an HP Open Server",
        explanation: "Transferir licenças entre dispositivos de hardware genéricos similares (Open Servers) de fabricantes diferentes é uma opção válida."
    },
    {
        term: "What is a role of Publishing?",
        options: ["The Security Management Server Installs the updated policy and the entire database on Security Gateways.", "The Security Management Server installs the updated session and the entire Rule Base on Security Gateways.", "Modifies network objects, such as servers, users, services, or IPS profiles, but not the Rule Base.", "The Publish operation sends the modifications made via SmartConsole in the private session and makes them public."],
        def: "The Publish operation sends the modifications made via SmartConsole in the private session and makes them public.",
        explanation: "Publishing consolida modificações feitas em uma sessão privada para torná-las públicas no banco de dados do SMS, antes de instalar a política."
    },
    {
        term: "True or False: More than one administrator can log into the Security Management Server with SmartConsole with write permission at the same time.",
        options: ["True, every administrator works in a session that is independent of the other administrators", "True, every administrator works on a different database that is independent of the other administrators", "False, only one administrator can login with write permission", "False, this feature has to be enabled in the Global Properties"],
        def: "True, every administrator works in a session that is independent of the other administrators",
        explanation: "O Check Point suporta administração concorrente, isolando o trabalho de cada administrador em sessões independentes simultâneas."
    },
    {
        term: "Which SmartConsole tab is used to monitor network and security performance?",
        options: ["Gateway Servers", "Manage Settings", "Security Policies", "Logs Monitor"],
        def: "Logs Monitor",
        explanation: "A aba Logs Monitor fornece logs em tempo real e relatórios sobre o tráfego de rede, eventos de segurança e performance."
    },
    {
        term: "Which tool allows you to monitor the top bandwidth on smart console?",
        options: ["SmartView Monitor", "Gateways & Severs Tab", "Smart Event", "Logs & Monitoring"],
        def: "SmartView Monitor",
        explanation: "SmartView Monitor fornece dados históricos e em tempo real sobre o tráfego da rede, incluindo a utilização exata da largura de banda (bandwidth)."
    },
    {
        term: "Name the file that is an electronically signed file used by Check Point to translate the features in the license into a code?",
        options: ["Contract file (.xml)", "cp.macro", "license File (.lie)", "Both License (.lic) and Contract (.xml) files"],
        def: "cp.macro",
        explanation: "O arquivo cp.macro é assinado eletronicamente e usado pelo sistema para traduzir os recursos adquiridos da licença em códigos funcionais no gateway."
    },
    {
        term: "A security zone is a group of one or more network interfaces from different centrally managed gateways. What is considered part of the zone?",
        options: ["The local directly connected subnet defined by the subnet IP and subnet mask.", "The firewall rule can be configured to include one or more subnets in a zone.", "Security Zones are not supported by Check Point firewalls.", "The zone is based on the network topology and determined according to where the interface leads to."],
        def: "The zone is based on the network topology and determined according to where the interface leads to.",
        explanation: "Uma Security Zone agrupa interfaces de diferentes gateways baseando-se na topologia da rede e no local/recurso para onde essas interfaces apontam."
    },
    {
        term: "Which Threat Prevention profile uses sanitization technology?",
        options: ["perimeter", "Cloud/data Center", "Guest Network", "Sandbox"],
        def: "perimeter",
        explanation: "O perfil 'Perimeter' é tipicamente desenhado para utilizar a tecnologia de sanitização (Threat Extraction), limpando documentos de scripts maliciosos antes que entrem na rede."
    },
    {
        term: "Choose what BEST describes users on Gaia Platform.",
        options: ["There are two default users and one cannot be deleted.", "There are two default users and neither can be deleted.", "There is one default user that can be deleted.", "There is one default user that cannot be deleted."],
        def: "There are two default users and neither can be deleted.",
        explanation: "O Gaia OS vem com dois usuários padrão de fábrica: 'admin' (com permissão total) e 'monitor' (apenas leitura). Nenhum dos dois pode ser deletado."
    },
    {
        term: "Which Check Point software blade monitors Check Point devices and provides a picture of network and security performance?",
        options: ["Application Control", "Monitoring", "Threat Emulation", "Logging and Status"],
        def: "Monitoring",
        explanation: "O Software Blade 'Monitoring' fornece uma visão unificada e em tempo real do status dos gateways e consumo de recursos físicos."
    },
    {
        term: "How many layers make up the TCP/IP model?",
        options: ["2", "6", "4", "7"],
        def: "4",
        explanation: "O modelo TCP/IP (DOD) é composto por 4 camadas: Camada de Aplicação, Camada de Transporte, Camada de Internet e Camada de Acesso à Rede."
    },
    {
        term: "Identity Awareness allows easy configuration for network access and auditing based on what three items?",
        options: ["Network location, the identity of a user and the identity of a machine.", "Log server IP address.", "Client machine IP address.", "Gateway proxy IP address."],
        def: "Network location, the identity of a user and the identity of a machine.",
        explanation: "O Identity Awareness cria políticas granulares conectando a origem ao usuário específico, à máquina que ele está usando e ao local da rede."
    },
    {
        term: "Fill in the blank: The position of an Implied rule is manipulated in the _______ window.",
        options: ["Global Properties", "Object Explorer", "NAT", "Firewall"],
        def: "Global Properties",
        explanation: "As Implied Rules (regras implícitas, como aceitar tráfego de controle) são ativadas e têm sua ordem configurada na aba Global Properties."
    },
    {
        term: "Both major kinds of NAT support Hide and Static NAT. However, one offers more flexibility. Which statement is true?",
        options: ["Automatic NAT can offer more flexibility than Manual NAT.", "Manual NAT can offer more flexibility than Automatic NAT.", "Dynamic NAT with Port Address Translation can offer more flexibility than Network Address Translation (NAT) Overloading.", "Dynamic Network Address Translation (NAT) Overloading can offer more flexibility than Port Address Translation."],
        def: "Manual NAT can offer more flexibility than Automatic NAT.",
        explanation: "O Manual NAT é muito mais flexível pois permite traduzir o Source e o Destination no mesmo pacote simultaneamente."
    },
    {
        term: "What command from the CLI would be used to view current licensing?",
        options: ["license view", "show license -s", "fw ctl tab -t license -s", "cplic print"],
        def: "cplic print",
        explanation: "O comando 'cplic print' é o padrão da CLI do Check Point para verificar validades e ler assinaturas das licenças ativas."
    },
    {
        term: "Fill in the blank: An Endpoint identity agent uses a _____ for user authentication.",
        options: ["Username/password or Kerberos Ticket", "Token", "Shared secret", "Certificate"],
        def: "Username/password or Kerberos Ticket",
        explanation: "O Endpoint Identity Agent confia em uma combinação direta de usuário/senha, ou em um ticket Kerberos transparente via Active Directory."
    },
    {
        term: "Where can administrator edit a list of trusted SmartConsole clients?",
        options: ["WebUI client logged to Security Management Server, SmartDashboard: Manage and Settings > Permissions and Administrators > Advanced > Trusted Clients, via cpconfig on a Security Gateway.", "Only using SmartConsole: Manage and Settings > Permissions and Administrators > Advanced > Trusted Clients.", "In cpconfig on a Security Management Server, in the WebUI logged into a Security Management Server, in SmartConsole: Manage and Settings > Permissions and Administrators > Advanced > Trusted Clients.", "cpconfig on a Security Management Server, in the WebUI logged into a Security Management Server."],
        def: "In cpconfig on a Security Management Server, in the WebUI logged into a Security Management Server, in SmartConsole: Manage and Settings > Permissions and Administrators > Advanced > Trusted Clients.",
        explanation: "A lista de IP's confiáveis de GUI Clients pode ser alterada via cpconfig (CLI), Gaia Portal (WebUI), ou dentro do próprio SmartConsole."
    },
    {
        term: "The competition between stateful inspection and proxies was based on performance, protocol support, and security. Considering stateful Inspections and Proxies, which statement is correct?",
        options: ["Proxies offer far more security because of being able to give visibility of the payload (the data).", "When it comes to performance, proxies were significantly faster than stateful inspection firewalls.", "When it comes to performance, stateful inspection was significantly faster than proxies.", "Stateful Inspection is limited to Layer 3 visibility, with no Layer 4 to Layer 7 visibility capabilities."],
        def: "When it comes to performance, stateful inspection was significantly faster than proxies.",
        explanation: "Por não precisar interromper e recriar as conexões nas duas pontas, os firewalls de Stateful Inspection oferecem um desempenho de rede vastamente superior."
    },
    {
        term: "An administrator wishes to use Application objects in a rule in their policy, but there are no Application objects listed as options to add when clicking the \"+\" to add new items to the \"Services & Applications\" column of a rule. What should be done to fix this?",
        options: ["The administrator should first create some applications to add to the rule.", "The administrator should drag-and-drop the needed Application objects from the Object Explorer into the new rule.", "The \"Application Control\" blade should be enabled on a gateway.", "Applications & URL Filtering should first be enabled on the policy layer where the rule is being created."],
        def: "Applications & URL Filtering should first be enabled on the policy layer where the rule is being created.",
        explanation: "O console não permitirá adicionar essas opções na base de regras se a camada da política (Policy Layer) não for configurada para aceitar os Blades de Applications & URL Filtering."
    },
    {
        term: "When an Admin logs into SmartConsole and sees a lock icon on a gateway object and cannot edit that object, what does that indicate?",
        options: ["Another Admin has made an edit to that object and has yet to publish the change.", "The Admin would need to login to Read-Only mode", "The gateway is not powered on.", "Incorrect routing to reach the gateway."],
        def: "Another Admin has made an edit to that object and has yet to publish the change.",
        explanation: "O ícone de cadeado indica que a base de dados referente a aquele objeto foi bloqueada ('locked') por uma sessão concorrente não publicada de outro administrador."
    },
    {
        term: "Check Point licenses come in two forms. What are those forms?",
        options: ["Security Gateway and Security Management.", "Access Control and Threat Prevention.", "On-premise and Public Cloud.", "Central and Local."],
        def: "Central and Local.",
        explanation: "As licenças são divididas em Local (amarrada diretamente ao IP do Gateway) ou Central (amarrada ao IP do SMS, sendo distribuída aos gateways)."
    },
    {
        term: "In which scenario will an administrator need to manually define Proxy ARP?",
        options: ["When they configure an \"Automatic Hide NAT\" which translates to an IP address that does not belong to one of the firewall's interfaces.", "When they configure a \"Manual Hide NAT\" which translates to an IP address that belongs to one of the firewall's interfaces.", "When they configure a \"Manual Static NAT\" which translates to an IP address that does not belong to one of the firewall's interfaces.", "When they configure an \"Automatic Static NAT\" which translates to an IP address that does not belong to one of the firewall's interfaces."],
        def: "When they configure a \"Manual Static NAT\" which translates to an IP address that does not belong to one of the firewall's interfaces.",
        explanation: "Quando um Manual NAT é usado para um IP publicado que não está fisicamente configurado na interface, o Proxy ARP local permite que o firewall responda aos chamados daquele IP."
    },
    {
        term: "Which of these is NOT a feature or benefit of Application Control?",
        options: ["Scans the content of files being downloaded by users in order to make policy decisions.", "Automatically identify trusted software that has authorization to run", "Eliminate unknown and unwanted applications in your network to reduce IT complexity and application risk.", "Identify and control which applications are in your IT environment and which to add to the IT environment."],
        def: "Scans the content of files being downloaded by users in order to make policy decisions.",
        explanation: "O Application Control olha a assinatura da aplicação. Fazer scanning profundo do conteúdo de arquivos é função do Anti-Virus e Threat Emulation."
    },
    {
        term: "Which of the following is used to initially create trust between a Gateway and Security Management Server?",
        options: ["Internal Certificate Authority", "One-time Password", "Certificate", "Token"],
        def: "One-time Password",
        explanation: "O SIC (Secure Internal Communication) é estabelecido inicialmente através de uma Activation Key (One-time Password)."
    },
    {
        term: "Fill in the blanks: The _______ collects logs and sends them to the _______.",
        options: ["Security management server; Security Gateway", "Log server; Security Gateway", "Log server; security management server", "Security Gateways; log server"],
        def: "Security Gateways; log server",
        explanation: "Os Security Gateways geram e enviam ativamente seus logs de eventos para a base indexada do Log Server."
    },
    {
        term: "When a SAM rule is required on Security Gateway to quickly block suspicious connections which are not restricted by the Security Policy, what actions does the administrator need to take?",
        options: ["The policy type SAM must be added to the Policy Package and a new SAM rule must be applied. Simply Publishing the changes applies the SAM rule on the firewall.", "The administrator should open the LOGS & MONITOR view and find the relevant log. Right clicking on the log entry will show the Create New SAM rule option.", "SmartView Monitor should be opened and then the SAM rule/s can be applied immediately. Installing policy is not required.", "The administrator must work on the firewall CLI (for example with SSH and PuTTY) and the command 'sam block' must be used with the right parameters."],
        def: "SmartView Monitor should be opened and then the SAM rule/s can be applied immediately. Installing policy is not required.",
        explanation: "As regras SAM (Suspicious Activity Monitoring) são comandos emergenciais que bloqueiam tráfego imediatamente via SmartView Monitor, sem necessidade de recompilar políticas de Firewall."
    },
    {
        term: "Which of the following is NOT a component of a Distinguished Name?",
        options: ["Common Name", "Organizational Unit", "User container", "Country"],
        def: "User container",
        explanation: "Em autenticação LDAP, os nomes consistem em CN (Common Name), OU (Organizational Unit) e C (Country). 'User Container' não faz parte da estrutura DN oficial."
    },
    {
        term: "A network administrator has informed you that they have identified a malicious host on the network, and instructed you to block it. Corporate policy dictates that firewall policy changes cannot be made at this time. What tool can you use to block this traffic?",
        options: ["Anti-Malware protection", "Anti-Bot protection", "Suspicious Activity Monitoring (SAM) rules", "Policy-based routing"],
        def: "Suspicious Activity Monitoring (SAM) rules",
        explanation: "O SAM permite interromper tráfego emergencial no firewall sem a necessidade de alterar a base de regras e instalar uma nova política em produção."
    },
    {
        term: "How can the changes made by an administrator before publishing the session be seen by a Super User administrator?",
        options: ["From Manage and Settings > Sessions, right click on the session and click 'View Changes...'.", "By impersonating the administrator with the 'Login as...' option.", "From the SmartView Tracker audit log.", "They cannot be seen."],
        def: "From Manage and Settings > Sessions, right click on the session and click 'View Changes...'.",
        explanation: "Administradores com permissão de Super User podem auditar sessões e visualizar o que outros usuários modificaram antes da publicação final."
    },
    {
        term: "What is the main objective when using Application Control?",
        options: ["To see what users are doing.", "To filter out specific content.", "To assist the firewall blade with handling traffic.", "Ensure security and privacy of information."],
        def: "To filter out specific content.",
        explanation: "O grande objetivo do App Control é agir nas camadas superiores, filtrando o comportamento web e conteúdos específicos acessados pelos usuários."
    },
    {
        term: "To provide updated malicious data signatures to all Threat Prevention blades, the Threat Prevention gateway does what with the data?",
        options: ["Delete the data to ensure an analysis of the data is done each time.", "Share the data to the ThreatCloud for use by other Threat Prevention blades.", "Cache the data to speed up its own function.", "Log the traffic for Administrator viewing."],
        def: "Share the data to the ThreatCloud for use by other Threat Prevention blades.",
        explanation: "A ThreatCloud atua como uma inteligência mestre colaborativa. Os gateways enviam arquivos e assinaturas maliciosas, enriquecendo a base para toda a comunidade global Check Point."
    },
    {
        term: "You have enabled \"Extended Log\" as a tracking option to a security rule. However, you are still not seeing any data type information. What is the MOST likely reason?",
        options: ["Content Awareness is not enabled.", "Identity Awareness is not enabled.", "Logging has disk space issues", "Log Trimming is enabled."],
        def: "Content Awareness is not enabled.",
        explanation: "A visualização de atributos de arquivos e 'data types' nos logs depende de ativar e ligar a engrenagem do Content Awareness no firewall."
    },
    {
        term: "Which policy type is used to enforce bandwidth and traffic control rules?",
        options: ["Threat Emulation", "QoS", "Access Control", "Threat Prevention"],
        def: "QoS",
        explanation: "A modelagem de tráfego, garantia de banda e priorização de pacotes (Quality of Service) é configurada integralmente nas regras da aba QoS."
    },
    {
        term: "How do logs change when the \"Accounting\" tracking option is enabled on a traffic rule?",
        options: ["Provides log details view email to the Administrator.", "Involved traffic logs are updated every 10 minutes to show how much data has passed on the connection.", "Provides additional information to the connected user.", "Involved traffic logs will be forwarded to a log server."],
        def: "Involved traffic logs are updated every 10 minutes to show how much data has passed on the connection.",
        explanation: "O modo Accounting consolida o volume de bytes transferidos e envia um update para o Log Server a cada 10 minutos."
    },
    {
        term: "Which of the following is NOT an authentication scheme used for accounts created through SmartConsole?",
        options: ["SecurID", "RADIUS", "Security questions", "Check Point password"],
        def: "Security questions",
        explanation: "O SmartConsole aceita provedores externos como RADIUS, TACACS, e Check Point Password, mas não suporta metodologias de 'Security Questions'."
    },
    {
        term: "The Online Activation method is available for Check Point manufactured appliances. How does the administrator use the Online Activation method?",
        options: ["Using the Gaia First Time Configuration Wizard, the appliance connects to the Check Point User Center and downloads all necessary licenses and contracts.", "No action is required if the firewall has internet access and a DNS server to resolve domain names.", "The SmartLicensing GUI tool must be launched from the SmartConsole for the Online Activation tool to start automatically.", "The cpinfo command must be run on the firewall with the switch -online-license-activation."],
        def: "Using the Gaia First Time Configuration Wizard, the appliance connects to the Check Point User Center and downloads all necessary licenses and contracts.",
        explanation: "Se a appliance possuir acesso à internet no Boot Inicial, o First Time Wizard se conecta ao User Center e puxa os contratos de licenciamento automaticamente."
    },
    {
        term: "What is the purpose of Captive Portal?",
        options: ["It provides remote access to SmartConsole", "It authenticates users, allowing them access to the Internet and corporate resources", "It manages user permission in SmartConsole", "It authenticates users, allowing them access to the Gaia OS"],
        def: "It authenticates users, allowing them access to the Internet and corporate resources",
        explanation: "O portal cativo atua via Identity Awareness, interceptando tráfego HTTP de usuários desconhecidos e exigindo uma autenticação antes de aplicar as regras de Access Control adequadas."
    },
    {
        term: "Access roles allow the firewall administrator to configure network access according to:",
        options: ["users and user groups.", "a combination of computer or computer groups and networks.", "remote access clients.", "All of the above."],
        def: "All of the above.",
        explanation: "O Access Role é um grupo flexível que pode combinar usuários e grupos de AD, IPs ou perfis de acesso remoto (VPN) na mesma regra."
    },
    {
        term: "Which of the following is NOT an advantage to using multiple LDAP servers?",
        options: ["You achieve compartmentalization by allowing a large number of users to be distributed across several servers", "You achieve a faster access time by placing LDAP servers containing the database at remote sites", "You gain High Availability by replicating the same information on several servers", "Information on a user is hidden, yet distributed across several servers."],
        def: "Information on a user is hidden, yet distributed across several servers.",
        explanation: "Servidores LDAP replicam e distribuem as informações de forma clara em HA e sites remotos; eles não ocultam informações espalhando-as parcialmente pela rede."
    },
    {
        term: "Which two Identity Awareness daemons are used to support identity sharing?",
        options: ["Policy Activation Point (PAP) and Policy Decision Point (PDP)", "Policy Enforcement Point (PEP) and Policy Manipulation Point (PMP)", "Policy Decision Point (PDP) and Policy Enforcement Point (PEP)", "Policy Manipulation Point (PMP) and Policy Activation Point (PAP)"],
        def: "Policy Decision Point (PDP) and Policy Enforcement Point (PEP)",
        explanation: "PDP é a engine que consulta os diretórios de identidade, enquanto PEP é a engine do Gateway local que obriga o tráfego a seguir a política para aquela identidade."
    },
    {
        term: "Which of the following is NOT supported by Bridge Mode on the Check Point Security Gateway?",
        options: ["Antivirus", "NAT", "Application Control", "Data Loss Prevention"],
        def: "NAT",
        explanation: "O Bridge Mode opera de forma transparente em Camada 2. Tradução de NAT (Camada 3) é incompatível com essa topologia."
    },
    {
        term: "Which product correlates logs and detects security threats, providing a centralized display of potential attack patterns from all network devices?",
        options: ["SmartEvent", "SmartUpdate", "SmartDashboard", "SmartView Monitor"],
        def: "SmartEvent",
        explanation: "SmartEvent engole terabytes de registros em forma de lista e os correlaciona, detectando padrões avançados de ataque e exibindo-os de forma inteligente."
    },
    {
        term: "What are the Threat Prevention software components available on the Check Point Security Gateway?",
        options: ["IPS, Anti-Bot, Anti-Virus, SandBlast and Macro Extraction", "IPS, Threat Emulation and Threat Extraction", "IPS, Anti-Bot, Anti-Virus, Threat Emulation and Threat Extraction", "IDS, Forensics, Anti-Virus, Sandboxing"],
        def: "IPS, Anti-Bot, Anti-Virus, Threat Emulation and Threat Extraction",
        explanation: "Estes são os cinco blades clássicos que compõem o motor completo de proteção Check Point Next-Generation Threat Extraction (NGTX)."
    },
    {
        term: "DLP and Geo Policy are examples of what type of Policy?",
        options: ["Shared Policies", "Inspection Policies", "Standard Policies", "Unified Policies"],
        def: "Shared Policies",
        explanation: "DLP e Geo Policy operam fora da tradicional regra base de camadas (Access Control/Threat Prevention), sendo regras universais compartilhadas que afetam como o tráfego de múltiplas frentes é tratado globalmente."
    },
    {
        term: "The Gateway Status view in SmartConsole shows the overall status of Security Gateways and Software Blades. What does the Status Attention mean?",
        options: ["The gateway and all its Software Blades are working properly.", "At least one Software Blade has a minor issue, but the gateway works.", "Cannot reach the Security Gateway.", "Cannot make SIC between the Security Management Server and the Security Gateway"],
        def: "At least one Software Blade has a minor issue, but the gateway works.",
        explanation: "A bolinha amarela (Attention) sinaliza que o firewall está ativo e roteando, porém há um erro secundário em um dos módulos em execução (exemplo: módulo Anti-bot não consegue baixar update)."
    },
    {
        term: "The default shell of the Gaia CLI is cli.sh. How do you change from the cli.sh shell to the advanced shell to run Linux commands?",
        options: ["Execute the command 'enable' in the cli.sh shell", "Execute the 'exit' command in the cli.sh shell", "Execute the command 'expert' in the cli.sh shell", "Execute the 'conf t' command in the cli.sh shell"],
        def: "Execute the command 'expert' in the cli.sh shell",
        explanation: "O comando 'expert' libera o usuário do shell restrito 'clish' e permite o acesso profundo e raiz aos comandos Linux originais do Gaia OS."
    },
    {
        term: "In order for changes made to policy to be enforced by a Security Gateway, what action must an administrator perform?",
        options: ["Install policy", "Save changes", "Publish changes", "Install database"],
        def: "Install policy",
        explanation: "O comando Publish apenas escreve a mudança na base de dados (SMS). Apenas o 'Install Policy' empurra o código da regra efetivamente para o Kernel do firewall."
    },
    {
        term: "Fill in the blanks: The Application Layer Firewalls inspect traffic through the ______ layer(s) of the TCP/IP model and up to and including the ______ layer.",
        options: ["First two; Transport", "Lower; Application", "Upper; Application", "First two; Internet"],
        def: "Lower; Application",
        explanation: "A Inspeção Profunda atua em todo o escopo do pacote, lendo desde as camadas inferiores (Lower) de transporte até os payloads da camada superior (Application)."
    },
    {
        term: "In SmartEvent, a correlation unit (CU) is used to do what?",
        options: ["Collect security gateway logs, Index the logs and then compress the logs.", "Send SAM block rules to the firewalls during a DOS attack.", "Analyze log entries and identify events.", "Receive firewall and other software blade logs in a region and forward them to the primary log server."],
        def: "Analyze log entries and identify events.",
        explanation: "A Correlation Unit (CU) é o motor que filtra linhas isoladas de log para encontrar assinaturas combinadas que caracterizam um evento real de segurança."
    },
    {
        term: "Fill in the blank: The _____ feature allows administrators to share a policy with other policy packages.",
        options: ["Concurrent policy packages", "Global Policies", "Shared policies", "Concurrent policies"],
        def: "Shared policies",
        explanation: "O uso de políticas compartilhadas previne o administrador de ter que refazer manualmente o mesmo core de políticas de segurança em diferentes gateways da corporação."
    },
    {
        term: "Fill in the blanks: In _____ NAT, Only the ________ is translated.",
        options: ["Simple; source", "Static; source", "Hide; destination", "Hide; source"],
        def: "Hide; source",
        explanation: "No Hide NAT (também conhecido como Masquerade ou PAT), apenas o endereço de origem (source) de clientes internos é traduzido para um único endereço público ao sair para a Internet."
    },
    {
        term: "How many users can have read/write access in Gaia Operating System at one time?",
        options: ["Two", "One", "Infinite", "Three"],
        def: "One",
        explanation: "Para evitar conflitos, o Gaia OS emprega um sistema de Lock exclusivo. Se um administrador estiver gravando alterações na CLI, outro que acessar a WebUI será bloqueado para gravação (podendo apenas ler)."
    }
    
];