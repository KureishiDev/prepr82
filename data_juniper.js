const dataJuniper = [
  {
    "qid": 1,
    "term": "A hub receives a frame on one of its ports and repeats it out every other port. This causes all ports connected to that hub to belong to which type of domain?",
    "def": "Collision domain",
    "options": [
      "Broadcast domain",
      "Collision domain",
      "Routing domain",
      "Administrative domain"
    ],
    "explanation": "A hub operates at Layer 1 and does not segment traffic; all connected ports share the same physical medium, forming a single collision domain.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Um hub recebe um quadro em uma de suas portas e o repete em todas as outras portas. Isso faz com que todas as portas conectadas a esse hub pertençam a que tipo de domínio?",
    "explanation_pt": "Um hub opera na Camada 1 e não segmenta o tráfego; todas as portas conectadas compartilham o mesmo meio físico, formando um único domínio de colisão."
  },
  {
    "qid": 2,
    "term": "Which device, by default, segments collision domains on a per-port basis while keeping all ports in the same broadcast domain?",
    "def": "Layer 2 Ethernet switch",
    "options": [
      "Router",
      "Layer 2 Ethernet switch",
      "Hub",
      "Application-layer firewall"
    ],
    "explanation": "An L2 switch creates a separate collision domain per port, but all ports in the same VLAN remain in the same broadcast domain.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual dispositivo, por padrão, segmenta domínios de colisão por porta, mantendo todas as portas no mesmo domínio de broadcast?",
    "explanation_pt": "Um switch L2 cria um domínio de colisão separado por porta, mas todas as portas na mesma VLAN permanecem no mesmo domínio de broadcast."
  },
  {
    "qid": 3,
    "term": "What is the primary function of a router in an IP network?",
    "def": "Forward packets between different networks based on the destination IP address",
    "options": [
      "Forward frames based on the destination MAC address",
      "Forward packets between different networks based on the destination IP address",
      "Translate domain names into IP addresses",
      "Filter traffic based solely on the source TCP port"
    ],
    "explanation": "Routers operate at Layer 3 and make forwarding decisions based on the destination IP address, interconnecting distinct networks.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a função principal de um roteador em uma rede IP?",
    "explanation_pt": "Os roteadores operam na Camada 3 e tomam decisões de encaminhamento com base no endereço IP de destino, interconectando redes distintas."
  },
  {
    "qid": 4,
    "term": "Which protocol is used to resolve an IPv4 address to its corresponding MAC address on the same local network?",
    "def": "ARP",
    "options": [
      "DNS",
      "ARP",
      "DHCP",
      "ICMP"
    ],
    "explanation": "ARP (Address Resolution Protocol) maps IPv4 addresses to MAC addresses within the same network segment.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual protocolo é usado para resolver um endereço IPv4 para seu endereço MAC correspondente na mesma rede local?",
    "explanation_pt": "ARP (Protocolo de resolução de endereço) mapeia endereços IPv4 para endereços MAC dentro do mesmo segmento de rede."
  },
  {
    "qid": 5,
    "term": "How many bits make up an IPv6 address?",
    "def": "128 bits",
    "options": [
      "32 bits",
      "64 bits",
      "128 bits",
      "48 bits"
    ],
    "explanation": "An IPv6 address is 128 bits long, compared to the 32 bits of an IPv4 address.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Quantos bits constituem um endereço IPv6?",
    "explanation_pt": "Um endereço IPv6 tem 128 bits, em comparação com os 32 bits de um endereço IPv4."
  },
  {
    "qid": 6,
    "term": "Given a /27 mask, how many usable host addresses exist in each subnet?",
    "def": "30",
    "options": [
      "14",
      "30",
      "62",
      "126"
    ],
    "explanation": "/27 leaves 5 host bits (32 - 27 = 5), giving 2^5 = 32 total addresses, minus 2 (network and broadcast) = 30 usable host addresses.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Dada uma máscara /27, quantos endereços de host utilizáveis ​​existem em cada sub-rede?",
    "explanation_pt": "/27 deixa 5 bits de host (32 - 27 = 5), fornecendo 2 ^ 5 = 32 endereços no total, menos 2 (rede e transmissão) = 30 endereços de host utilizáveis."
  },
  {
    "qid": 7,
    "term": "A router has the routes 10.0.0.0/8, 10.1.0.0/16, and 10.1.1.0/24 in its table for the same destination network. Upon receiving a packet destined to 10.1.1.5, which route will be used?",
    "def": "10.1.1.0/24, because it is the most specific match (longest match)",
    "options": [
      "10.0.0.0/8, because it is the first entry in the table",
      "10.1.0.0/16, because it has intermediate preference",
      "10.1.1.0/24, because it is the most specific match (longest match)",
      "All three will be used simultaneously via load balancing"
    ],
    "explanation": "Junos, like most IP routers, always selects the route with the longest matching mask for the destination — the 'longest match' rule.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Um roteador possui as rotas 10.0.0.0/8, 10.1.0.0/16 e 10.1.1.0/24 em sua tabela para a mesma rede de destino. Ao receber um pacote destinado a 10.1.1.5, qual rota será utilizada?",
    "explanation_pt": "O Junos, como a maioria dos roteadores IP, sempre seleciona a rota com a máscara de correspondência mais longa para o destino — a regra de “correspondência mais longa”."
  },
  {
    "qid": 8,
    "term": "What is the primary purpose of supernetting (route aggregation)?",
    "def": "Combine several contiguous networks into a single route entry, reducing the size of the routing table",
    "options": [
      "Increase the number of hosts in a single subnet",
      "Combine several contiguous networks into a single route entry, reducing the size of the routing table",
      "Encrypt traffic between two networks",
      "Split a large network into smaller subnets"
    ],
    "explanation": "Supernetting (aggregation) summarizes multiple smaller, contiguous networks into a single, broader route, reducing the number of entries in the routing table.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é o objetivo principal da super-rede (agregação de rotas)?",
    "explanation_pt": "A super-rede (agregação) resume múltiplas redes menores e contíguas em uma rota única e mais ampla, reduzindo o número de entradas na tabela de roteamento."
  },
  {
    "qid": 9,
    "term": "Which of the following correctly describes a connection-oriented protocol?",
    "def": "TCP, which establishes a session via a three-way handshake before sending data",
    "options": [
      "UDP, which sends datagrams without establishing a prior session",
      "TCP, which establishes a session via a three-way handshake before sending data",
      "ICMP, used only for diagnostics",
      "ARP, which resolves Layer 2 addresses"
    ],
    "explanation": "TCP is connection-oriented: it establishes a session (three-way handshake) before exchanging data and guarantees reliable delivery. UDP is connectionless.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual das alternativas a seguir descreve corretamente um protocolo orientado a conexão?",
    "explanation_pt": "O TCP é orientado à conexão: estabelece uma sessão (handshake triplo) antes da troca de dados e garante uma entrega confiável. UDP não tem conexão."
  },
  {
    "qid": 10,
    "term": "Which statement best describes the general concept of CoS (Class of Service) in a network?",
    "def": "A set of techniques used to classify and treat traffic differently, prioritizing certain flows over others",
    "options": [
      "A packet encryption mechanism",
      "A set of techniques used to classify and treat traffic differently, prioritizing certain flows over others",
      "A dynamic routing protocol",
      "A method for automatically assigning IP addresses"
    ],
    "explanation": "CoS refers to mechanisms for classifying, marking, queuing, and prioritizing traffic so different types of data are treated according to their importance or sensitivity to delay.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual afirmação descreve melhor o conceito geral de CoS (Classe de Serviço) em uma rede?",
    "explanation_pt": "CoS refere-se a mecanismos para classificar, marcar, enfileirar e priorizar o tráfego para que diferentes tipos de dados sejam tratados de acordo com sua importância ou sensibilidade ao atraso."
  },
  {
    "qid": 11,
    "term": "Convert the subnet mask 255.255.255.192 into binary for its last octet.",
    "def": "11000000",
    "options": [
      "11100000",
      "11110000",
      "11000000",
      "11111000"
    ],
    "explanation": "255.255.255.192 corresponds to /26; the last octet in binary is 11000000 (2 network bits set in the last octet).",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Converta a máscara de sub-rede 255.255.255.192 em binário para seu último octeto.",
    "explanation_pt": "255.255.255.192 corresponde a /26; o último octeto em binário é 11000000 (2 bits de rede definidos no último octeto)."
  },
  {
    "qid": 12,
    "term": "Which statement best describes a broadcast domain?",
    "def": "A set of devices that receive broadcast frames sent by any member of the group",
    "options": [
      "A group of devices competing for the same physical medium to transmit data",
      "A set of devices that receive broadcast frames sent by any member of the group",
      "A segment isolated by a firewall",
      "A set of IP addresses reserved for private use"
    ],
    "explanation": "A broadcast domain is the set of devices that receives broadcast frames originated by any of them; routers, by default, do not forward broadcasts between domains.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual afirmação descreve melhor um domínio de transmissão?",
    "explanation_pt": "Um domínio de broadcast é o conjunto de dispositivos que recebe quadros de broadcast originados por qualquer um deles; os roteadores, por padrão, não encaminham transmissões entre domínios."
  },
  {
    "qid": 13,
    "term": "In Junos OS, which component is responsible for running routing protocols and maintaining the routing table?",
    "def": "Routing Engine (RE)",
    "options": [
      "Packet Forwarding Engine (PFE)",
      "Routing Engine (RE)",
      "Line card ASIC",
      "Switch fabric"
    ],
    "explanation": "The Routing Engine (RE) is the control plane — it runs Junos OS processes and routing protocols, and builds the routing table (RIB).",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "No Junos OS, qual componente é responsável por executar protocolos de roteamento e manter a tabela de roteamento?",
    "explanation_pt": "O Mecanismo de Roteamento (RE) é o plano de controle — ele executa processos e protocolos de roteamento do Junos OS e cria a tabela de roteamento (RIB)."
  },
  {
    "qid": 14,
    "term": "Which Junos OS component is responsible for forwarding transit traffic based on the Forwarding Information Base (FIB)?",
    "def": "Packet Forwarding Engine (PFE)",
    "options": [
      "Routing Engine (RE)",
      "Packet Forwarding Engine (PFE)",
      "CLI daemon (mgd)",
      "Chassis daemon (chassisd)"
    ],
    "explanation": "The PFE (forwarding plane) is responsible for the actual forwarding of transit packets, using the FIB compiled from the RE's RIB.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual componente do Junos OS é responsável pelo encaminhamento do tráfego de trânsito com base na Forwarding Information Base (FIB)?",
    "explanation_pt": "O PFE (forwarding plane) é responsável pelo próprio encaminhamento dos pacotes de trânsito, utilizando o FIB compilado a partir do RIB da RE."
  },
  {
    "qid": 15,
    "term": "What is the main advantage of Junos OS separating the control plane from the forwarding plane?",
    "def": "It allows issues in route processing to avoid immediately disrupting the forwarding of traffic already in progress, increasing stability",
    "options": [
      "It reduces hardware cost",
      "It allows issues in route processing to avoid immediately disrupting the forwarding of traffic already in progress, increasing stability",
      "It eliminates the need for configuration",
      "It prevents any type of denial-of-service attack"
    ],
    "explanation": "Separating the control plane (RE) from the forwarding plane (PFE) increases stability: even if the RE is under load or restarting, the PFE can keep forwarding traffic already programmed into the FIB.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a principal vantagem do Junos OS em separar o plano de controle do plano de encaminhamento?",
    "explanation_pt": "Separar o plano de controle (RE) do plano de encaminhamento (PFE) aumenta a estabilidade: mesmo que o RE esteja sob carga ou reiniciando, o PFE pode continuar encaminhando o tráfego já programado no FIB."
  },
  {
    "qid": 16,
    "term": "Traffic destined to the router itself (for example, an SSH session to the management interface) is classified in Junos as:",
    "def": "Exception traffic",
    "options": [
      "Transit traffic",
      "Exception traffic",
      "Mandatory multicast traffic",
      "Replication traffic"
    ],
    "explanation": "Exception traffic is traffic that must be processed by the Routing Engine (not simply forwarded), such as packets destined to the device itself or requiring special handling.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O tráfego destinado ao próprio roteador (por exemplo, uma sessão SSH para a interface de gerenciamento) é classificado no Junos como:",
    "explanation_pt": "O tráfego de exceção é o tráfego que deve ser processado pela Mecanismo de Roteamento (não simplesmente encaminhado), como pacotes destinados ao próprio dispositivo ou que exigem tratamento especial."
  },
  {
    "qid": 17,
    "term": "Traffic that simply passes through the router, entering one interface and exiting another without being destined to the device itself, is called:",
    "def": "Transit traffic",
    "options": [
      "Exception traffic",
      "Transit traffic",
      "Control traffic",
      "Management traffic"
    ],
    "explanation": "Transit traffic is traffic the PFE simply forwards between interfaces, without needing intervention from the control plane.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O tráfego que simplesmente passa pelo roteador, entrando em uma interface e saindo de outra sem ser destinado ao próprio dispositivo, é denominado:",
    "explanation_pt": "Tráfego de trânsito é o tráfego que o PFE simplesmente encaminha entre interfaces, sem necessidade de intervenção do plano de controle."
  },
  {
    "qid": 18,
    "term": "Regarding the Junos OS software architecture, which statement is correct?",
    "def": "Each process (daemon) runs in isolation, and a failure in one process does not necessarily bring down the entire system",
    "options": [
      "Each process (daemon) runs in isolation, and a failure in one process does not necessarily bring down the entire system",
      "The entire system runs as a single monolithic process",
      "There is no separation between routing processes and the user-interface process",
      "Junos OS provides no process isolation"
    ],
    "explanation": "Junos OS is modular: each function (routing, management interface, chassis, etc.) runs as a separate daemon, which improves overall system resiliency.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Em relação à arquitetura de software Junos OS, qual afirmação está correta?",
    "explanation_pt": "O Junos OS é modular: cada função (roteamento, interface de gerenciamento, chassi etc.) é executada como um daemon separado, o que melhora a resiliência geral do sistema."
  },
  {
    "qid": 19,
    "term": "In which Junos OS plane does the routing table (RIB) get built and maintained from protocols such as OSPF and BGP?",
    "def": "Control plane",
    "options": [
      "Forwarding plane",
      "Control plane",
      "Physical data plane",
      "Management plane exclusively"
    ],
    "explanation": "The control plane, running on the Routing Engine, is responsible for exchanging routing information and building the RIB.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Em qual plano do Junos OS a tabela de roteamento (RIB) é criada e mantida a partir de protocolos como OSPF e BGP?",
    "explanation_pt": "O plano de controle, executado na Mecanismo de Roteamento, é responsável pela troca de informações de roteamento e pela construção do RIB."
  },
  {
    "qid": 20,
    "term": "Which option best represents the role of the Packet Forwarding Engine (PFE) in the daily operation of a Junos router?",
    "def": "Compile and use the Forwarding Information Base (FIB) to forward transit packets at high speed",
    "options": [
      "Render the J-Web graphical interface",
      "Compile and use the Forwarding Information Base (FIB) to forward transit packets at high speed",
      "Store candidate configuration files",
      "Authenticate users accessing the CLI"
    ],
    "explanation": "The PFE is optimized in hardware/software for high-speed packet forwarding using the FIB derived from the routing table.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual opção representa melhor a função do Packet Forwarding Engine (PFE) na operação diária de um roteador Junos?",
    "explanation_pt": "O PFE é otimizado em hardware/software para encaminhamento de pacotes em alta velocidade usando o FIB derivado da tabela de roteamento."
  },
  {
    "qid": 21,
    "term": "What are the two main modes of the Junos OS CLI?",
    "def": "Operational mode and configuration mode",
    "options": [
      "User mode and privileged mode",
      "Operational mode and configuration mode",
      "Basic mode and advanced mode",
      "Local mode and remote mode"
    ],
    "explanation": "The Junos CLI has two main modes: operational mode (monitoring, show commands, etc.) and configuration mode (making changes to the device).",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Quais são os dois modos principais da CLI do Junos OS?",
    "explanation_pt": "O Junos CLI possui dois modos principais: modo operacional (monitoramento, comandos show, etc.) e modo de configuração (fazer alterações no dispositivo)."
  },
  {
    "qid": 22,
    "term": "From operational mode, which command takes the user into configuration mode?",
    "def": "configure",
    "options": [
      "edit",
      "configure",
      "set",
      "enable"
    ],
    "explanation": "The 'configure' command (or 'configure exclusive' / 'configure private') switches from operational mode to configuration mode.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "No modo operacional, qual comando leva o usuário ao modo de configuração?",
    "explanation_pt": "O comando 'configure' (ou 'configure exclusivo' / 'configure private') muda do modo operacional para o modo de configuração."
  },
  {
    "qid": 23,
    "term": "In Junos configuration mode, which command makes the candidate configuration become the new active configuration on the device?",
    "def": "commit",
    "options": [
      "save",
      "commit",
      "apply",
      "activate"
    ],
    "explanation": "The 'commit' command applies the candidate configuration, making it the active, running configuration on the device.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "No modo de configuração Junos, qual comando faz com que a configuração candidata se torne a nova configuração ativa no dispositivo?",
    "explanation_pt": "O comando 'commit' aplica a configuração candidata, tornando-a a configuração ativa e em execução no dispositivo."
  },
  {
    "qid": 24,
    "term": "What is the purpose of the 'commit confirmed' command?",
    "def": "Apply the candidate configuration, but automatically revert to the previous one if a follow-up commit is not confirmed within a defined time",
    "options": [
      "Save the configuration permanently with no possibility of rollback",
      "Apply the candidate configuration, but automatically revert to the previous one if a follow-up commit is not confirmed within a defined time",
      "Display differences between the active and candidate configurations",
      "Delete the rescue configuration"
    ],
    "explanation": "'commit confirmed' applies the change, but if a confirming commit is not issued within the timeout (default 10 minutes), the system automatically rolls back — preventing an administrator from being locked out by a configuration mistake.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito do comando 'commit confirmado'?",
    "explanation_pt": "'commit confirmado' aplica a alteração, mas se um commit de confirmação não for emitido dentro do tempo limite (padrão 10 minutos), o sistema reverte automaticamente — evitando que um administrador seja bloqueado por um erro de configuração."
  },
  {
    "qid": 25,
    "term": "Which command reverts the active configuration to a previous version stored in the commit history?",
    "def": "rollback",
    "options": [
      "revert",
      "rollback",
      "restore",
      "undo"
    ],
    "explanation": "The 'rollback' command, optionally followed by a number, restores a candidate configuration from the history of previously committed configurations.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando reverte a configuração ativa para uma versão anterior armazenada no histórico de commits?",
    "explanation_pt": "O comando 'rollback', opcionalmente seguido por um número, restaura uma configuração candidata do histórico de configurações previamente confirmadas."
  },
  {
    "qid": 26,
    "term": "Which Junos pipe command displays only the output lines that contain a given text pattern?",
    "def": "show | match",
    "options": [
      "show | display",
      "show | match",
      "show | count",
      "show | except"
    ],
    "explanation": "The '| match <pattern>' pipe filters command output, showing only the lines that match the given pattern.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando do Junos pipe exibe apenas as linhas de saída que contêm um determinado padrão de texto?",
    "explanation_pt": "O '| match <pattern>' pipe filtra a saída do comando, mostrando apenas as linhas que correspondem ao padrão fornecido."
  },
  {
    "qid": 27,
    "term": "Which command shows the differences between the candidate configuration and the active configuration before a commit?",
    "def": "show | compare",
    "options": [
      "show | compare",
      "show configuration | display set",
      "show | display diff-only",
      "compare | rollback"
    ],
    "explanation": "'show | compare' (or 'show configuration | compare rollback 0') shows the differences between the current candidate configuration and the active one, with + and - signs indicating the changes.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando mostra as diferenças entre a configuração candidata e a configuração ativa antes de um commit?",
    "explanation_pt": "'mostrar | comparar' (ou 'mostrar configuração | comparar reversão 0') mostra as diferenças entre a configuração candidata atual e a ativa, com sinais + e - indicando as alterações."
  },
  {
    "qid": 28,
    "term": "What does the 'active configuration' represent in Junos OS?",
    "def": "The configuration that is currently running on the device",
    "options": [
      "The configuration currently being edited that has not yet been committed",
      "The configuration that is currently running on the device",
      "A backup file stored externally",
      "The factory-default configuration"
    ],
    "explanation": "The active configuration is the one that has already been committed and is actually running on the device, as opposed to the candidate configuration, which is still being edited.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "O que a ‘configuração ativa’ representa no Junos OS?",
    "explanation_pt": "A configuração ativa é aquela que já foi confirmada e está realmente em execução no dispositivo, ao contrário da configuração candidata, que ainda está sendo editada."
  },
  {
    "qid": 29,
    "term": "In Junos OS, what is the main function of J-Web?",
    "def": "Provide a browser-based graphical interface for common configuration and monitoring tasks",
    "options": [
      "Completely replace the need for the CLI for any advanced troubleshooting task",
      "Provide a browser-based graphical interface for common configuration and monitoring tasks",
      "Compile Junos OS source code",
      "Manage firewall policies exclusively in cloud environments"
    ],
    "explanation": "J-Web is the Junos OS browser-based graphical interface (GUI), intended for common configuration and monitoring tasks, complementing the CLI.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "No Junos OS, qual é a principal função do J-Web?",
    "explanation_pt": "J-Web é a interface gráfica (GUI) baseada em navegador do Junos OS, destinada a tarefas comuns de configuração e monitoramento, complementando a CLI."
  },
  {
    "qid": 30,
    "term": "How can a user get context-sensitive help about the commands available at a given level of the Junos CLI?",
    "def": "Pressing the '?' key at the point where the available options are needed",
    "options": [
      "Typing 'help' followed by Enter only",
      "Pressing the '?' key at the point where the available options are needed",
      "Running 'show help all'",
      "Restarting the CLI session"
    ],
    "explanation": "Pressing '?' displays, at any point in a command, the available options and syntax from that point onward — one of the most-used features of the Junos CLI.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Como um usuário pode obter ajuda contextual sobre os comandos disponíveis em um determinado nível da CLI do Junos?",
    "explanation_pt": "Pressionando '?' exibe, em qualquer ponto de um comando, as opções e a sintaxe disponíveis desse ponto em diante — um dos recursos mais usados ​​da CLI do Junos."
  },
  {
    "qid": 31,
    "term": "In the factory-default state, what is the condition of the root user's password on a newly installed Junos device?",
    "def": "No root password is set, and one must be configured before other changes can be committed successfully",
    "options": [
      "The root password is already set to 'juniper123'",
      "No root password is set, and one must be configured before other changes can be committed successfully",
      "The root password is randomly generated and emailed to the buyer",
      "The root password is identical to the device's serial number"
    ],
    "explanation": "In the factory-default state, no root password is configured. Junos requires root authentication (system root-authentication) to be set before it will allow a commit of other configuration changes.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "No estado padrão de fábrica, qual é a condição da senha do usuário root em um dispositivo Junos recém-instalado?",
    "explanation_pt": "No estado padrão de fábrica, nenhuma senha root está configurada. O Junos exige que a autenticação raiz (autenticação raiz do sistema) seja definida antes de permitir a confirmação de outras alterações de configuração."
  },
  {
    "qid": 32,
    "term": "What is the purpose of a 'login class' in Junos OS?",
    "def": "Define the permissions and privileges assigned to one or more users",
    "options": [
      "Define the management IP address of the device",
      "Define the permissions and privileges assigned to one or more users",
      "Store system logs",
      "Configure the default routing protocol"
    ],
    "explanation": "Login classes define the set of permissions (login authorization) that controls which commands and access levels a user has in the CLI.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito de uma ‘classe de login’ no Junos OS?",
    "explanation_pt": "As classes de login definem o conjunto de permissões (autorização de login) que controla quais comandos e níveis de acesso um usuário possui na CLI."
  },
  {
    "qid": 33,
    "term": "Which of the following are valid user authentication methods supported by Junos OS? (Choose two.)",
    "def": "Local authentication (password configured on the device)",
    "options": [
      "Local authentication (password configured on the device)",
      "RADIUS",
      "Facial biometrics only",
      "TACACS+"
    ],
    "explanation": "Junos OS supports local authentication, RADIUS, and TACACS+ (and can combine them in an authentication order). Facial biometrics is not a natively supported method.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Quais dos seguintes são métodos válidos de autenticação de usuário compatíveis com o Junos OS? (Escolha dois.)",
    "explanation_pt": "O Junos OS dá suporte à autenticação local, RADIUS e TACACS+ (e pode combiná-los em uma ordem de autenticação). A biometria facial não é um método com suporte nativo."
  },
  {
    "qid": 34,
    "term": "What is the typical naming convention for a physical Gigabit Ethernet interface in Junos representing FPC 0, PIC 0, port 0?",
    "def": "ge-0/0/0",
    "options": [
      "eth0/0/0",
      "ge-0/0/0",
      "Gi0/0/0",
      "fxp0.0"
    ],
    "explanation": "In Junos, physical interfaces follow the type-fpc/pic/port pattern, such as 'ge-0/0/0' for a Gigabit Ethernet interface.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é a convenção de nomenclatura típica para uma interface física Gigabit Ethernet no Junos representando FPC 0, PIC 0, porta 0?",
    "explanation_pt": "No Junos, as interfaces físicas seguem o padrão type-fpc/pic/port, como 'ge-0/0/0' para uma interface Gigabit Ethernet."
  },
  {
    "qid": 35,
    "term": "What does the logical unit represent in a Junos interface, such as in 'ge-0/0/0.0'?",
    "def": "The logical subinterface associated with the physical interface, used for example with VLANs",
    "options": [
      "The board's serial number",
      "The logical subinterface associated with the physical interface, used for example with VLANs",
      "The chassis identifier",
      "The interface's firmware version"
    ],
    "explanation": "The part after the dot ('.0', '.100', etc.) represents the logical unit, allowing multiple logical subinterfaces over a single physical interface — common in VLAN environments.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "O que a unidade lógica representa em uma interface Junos, como em 'ge-0/0/0.0'?",
    "explanation_pt": "A parte após o ponto ('.0', '.100', etc.) representa a unidade lógica, permitindo múltiplas subinterfaces lógicas em uma única interface física — comum em ambientes VLAN."
  },
  {
    "qid": 36,
    "term": "Which protocol is commonly configured on a Junos device to synchronize the system clock with a reliable time source?",
    "def": "NTP",
    "options": [
      "SNMP",
      "NTP",
      "Syslog",
      "LDP"
    ],
    "explanation": "NTP (Network Time Protocol) is used to synchronize the system clock, which is essential for log correlation and certificate validity.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual protocolo é comumente configurado em um dispositivo Junos para sincronizar o relógio do sistema com uma fonte de horário confiável?",
    "explanation_pt": "O NTP (Network Time Protocol) é usado para sincronizar o relógio do sistema, o que é essencial para a correlação de logs e validade do certificado."
  },
  {
    "qid": 37,
    "term": "What is the main purpose of the rescue configuration feature in Junos OS?",
    "def": "Provide a known, stable configuration that the administrator can quickly roll back to if problems occur",
    "options": [
      "Store an encrypted backup of user passwords",
      "Provide a known, stable configuration that the administrator can quickly roll back to if problems occur",
      "Automatically activate an emergency firewall",
      "Replace the need for root authentication"
    ],
    "explanation": "The rescue configuration is a copy of a configuration considered stable, saved with 'request system configuration rescue save', to which you can quickly roll back using 'rollback rescue'.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é o objetivo principal do recurso de configuração de resgate no Junos OS?",
    "explanation_pt": "A configuração de resgate é uma cópia de uma configuração considerada estável, salva com 'solicitar salvamento de configuração do sistema', para a qual você pode reverter rapidamente usando 'rollback Rescue'."
  },
  {
    "qid": 38,
    "term": "What is the purpose of using configuration groups in Junos OS?",
    "def": "Reuse common configuration stanzas by applying them to multiple points in the configuration hierarchy",
    "options": [
      "Prevent more than one user from editing the configuration at the same time",
      "Reuse common configuration stanzas by applying them to multiple points in the configuration hierarchy",
      "Encrypt the entire device configuration",
      "Define only hardware parameters, such as fan speed"
    ],
    "explanation": "Configuration groups let you define a reusable set of statements that can be applied ('apply-groups') at different points in the configuration, avoiding repetition.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito de usar grupos de configuração no Junos OS?",
    "explanation_pt": "Os grupos de configuração permitem definir um conjunto reutilizável de instruções que podem ser aplicadas (\"grupos de aplicação\") em diferentes pontos da configuração, evitando repetições."
  },
  {
    "qid": 39,
    "term": "After configuring a new password and other initial settings, which command is required for those changes to take effect on the device?",
    "def": "commit",
    "options": [
      "save",
      "commit",
      "write memory",
      "apply-groups"
    ],
    "explanation": "As with any change in Junos, the initial configuration only takes effect after a successful 'commit'.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Depois de definir uma nova senha e outras configurações iniciais, qual comando é necessário para que essas alterações tenham efeito no dispositivo?",
    "explanation_pt": "Como acontece com qualquer alteração no Junos, a configuração inicial só entra em vigor após um 'commit' bem-sucedido."
  },
  {
    "qid": 40,
    "term": "Which feature allows historical copies of configuration files to be kept for later reference or auditing?",
    "def": "Configuration archival",
    "options": [
      "Configuration archival",
      "Rescue configuration",
      "Login class",
      "J-Web dashboard"
    ],
    "explanation": "Configuration archival allows automatic saving of copies of committed configurations, for example via SCP/FTP, at defined intervals or on every commit.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual recurso permite que cópias históricas de arquivos de configuração sejam mantidas para referência ou auditoria posterior?",
    "explanation_pt": "O arquivamento de configurações permite salvar automaticamente cópias de configurações confirmadas, por exemplo, via SCP/FTP, em intervalos definidos ou em cada confirmação."
  },
  {
    "qid": 41,
    "term": "Which command provides a quick, concise summary of the administrative and operational status of all interfaces on the device?",
    "def": "show interfaces terse",
    "options": [
      "show interfaces detail",
      "show interfaces terse",
      "show interfaces extensive",
      "show interfaces statistics"
    ],
    "explanation": "'show interfaces terse' presents a summarized view (name, admin/link status, address) of all interfaces, ideal for a quick check.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando fornece um resumo rápido e conciso do status administrativo e operacional de todas as interfaces do dispositivo?",
    "explanation_pt": "'show interfaces conciso' apresenta uma visão resumida (nome, status de administrador/link, endereço) de todas as interfaces, ideal para uma verificação rápida."
  },
  {
    "qid": 42,
    "term": "Which command allows real-time observation of traffic passing through a specific interface?",
    "def": "monitor interface <name>",
    "options": [
      "monitor interface <name>",
      "show log messages",
      "traceroute",
      "request system reboot"
    ],
    "explanation": "'monitor interface <name>' displays real-time traffic statistics (packets/bytes per second, errors, etc.) for the specified interface.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando permite a observação em tempo real do tráfego que passa por uma interface específica?",
    "explanation_pt": "'monitor interface <nome>' exibe estatísticas de tráfego em tempo real (pacotes/bytes por segundo, erros, etc.) para a interface especificada."
  },
  {
    "qid": 43,
    "term": "Which tool is best suited to identify, hop by hop, the path packets take to a destination, helping locate where connectivity loss occurs?",
    "def": "traceroute",
    "options": [
      "ping",
      "traceroute",
      "telnet",
      "ssh"
    ],
    "explanation": "Traceroute shows each hop (router) along the path to the destination, useful for isolating exactly where in the network a problem is occurring.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual ferramenta é mais adequada para identificar, passo a passo, o caminho que os pacotes seguem até um destino, ajudando a localizar onde ocorre a perda de conectividade?",
    "explanation_pt": "Traceroute mostra cada salto (roteador) ao longo do caminho até o destino, útil para isolar exatamente onde um problema está ocorrendo na rede."
  },
  {
    "qid": 44,
    "term": "Which command is used to quickly test basic connectivity (reachability) to a remote host?",
    "def": "ping",
    "options": [
      "ping",
      "show route",
      "monitor traffic",
      "request support information"
    ],
    "explanation": "The 'ping' command sends ICMP echo-request packets and waits for echo-reply, making it the standard test of network reachability.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando é usado para testar rapidamente a conectividade básica (acessibilidade) para um host remoto?",
    "explanation_pt": "O comando 'ping' envia pacotes de solicitação de eco ICMP e aguarda a resposta de eco, tornando-o o teste padrão de acessibilidade da rede."
  },
  {
    "qid": 45,
    "term": "Which operational command is used to gracefully reboot a Junos device?",
    "def": "request system reboot",
    "options": [
      "request system reboot",
      "restart routing",
      "clear system",
      "reload"
    ],
    "explanation": "'request system reboot' performs a controlled restart of the Junos operating system.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando operacional é usado para reinicializar normalmente um dispositivo Junos?",
    "explanation_pt": "'solicitar reinicialização do sistema' executa uma reinicialização controlada do sistema operacional Junos."
  },
  {
    "qid": 46,
    "term": "Which command is used to install or upgrade the Junos OS software on a device?",
    "def": "request system software add",
    "options": [
      "request system software add",
      "set system software install",
      "commit software upgrade",
      "load software junos"
    ],
    "explanation": "'request system software add <package>' is the standard command used to install or upgrade a Junos OS image.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando é usado para instalar ou atualizar o software Junos OS em um dispositivo?",
    "explanation_pt": "'request system software add <package>' é o comando padrão usado para instalar ou atualizar uma imagem do Junos OS."
  },
  {
    "qid": 47,
    "term": "In a root password recovery scenario, what is the typical first step of the recovery process on a Junos device with physical console access?",
    "def": "Reboot the device and interrupt the boot sequence to enter single-user mode",
    "options": [
      "Reboot the device and interrupt the boot sequence to enter single-user mode",
      "Email Juniper support requesting a master reset code",
      "Reinstall Junos OS over the network with no console access",
      "Use SNMP to reset the password remotely"
    ],
    "explanation": "Root password recovery on Junos typically involves rebooting the device, interrupting the boot sequence, and entering single-user mode to then reset the root password.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Em um cenário de recuperação de senha root, qual é a primeira etapa típica do processo de recuperação em um dispositivo Junos com acesso físico ao console?",
    "explanation_pt": "A recuperação de senha root no Junos normalmente envolve a reinicialização do dispositivo, a interrupção da sequência de inicialização e a entrada no modo de usuário único para redefinir a senha root."
  },
  {
    "qid": 48,
    "term": "Which command displays information about hardware installed in the chassis, such as modules and serial numbers?",
    "def": "show chassis hardware",
    "options": [
      "show chassis hardware",
      "show system alarms",
      "show interfaces terse",
      "show configuration"
    ],
    "explanation": "'show chassis hardware' lists the physical components installed, including serial numbers and versions — useful for inventory and support purposes.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando exibe informações sobre o hardware instalado no chassi, como módulos e números de série?",
    "explanation_pt": "'show chassis hardware' lista os componentes físicos instalados, incluindo números de série e versões — útil para fins de inventário e suporte."
  },
  {
    "qid": 49,
    "term": "Which command resets an interface's statistics counters to make it easier to perform a new round of troubleshooting?",
    "def": "clear interfaces statistics <name>",
    "options": [
      "clear interfaces statistics <name>",
      "reset interface counters",
      "show interfaces reset",
      "delete interface statistics"
    ],
    "explanation": "'clear interfaces statistics <name>' zeroes out the accumulated counters for the interface, allowing you to observe behavior from that point forward.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando redefine os contadores de estatísticas de uma interface para facilitar a execução de uma nova rodada de solução de problemas?",
    "explanation_pt": "'clear interfaces stats <name>' zera os contadores acumulados da interface, permitindo observar o comportamento desse ponto em diante."
  },
  {
    "qid": 50,
    "term": "Where does an administrator typically check system log messages generated by Junos OS events?",
    "def": "show log messages",
    "options": [
      "show log messages",
      "show route summary",
      "show bgp neighbor",
      "monitor start firewall"
    ],
    "explanation": "'show log messages' displays the contents of the default system log file, where operational and error events are recorded.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Onde um administrador normalmente verifica as mensagens de log do sistema geradas por eventos do Junos OS?",
    "explanation_pt": "'show log messages' exibe o conteúdo do arquivo de log do sistema padrão, onde os eventos operacionais e de erro são registrados."
  },
  {
    "qid": 51,
    "term": "What is the fundamental difference between the routing table (RIB) and the forwarding table (FIB) in Junos?",
    "def": "The RIB holds all routes learned from different sources, and the selected active route is used to build the FIB, which the PFE uses to forward packets",
    "options": [
      "They are exactly the same thing, just with different names",
      "The RIB holds all routes learned from different sources, and the selected active route is used to build the FIB, which the PFE uses to forward packets",
      "The FIB is used only for auditing purposes, with no impact on actual forwarding",
      "The RIB is maintained by the PFE and the FIB by the RE"
    ],
    "explanation": "The RIB (maintained by the RE) stores all known routes from multiple sources; the active (best) route is installed into the FIB, which the PFE uses for actual packet forwarding.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a diferença fundamental entre a tabela de roteamento (RIB) e a tabela de encaminhamento (FIB) no Junos?",
    "explanation_pt": "O RIB (mantido pela RE) armazena todas as rotas conhecidas de múltiplas fontes; a rota ativa (melhor) é instalada no FIB, que o PFE usa para o encaminhamento real de pacotes."
  },
  {
    "qid": 52,
    "term": "On a Junos device, what is the default route preference for a static route, given that lower values are preferred?",
    "def": "5",
    "options": [
      "0",
      "5",
      "10",
      "170"
    ],
    "explanation": "In Junos, direct/local routes have a preference of 0, static routes default to a preference of 5, internal OSPF is 10, RIP is 100, and BGP is 170 — lower values indicate a more preferred (more trustworthy) route.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Em um dispositivo Junos, qual é a preferência de rota padrão para uma rota estática, visto que valores mais baixos são preferidos?",
    "explanation_pt": "No Junos, as rotas diretas/locais têm preferência de 0, as rotas estáticas têm preferência de 5, o OSPF interno é 10, o RIP é 100 e o BGP é 170 — valores mais baixos indicam uma rota mais preferida (mais confiável)."
  },
  {
    "qid": 53,
    "term": "If a router learns the same destination network via a static route (preference 5) and via OSPF (preference 10), which route will be installed as active by default?",
    "def": "The static route, because it has the lower preference value",
    "options": [
      "The OSPF route, because it is a dynamic protocol",
      "The static route, because it has the lower preference value",
      "Both will be installed and used via automatic load balancing",
      "Neither will be installed until manual intervention"
    ],
    "explanation": "Junos installs as active the route with the lowest preference value. Since the static route (5) is lower than OSPF (10), it is preferred by default.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Se um roteador aprender a mesma rede de destino através de uma rota estática (preferência 5) e via OSPF (preferência 10), qual rota será instalada como ativa por padrão?",
    "explanation_pt": "O Junos instala como ativa a rota com menor valor de preferência. Como a rota estática (5) é inferior ao OSPF (10), ela é preferida por padrão."
  },
  {
    "qid": 54,
    "term": "What is a typical advantage of using dynamic routing protocols over static routes in medium-to-large networks?",
    "def": "They automatically adapt to topology changes without requiring manual reconfiguration",
    "options": [
      "They require no processing on the Routing Engine at all",
      "They automatically adapt to topology changes without requiring manual reconfiguration",
      "They always have a lower route preference than static routes",
      "They eliminate the need for a routing table entirely"
    ],
    "explanation": "Dynamic protocols (OSPF, IS-IS, BGP, etc.) detect topology changes and recalculate routes automatically, which scales much better than manually maintaining static routes in large networks.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a vantagem típica do uso de protocolos de roteamento dinâmico sobre rotas estáticas em redes de médio a grande porte?",
    "explanation_pt": "Protocolos dinâmicos (OSPF, IS-IS, BGP, etc.) detectam alterações de topologia e recalculam rotas automaticamente, o que é muito melhor dimensionado do que a manutenção manual de rotas estáticas em grandes redes."
  },
  {
    "qid": 55,
    "term": "What does a 'routing instance' represent in the context of Junos OS?",
    "def": "A separate, independent routing table (and, optionally, protocol context), allowing for example customer segmentation or VRFs",
    "options": [
      "A command used only to restart the routing process",
      "A separate, independent routing table (and, optionally, protocol context), allowing for example customer segmentation or VRFs",
      "A type of physical interface used exclusively for static routing",
      "A feature available only in lab environments"
    ],
    "explanation": "Routing instances allow you to create separate routing tables and, in some cases, separate protocol contexts within the same physical device — used, for example, for VRFs (virtual routing and forwarding).",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O que uma ‘instância de roteamento’ representa no contexto do Junos OS?",
    "explanation_pt": "As instâncias de roteamento permitem criar tabelas de roteamento separadas e, em alguns casos, contextos de protocolo separados dentro do mesmo dispositivo físico — usado, por exemplo, para VRFs (roteamento e encaminhamento virtual)."
  },
  {
    "qid": 56,
    "term": "Which Junos OS command is used to view the device's active routing table?",
    "def": "show route",
    "options": [
      "show route",
      "show forwarding-table",
      "show interfaces route",
      "display routing-table"
    ],
    "explanation": "'show route' displays the contents of the routing table (RIB), including active routes, their next hops, and the protocol from which they originated.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual comando do Junos OS é usado para visualizar a tabela de roteamento ativa do dispositivo?",
    "explanation_pt": "'show route' exibe o conteúdo da tabela de roteamento (RIB), incluindo rotas ativas, seus próximos saltos e o protocolo de origem."
  },
  {
    "qid": 57,
    "term": "What does a default route configured as 0.0.0.0/0 represent?",
    "def": "A route of last resort, used when no more specific route matches the packet's destination",
    "options": [
      "A route that matches only the router itself",
      "A route of last resort, used when no more specific route matches the packet's destination",
      "A route reserved exclusively for multicast traffic",
      "A route that blocks all outbound traffic"
    ],
    "explanation": "The route 0.0.0.0/0 matches any IPv4 destination and is used as the 'gateway of last resort' when there is no more specific match in the table.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O que representa uma rota padrão configurada como 0.0.0.0/0?",
    "explanation_pt": "A rota 0.0.0.0/0 corresponde a qualquer destino IPv4 e é usada como 'gateway de último recurso' quando não há correspondência mais específica na tabela."
  },
  {
    "qid": 58,
    "term": "When configuring a static route in Junos, which element is required in addition to the destination prefix?",
    "def": "The next hop, or a discard/reject action",
    "options": [
      "The next hop, or a discard/reject action",
      "The name of the fxp0 management interface",
      "A mandatory associated routing policy",
      "The autonomous system (AS) number"
    ],
    "explanation": "When defining a static route, you must specify either a next hop (the next-hop IP address) or an explicit action, such as 'discard' or 'reject'.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Ao configurar uma rota estática no Junos, qual elemento é necessário além do prefixo de destino?",
    "explanation_pt": "Ao definir uma rota estática, você deve especificar um próximo salto (o endereço IP do próximo salto) ou uma ação explícita, como 'descartar' ou 'rejeitar'."
  },
  {
    "qid": 59,
    "term": "Which of the following best describes the concept of traffic forwarding on a router?",
    "def": "The process of determining the outgoing interface and next hop a packet should be sent to, based on the forwarding table",
    "options": [
      "The process of dropping every packet that does not match any policy",
      "The process of determining the outgoing interface and next hop a packet should be sent to, based on the forwarding table",
      "The process of authenticating users attempting to access the CLI",
      "The process of generating configuration audit logs"
    ],
    "explanation": "Traffic forwarding is the central function of a router: using the FIB to decide the outgoing interface and next hop for every received packet.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual das alternativas a seguir descreve melhor o conceito de encaminhamento de tráfego em um roteador?",
    "explanation_pt": "O encaminhamento de tráfego é a função central de um roteador: usar o FIB para decidir a interface de saída e o próximo salto para cada pacote recebido."
  },
  {
    "qid": 60,
    "term": "When selecting the active route among multiple routes to the same destination, what does Junos consider first?",
    "def": "The lowest route preference value",
    "options": [
      "The alphabetical order of the source protocol",
      "The lowest route preference value",
      "The highest hop count",
      "The route's creation date"
    ],
    "explanation": "When multiple routes exist to the same destination, Junos selects the one with the lowest route preference value as active; ties are broken by other criteria, such as metric.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Ao selecionar a rota ativa entre diversas rotas para o mesmo destino, o que o Junos considera primeiro?",
    "explanation_pt": "Quando existem várias rotas para o mesmo destino, o Junos seleciona aquela com o menor valor de preferência de rota como ativa; os vínculos são quebrados por outros critérios, como a métrica."
  },
  {
    "qid": 61,
    "term": "What is the default behavior of a BGP import policy in Junos when no explicit policy is applied?",
    "def": "All valid routes received via BGP are accepted by default and may be installed in the routing table",
    "options": [
      "All routes received via BGP are automatically rejected",
      "All valid routes received via BGP are accepted by default and may be installed in the routing table",
      "Only static routes are accepted",
      "BGP does not support import policies"
    ],
    "explanation": "By default, Junos accepts (imports) all valid routes received via BGP in the absence of an explicit policy stating otherwise.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual é o comportamento padrão de uma política de importação BGP no Junos quando nenhuma política explícita é aplicada?",
    "explanation_pt": "Por padrão, o Junos aceita (importa) todas as rotas válidas recebidas via BGP na ausência de uma política explícita que indique o contrário."
  },
  {
    "qid": 62,
    "term": "What is the default behavior of a BGP export policy in Junos in the absence of any user-defined policy?",
    "def": "Only routes learned via BGP from other peers are re-advertised by default; routes from other sources are not exported automatically",
    "options": [
      "All routes in the routing table are automatically advertised to BGP neighbors",
      "Only routes learned via BGP from other peers are re-advertised by default; routes from other sources are not exported automatically",
      "All routes are encrypted before being sent",
      "BGP exports only the default route (0.0.0.0/0)"
    ],
    "explanation": "The default BGP export policy advertises only routes learned from other BGP peers; static, direct, or other-protocol routes require an explicit policy to be exported via BGP.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual é o comportamento padrão de uma política de exportação BGP no Junos na ausência de qualquer política definida pelo usuário?",
    "explanation_pt": "A política de exportação BGP padrão anuncia apenas rotas aprendidas de outros pares BGP; rotas estáticas, diretas ou de outro protocolo exigem que uma política explícita seja exportada via BGP."
  },
  {
    "qid": 63,
    "term": "In a Junos routing policy, what is the function of the 'from' clause?",
    "def": "Define the match criteria that a route must satisfy",
    "options": [
      "Define the action to take on matching routes",
      "Define the match criteria that a route must satisfy",
      "Define the destination of the forwarded packet",
      "Define only the source protocol, with no other possible criteria"
    ],
    "explanation": "The 'from' clause of a policy term defines the match criteria (for example, prefix, source protocol, community) a route must satisfy for the term to apply.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Em uma política de roteamento Junos, qual é a função da cláusula ‘from’?",
    "explanation_pt": "A cláusula 'from' de um termo de política define os critérios de correspondência (por exemplo, prefixo, protocolo de origem, comunidade) que uma rota deve satisfazer para que o termo seja aplicado."
  },
  {
    "qid": 64,
    "term": "In a Junos routing policy, what is the function of the 'then' clause?",
    "def": "Define the action(s) applied to routes that matched the term's criteria, such as accept, reject, or modifying attributes",
    "options": [
      "Define the route's match criteria",
      "Define the action(s) applied to routes that matched the term's criteria, such as accept, reject, or modifying attributes",
      "Define only the term's name",
      "Define the time window during which the policy is active"
    ],
    "explanation": "The 'then' clause defines the action to take when the 'from' criteria are met: accept, reject, modify attributes (such as metric or community), or fall through to the next term.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Em uma política de roteamento Junos, qual é a função da cláusula ‘então’?",
    "explanation_pt": "A cláusula 'então' define a ação a ser tomada quando os critérios 'de' forem atendidos: aceitar, rejeitar, modificar atributos (como métrica ou comunidade) ou passar para o próximo termo."
  },
  {
    "qid": 65,
    "term": "Which of the following are valid actions commonly used inside the 'then' clause of a routing policy or a firewall filter term in Junos? (Choose two.)",
    "def": "accept",
    "options": [
      "accept",
      "reject",
      "subnet",
      "interface-range"
    ],
    "explanation": "'accept' and 'reject' are standard actions in both routing policies and firewall filters. 'subnet' and 'interface-range' are not 'then' actions — they are, at most, match criteria or interface configuration constructs.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Quais das opções a seguir são ações válidas comumente usadas dentro da cláusula 'então' de uma política de roteamento ou de um termo de filtro de firewall no Junos? (Escolha dois.)",
    "explanation_pt": "'aceitar' e 'rejeitar' são ações padrão tanto nas políticas de roteamento quanto nos filtros de firewall. 'sub-rede' e 'interface-range' não são ações 'então' - são, no máximo, critérios de correspondência ou construções de configuração de interface."
  },
  {
    "qid": 66,
    "term": "What is the default (implicit) behavior of a Junos firewall filter when a packet does not match any explicitly configured term?",
    "def": "The packet is discarded (implicit deny at the end of the filter)",
    "options": [
      "The packet is automatically accepted",
      "The packet is discarded (implicit deny at the end of the filter)",
      "The packet is always redirected to the next filter",
      "The packet is logged but forwarded normally"
    ],
    "explanation": "As with many platforms, Junos applies an implicit deny at the end of a firewall filter: any packet that does not match an explicit term is discarded by default.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual é o comportamento padrão (implícito) de um filtro de firewall Junos quando um pacote não corresponde a nenhum termo configurado explicitamente?",
    "explanation_pt": "Tal como acontece com muitas plataformas, o Junos aplica uma negação implícita no final de um filtro de firewall: qualquer pacote que não corresponda a um termo explícito é descartado por padrão."
  },
  {
    "qid": 67,
    "term": "When applying a firewall filter to a Junos interface, in which direction(s) can the filter be configured to act?",
    "def": "Both the input and output directions, depending on the requirement",
    "options": [
      "Input direction only",
      "Output direction only",
      "Both the input and output directions, depending on the requirement",
      "Firewall filters cannot be applied to interfaces"
    ],
    "explanation": "A firewall filter can be applied as 'input' (traffic entering the interface) and/or 'output' (traffic leaving the interface), depending on the filtering requirement.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Ao aplicar um filtro de firewall a uma interface Junos, em quais direções o filtro pode ser configurado para agir?",
    "explanation_pt": "Um filtro de firewall pode ser aplicado como 'entrada' (tráfego que entra na interface) e/ou 'saída' (tráfego que sai da interface), dependendo do requisito de filtragem."
  },
  {
    "qid": 68,
    "term": "What is the main purpose of unicast Reverse Path Forwarding (uRPF) in Junos?",
    "def": "Help mitigate IP address spoofing attacks by verifying that a packet arrived on an interface consistent with the return route to the source address",
    "options": [
      "Speed up dynamic routing protocol convergence",
      "Help mitigate IP address spoofing attacks by verifying that a packet arrived on an interface consistent with the return route to the source address",
      "Compress traffic to save bandwidth",
      "Load-balance traffic between multiple outbound links"
    ],
    "explanation": "uRPF checks whether, for the source IP address of an incoming packet, a return route (a symmetric or otherwise consistent route) exists through the interface on which the packet arrived, helping to block packets with a spoofed source address.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual é o objetivo principal do unicast Reverse Path Forwarding (uRPF) no Junos?",
    "explanation_pt": "O uRPF verifica se, para o endereço IP de origem de um pacote recebido, existe uma rota de retorno (uma rota simétrica ou consistente) através da interface na qual o pacote chegou, ajudando a bloquear pacotes com um endereço de origem falsificado."
  },
  {
    "qid": 69,
    "term": "In a Junos firewall filter, which of the following is a typical example of a match condition inside a term?",
    "def": "source-address, destination-port, protocol",
    "options": [
      "commit confirmed",
      "source-address, destination-port, protocol",
      "rollback 1",
      "request system reboot"
    ],
    "explanation": "Match conditions in firewall filters include elements such as source/destination address, port, and protocol, defined within the term's 'from' clause.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Em um filtro de firewall Junos, qual das opções a seguir é um exemplo típico de condição de correspondência dentro de um termo?",
    "explanation_pt": "As condições de correspondência em filtros de firewall incluem elementos como endereço de origem/destino, porta e protocolo, definidos na cláusula 'from' do termo."
  },
  {
    "qid": 70,
    "term": "How does a routing policy applied as an 'import' policy affect a routing protocol's operation in Junos?",
    "def": "It controls which routes received from neighbors will be considered for entry into the device's routing table (RIB)",
    "options": [
      "It controls which routes received from neighbors will be considered for entry into the device's routing table (RIB)",
      "It only controls how the CLI formats output when displaying routes",
      "It applies exclusively to physical interfaces, never to protocols",
      "It completely replaces the need for a routing table"
    ],
    "explanation": "An import policy is evaluated when routes are received from neighbors/protocols, controlling which of those routes will be accepted and potentially installed into the RIB.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Como uma política de roteamento aplicada como uma política de ‘importação’ afeta a operação de um protocolo de roteamento no Junos?",
    "explanation_pt": "Uma política de importação é avaliada quando rotas são recebidas de vizinhos/protocolos, controlando quais dessas rotas serão aceitas e potencialmente instaladas no RIB."
  },
  {
    "qid": 71,
    "term": "Which OSI layer is responsible for end-to-end error recovery and flow control?",
    "def": "Transport layer",
    "options": [
      "Physical layer",
      "Data link layer",
      "Transport layer",
      "Application layer"
    ],
    "explanation": "The transport layer (Layer 4) provides end-to-end error recovery, flow control, and segmentation/reassembly of data streams.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual camada OSI é responsável pela recuperação de erros e controle de fluxo ponta a ponta?",
    "explanation_pt": "A camada de transporte (camada 4) fornece recuperação de erros ponta a ponta, controle de fluxo e segmentação/remontagem de fluxos de dados."
  },
  {
    "qid": 72,
    "term": "What is the decimal value of the binary number 11001010?",
    "def": "202",
    "options": [
      "192",
      "200",
      "202",
      "210"
    ],
    "explanation": "11001010 in binary = 128+64+0+0+8+0+2+0 = 202 in decimal.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é o valor decimal do número binário 11001010?",
    "explanation_pt": "11001010 em binário = 128+64+0+0+8+0+2+0 = 202 em decimal."
  },
  {
    "qid": 73,
    "term": "Which protocol operates at the application layer and is used to transfer web pages?",
    "def": "HTTP",
    "options": [
      "TCP",
      "UDP",
      "HTTP",
      "ARP"
    ],
    "explanation": "HTTP (Hypertext Transfer Protocol) operates at Layer 7 (application layer) and is used to transfer web content between clients and servers.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual protocolo opera na camada de aplicação e é usado para transferir páginas da web?",
    "explanation_pt": "HTTP (Hypertext Transfer Protocol) opera na Camada 7 (camada de aplicação) e é usado para transferir conteúdo da web entre clientes e servidores."
  },
  {
    "qid": 74,
    "term": "What is the maximum number of usable host addresses in a /24 subnet?",
    "def": "254",
    "options": [
      "254",
      "255",
      "256",
      "252"
    ],
    "explanation": "A /24 subnet has 8 host bits, giving 2^8 = 256 total addresses. Subtracting network and broadcast addresses leaves 254 usable host addresses.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é o número máximo de endereços de host utilizáveis ​​em uma sub-rede /24?",
    "explanation_pt": "Uma sub-rede /24 possui 8 bits de host, fornecendo 2 ^ 8 = 256 endereços no total. A subtração dos endereços de rede e de transmissão deixa 254 endereços de host utilizáveis."
  },
  {
    "qid": 75,
    "term": "Which Layer 2 protocol is used to prevent switching loops in an Ethernet network?",
    "def": "STP",
    "options": [
      "ARP",
      "STP",
      "OSPF",
      "ICMP"
    ],
    "explanation": "Spanning Tree Protocol (STP) operates at Layer 2 and prevents switching loops by logically blocking redundant paths in the network.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual protocolo da Camada 2 é usado para evitar loops de comutação em uma rede Ethernet?",
    "explanation_pt": "O Spanning Tree Protocol (STP) opera na Camada 2 e evita loops de comutação, bloqueando logicamente caminhos redundantes na rede."
  },
  {
    "qid": 76,
    "term": "What type of address is ff02::1 in IPv6?",
    "def": "Multicast",
    "options": [
      "Unicast",
      "Anycast",
      "Multicast",
      "Broadcast"
    ],
    "explanation": "ff02::1 is the all-nodes multicast address in IPv6, used to reach all nodes on the local link segment.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Que tipo de endereço é ff02::1 em IPv6?",
    "explanation_pt": "ff02::1 é o endereço multicast de todos os nós no IPv6, usado para alcançar todos os nós no segmento de link local."
  },
  {
    "qid": 77,
    "term": "Which protocol is connectionless and does not guarantee delivery of packets?",
    "def": "UDP",
    "options": [
      "TCP",
      "FTP",
      "UDP",
      "SSH"
    ],
    "explanation": "UDP (User Datagram Protocol) is connectionless and provides no guarantee of delivery, ordering, or error correction.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual protocolo não tem conexão e não garante a entrega de pacotes?",
    "explanation_pt": "O UDP (User Datagram Protocol) não tem conexão e não oferece garantia de entrega, pedido ou correção de erros."
  },
  {
    "qid": 78,
    "term": "What is the purpose of a default gateway in IP networking?",
    "def": "To forward packets destined for networks outside the local subnet",
    "options": [
      "To resolve DNS names",
      "To forward packets destined for networks outside the local subnet",
      "To assign IP addresses dynamically",
      "To encrypt all outgoing traffic"
    ],
    "explanation": "The default gateway is the router interface on the local network that forwards packets to destinations outside the local subnet.",
    "domain": "Networking Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Networking Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a finalidade de um gateway padrão em redes IP?",
    "explanation_pt": "O gateway padrão é a interface do roteador na rede local que encaminha pacotes para destinos fora da sub-rede local."
  },
  {
    "qid": 79,
    "term": "What happens to transit traffic on a Junos router if the Routing Engine is rebooting?",
    "def": "The PFE can continue forwarding traffic using the existing FIB",
    "options": [
      "All transit traffic is immediately dropped",
      "The PFE can continue forwarding traffic using the existing FIB",
      "Traffic is automatically rerouted to another router",
      "The device enters maintenance mode and queues all traffic"
    ],
    "explanation": "Due to the separation of control and forwarding planes, the PFE can continue to forward transit traffic based on the previously programmed FIB even while the RE is rebooting.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O que acontece com o tráfego de trânsito em um roteador Junos se a Mecanismo de Roteamento estiver reinicializando?",
    "explanation_pt": "Devido à separação dos planos de controle e encaminhamento, o PFE pode continuar a encaminhar o tráfego de trânsito com base no FIB previamente programado, mesmo enquanto o RE está sendo reinicializado."
  },
  {
    "qid": 80,
    "term": "Which daemon in Junos OS is responsible for managing the device chassis, including fans and power supplies?",
    "def": "chassisd (chassis daemon)",
    "options": [
      "rpd (routing protocol daemon)",
      "mgd (management daemon)",
      "chassisd (chassis daemon)",
      "dcd (device control daemon)"
    ],
    "explanation": "The chassisd (chassis daemon) monitors and manages physical components of the chassis, including fans, power supplies, and temperature sensors.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual daemon no Junos OS é responsável por gerenciar o chassi do dispositivo, incluindo ventiladores e fontes de alimentação?",
    "explanation_pt": "O chassisd (daemon de chassi) monitora e gerencia componentes físicos do chassi, incluindo ventiladores, fontes de alimentação e sensores de temperatura."
  },
  {
    "qid": 81,
    "term": "In the Junos architecture, what is the function of the rpd daemon?",
    "def": "Run all routing protocols and maintain the routing table",
    "options": [
      "Manage user authentication",
      "Run all routing protocols and maintain the routing table",
      "Control interface speed and duplex settings",
      "Provide web-based management through J-Web"
    ],
    "explanation": "The rpd (routing protocol daemon) runs all routing protocols (OSPF, BGP, IS-IS, etc.) and maintains the routing table (RIB) on the Routing Engine.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Na arquitetura Junos, qual é a função do daemon rpd?",
    "explanation_pt": "O rpd (daemon de protocolo de roteamento) executa todos os protocolos de roteamento (OSPF, BGP, IS-IS, etc.) e mantém a tabela de roteamento (RIB) na Mecanismo de Roteamento."
  },
  {
    "qid": 82,
    "term": "Which type of Junos traffic requires the Routing Engine to process it because it cannot be handled solely by the PFE?",
    "def": "Exception traffic",
    "options": [
      "Transit traffic",
      "Exception traffic",
      "Broadcast traffic",
      "Multicast data traffic"
    ],
    "explanation": "Exception traffic (such as packets destined to the device itself, routing protocol updates, or packets with IP options) must be sent to the RE for processing.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Que tipo de tráfego Junos exige que o Mecanismo de Roteamento o processe porque não pode ser tratado apenas pelo PFE?",
    "explanation_pt": "O tráfego de exceção (como pacotes destinados ao próprio dispositivo, atualizações de protocolo de roteamento ou pacotes com opções de IP) deve ser enviado à ER para processamento."
  },
  {
    "qid": 83,
    "term": "What is one benefit of the modular software architecture used in Junos OS?",
    "def": "A failure in one process does not necessarily crash the entire operating system",
    "options": [
      "All processes share the same memory space for efficiency",
      "A failure in one process does not necessarily crash the entire operating system",
      "The system uses less disk space",
      "It eliminates the need for software upgrades"
    ],
    "explanation": "Junos OS runs each function as a separate process (daemon) with protected memory, so a failure in one process is isolated and does not bring down the entire system.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é um benefício da arquitetura de software modular usada no Junos OS?",
    "explanation_pt": "O Junos OS executa cada função como um processo separado (daemon) com memória protegida, portanto, uma falha em um processo é isolada e não desativa todo o sistema."
  },
  {
    "qid": 84,
    "term": "Which component compiles the forwarding information base (FIB) from the routing table?",
    "def": "The RE compiles the FIB and pushes it to the PFE",
    "options": [
      "The PFE independently builds the FIB from scratch",
      "The RE compiles the FIB and pushes it to the PFE",
      "The management daemon (mgd) builds the FIB",
      "The chassis daemon builds the FIB"
    ],
    "explanation": "The Routing Engine selects the active routes from the RIB, compiles them into the FIB, and then pushes the FIB to the Packet Forwarding Engine for use in forwarding decisions.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual componente compila a base de informações de encaminhamento (FIB) da tabela de roteamento?",
    "explanation_pt": "A Mecanismo de Roteamento seleciona as rotas ativas do RIB, compila-as no FIB e, em seguida, envia o FIB para a Mecanismo de Encaminhamento de Pacotes para uso nas decisões de encaminhamento."
  },
  {
    "qid": 85,
    "term": "What is Junos OS based on as its underlying operating system?",
    "def": "FreeBSD",
    "options": [
      "Linux kernel",
      "Windows Server",
      "FreeBSD",
      "Solaris"
    ],
    "explanation": "Junos OS is built on top of a FreeBSD kernel, inheriting its stability, security features, and networking capabilities.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Em que se baseia o Junos OS como sistema operacional subjacente?",
    "explanation_pt": "O Junos OS é construído sobre um kernel FreeBSD, herdando sua estabilidade, recursos de segurança e capacidades de rede."
  },
  {
    "qid": 86,
    "term": "On a Junos device with dual Routing Engines, what is the role of the backup RE?",
    "def": "It remains synchronized with the primary RE and can take over if the primary fails",
    "options": [
      "It processes half of the transit traffic",
      "It remains synchronized with the primary RE and can take over if the primary fails",
      "It is used exclusively for configuration backups",
      "It handles only management traffic"
    ],
    "explanation": "In a dual RE setup, the backup RE is kept synchronized with the primary through graceful switchover mechanisms, ready to take over control-plane functions if the primary RE fails.",
    "domain": "Junos OS Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Junos OS Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Em um dispositivo Junos com mecanismos de roteamento duplos, qual é a função do RE de backup?",
    "explanation_pt": "Em uma configuração de RE duplo, o RE de backup é mantido sincronizado com o primário através de mecanismos de comutação graciosos, prontos para assumir as funções do plano de controle se o RE primário falhar."
  },
  {
    "qid": 87,
    "term": "Which command in configuration mode allows you to navigate to a specific hierarchy level, such as [edit interfaces]?",
    "def": "edit interfaces",
    "options": [
      "show interfaces",
      "edit interfaces",
      "set interfaces",
      "view interfaces"
    ],
    "explanation": "The 'edit' command in configuration mode moves the user to a specific hierarchy level, narrowing the scope of subsequent commands.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando no modo de configuração permite navegar para um nível de hierarquia específico, como [edit interfaces]?",
    "explanation_pt": "O comando 'editar' no modo de configuração move o usuário para um nível hierárquico específico, restringindo o escopo dos comandos subsequentes."
  },
  {
    "qid": 88,
    "term": "What does the 'set' command do in Junos configuration mode?",
    "def": "Adds or modifies a configuration statement in the candidate configuration",
    "options": [
      "Displays the current configuration",
      "Adds or modifies a configuration statement in the candidate configuration",
      "Saves the configuration to a file",
      "Exits configuration mode"
    ],
    "explanation": "The 'set' command is used to add new or modify existing configuration statements within the candidate configuration.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "O que o comando ‘set’ faz no modo de configuração do Junos?",
    "explanation_pt": "O comando 'set' é usado para adicionar novas ou modificar instruções de configuração existentes na configuração candidata."
  },
  {
    "qid": 89,
    "term": "Which command removes a specific configuration statement from the candidate configuration?",
    "def": "delete",
    "options": [
      "remove",
      "clear",
      "delete",
      "erase"
    ],
    "explanation": "The 'delete' command removes a configuration statement or hierarchy from the candidate configuration.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando remove uma instrução de configuração específica da configuração candidata?",
    "explanation_pt": "O comando 'delete' remove uma instrução de configuração ou hierarquia da configuração candidata."
  },
  {
    "qid": 90,
    "term": "What is the purpose of the 'top' command in Junos configuration mode?",
    "def": "Return to the top level [edit] of the configuration hierarchy",
    "options": [
      "Display the top of the routing table",
      "Return to the top level [edit] of the configuration hierarchy",
      "Show the most recently committed configuration",
      "Display the highest-priority routes"
    ],
    "explanation": "The 'top' command moves the user back to the top of the configuration hierarchy, equivalent to [edit].",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito do comando ‘top’ no modo de configuração do Junos?",
    "explanation_pt": "O comando 'top' move o usuário de volta ao topo da hierarquia de configuração, equivalente a [edit]."
  },
  {
    "qid": 91,
    "term": "Which pipe command excludes lines matching a given pattern from the command output?",
    "def": "| except",
    "options": [
      "| match",
      "| except",
      "| find",
      "| no-more"
    ],
    "explanation": "The '| except <pattern>' pipe filters out (excludes) all lines matching the given pattern from the command output.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando de pipe exclui linhas que correspondem a um determinado padrão da saída do comando?",
    "explanation_pt": "O '| except <pattern>' pipe filtra (exclui) todas as linhas que correspondem ao padrão fornecido na saída do comando."
  },
  {
    "qid": 92,
    "term": "What happens if you type 'commit check' in Junos configuration mode?",
    "def": "The candidate configuration is validated for syntax errors without being applied",
    "options": [
      "The configuration is committed immediately",
      "The candidate configuration is validated for syntax errors without being applied",
      "The system reboots",
      "The last commit is undone"
    ],
    "explanation": "'commit check' verifies the candidate configuration for syntax and semantic errors without actually applying it, allowing the administrator to catch mistakes before committing.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "O que acontece se você digitar ‘commit check’ no modo de configuração do Junos?",
    "explanation_pt": "'commit check' verifica a configuração do candidato em busca de erros de sintaxe e semântica sem realmente aplicá-la, permitindo que o administrador detecte erros antes de confirmar."
  },
  {
    "qid": 93,
    "term": "Which command displays the candidate configuration in a 'set' command format?",
    "def": "show configuration | display set",
    "options": [
      "show configuration | display set",
      "show configuration | display xml",
      "show configuration | display json",
      "show configuration | compare"
    ],
    "explanation": "'show configuration | display set' renders the candidate configuration as a flat list of 'set' commands, which is useful for documentation or applying configurations to other devices.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual comando exibe a configuração do candidato em formato de comando 'set'?",
    "explanation_pt": "'mostrar configuração | display set' renderiza a configuração candidata como uma lista simples de comandos 'set', que é útil para documentação ou aplicação de configurações a outros dispositivos."
  },
  {
    "qid": 94,
    "term": "What is the function of the 'configure exclusive' command?",
    "def": "It locks the configuration so only the current user can make changes",
    "options": [
      "It allows multiple users to edit the configuration simultaneously",
      "It locks the configuration so only the current user can make changes",
      "It configures interfaces in exclusive mode",
      "It enables exclusive routing policies"
    ],
    "explanation": "'configure exclusive' locks the candidate configuration, preventing other users from entering configuration mode until the lock holder exits or commits.",
    "domain": "User Interfaces",
    "module": "JNCIA-Junos (JN0-106) - User Interfaces",
    "theme": "JNCIA",
    "term_pt": "Qual é a função do comando 'configure exclusivo'?",
    "explanation_pt": "'configure exclusivo' bloqueia a configuração do candidato, evitando que outros usuários entrem no modo de configuração até que o detentor do bloqueio saia ou confirme."
  },
  {
    "qid": 95,
    "term": "Which configuration statement sets the hostname of a Junos device?",
    "def": "set system host-name",
    "options": [
      "set system name",
      "set system hostname",
      "set system host-name",
      "set chassis hostname"
    ],
    "explanation": "The 'set system host-name <name>' command configures the device's hostname, which appears in the CLI prompt and SNMP system information.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual instrução de configuração define o nome do host de um dispositivo Junos?",
    "explanation_pt": "O comando 'set system host-name <name>' configura o nome do host do dispositivo, que aparece no prompt CLI e nas informações do sistema SNMP."
  },
  {
    "qid": 96,
    "term": "How do you configure a static DNS server on a Junos device?",
    "def": "set system name-server <address>",
    "options": [
      "set system dns-server",
      "set system name-server <address>",
      "set routing-options dns",
      "set forwarding-options dns"
    ],
    "explanation": "'set system name-server <address>' configures a DNS server that the device uses for hostname resolution.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Como você configura um servidor DNS estático em um dispositivo Junos?",
    "explanation_pt": "'set system name-server <address>' configura um servidor DNS que o dispositivo usa para resolução de nome de host."
  },
  {
    "qid": 97,
    "term": "What is the purpose of the management interface (typically fxp0 or em0) on a Junos device?",
    "def": "It provides out-of-band management access to the device",
    "options": [
      "It is used exclusively for transit traffic forwarding",
      "It provides out-of-band management access to the device",
      "It is used only for routing protocol exchanges",
      "It serves as the primary data interface"
    ],
    "explanation": "The management interface (fxp0 on MX/M/T series, em0 on some other platforms) provides out-of-band access for device management, separate from data traffic.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é a finalidade da interface de gerenciamento (normalmente fxp0 ou em0) em um dispositivo Junos?",
    "explanation_pt": "A interface de gerenciamento (fxp0 nas séries MX/M/T, em0 em algumas outras plataformas) fornece acesso fora de banda para gerenciamento de dispositivos, separado do tráfego de dados."
  },
  {
    "qid": 98,
    "term": "Which command saves the current active configuration as the rescue configuration?",
    "def": "request system configuration rescue save",
    "options": [
      "save rescue configuration",
      "request system configuration rescue save",
      "commit rescue",
      "set system rescue"
    ],
    "explanation": "'request system configuration rescue save' saves the current active (committed) configuration as the rescue configuration for emergency recovery.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual comando salva a configuração ativa atual como configuração de resgate?",
    "explanation_pt": "'solicitar salvamento de resgate da configuração do sistema' salva a configuração ativa (comprometida) atual como a configuração de resgate para recuperação de emergência."
  },
  {
    "qid": 99,
    "term": "What is the default behavior of a Junos interface that has been configured but has no 'disable' statement?",
    "def": "The interface is administratively up and will come online if the link is present",
    "options": [
      "The interface is administratively down by default",
      "The interface is administratively up and will come online if the link is present",
      "The interface enters a test mode",
      "The interface requires a separate 'enable' command"
    ],
    "explanation": "In Junos, interfaces are administratively enabled by default. To disable an interface, you must explicitly configure it with 'set interfaces <name> disable'.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é o comportamento padrão de uma interface Junos que foi configurada, mas não possui instrução ‘disable’?",
    "explanation_pt": "No Junos, as interfaces são habilitadas administrativamente por padrão. Para desabilitar uma interface, você deve configurá-la explicitamente com 'set interfaces <nome> desabilitar'."
  },
  {
    "qid": 100,
    "term": "Which statement correctly applies a configuration group named 'GLOBAL' to the entire configuration?",
    "def": "set apply-groups GLOBAL",
    "options": [
      "set apply-groups GLOBAL",
      "set groups GLOBAL apply",
      "set system apply-groups GLOBAL",
      "set configuration-group GLOBAL apply"
    ],
    "explanation": "'set apply-groups GLOBAL' at the top level applies the configuration group named 'GLOBAL' to the entire configuration hierarchy.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual afirmação aplica corretamente um grupo de configuração denominado 'GLOBAL' a toda a configuração?",
    "explanation_pt": "'set apply-groups GLOBAL' no nível superior aplica o grupo de configuração denominado 'GLOBAL' a toda a hierarquia de configuração."
  },
  {
    "qid": 101,
    "term": "What is the purpose of the 'system login message' configuration in Junos?",
    "def": "Display a banner message to users before they log in",
    "options": [
      "Set the password complexity requirements",
      "Display a banner message to users before they log in",
      "Configure the login timeout value",
      "Enable two-factor authentication"
    ],
    "explanation": "'set system login message' configures a pre-login banner that is displayed to users before they authenticate, commonly used for legal or compliance notices.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito da configuração da ‘mensagem de login do sistema’ no Junos?",
    "explanation_pt": "'definir mensagem de login do sistema' configura um banner de pré-login que é exibido aos usuários antes da autenticação, comumente usado para avisos legais ou de conformidade."
  },
  {
    "qid": 102,
    "term": "Which Junos configuration mode variant allows multiple users to edit the configuration simultaneously with private copies?",
    "def": "configure private",
    "options": [
      "configure exclusive",
      "configure private",
      "configure shared",
      "configure batch"
    ],
    "explanation": "'configure private' gives each user a private copy of the candidate configuration. Changes from each user are merged when committed, allowing concurrent editing.",
    "domain": "Configuration Basics",
    "module": "JNCIA-Junos (JN0-106) - Configuration Basics",
    "theme": "JNCIA",
    "term_pt": "Qual variante do modo de configuração do Junos permite que vários usuários editem a configuração simultaneamente com cópias privadas?",
    "explanation_pt": "'configure private' fornece a cada usuário uma cópia privada da configuração do candidato. As alterações de cada usuário são mescladas quando confirmadas, permitindo edição simultânea."
  },
  {
    "qid": 103,
    "term": "Which command displays the current software version running on a Junos device?",
    "def": "show version",
    "options": [
      "show version",
      "show system software",
      "show chassis version",
      "show system uptime"
    ],
    "explanation": "'show version' displays the Junos OS version currently running on the device, along with the hostname and hardware model information.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando exibe a versão atual do software em execução em um dispositivo Junos?",
    "explanation_pt": "'show version' exibe a versão do Junos OS atualmente em execução no dispositivo, juntamente com o nome do host e as informações do modelo de hardware."
  },
  {
    "qid": 104,
    "term": "What does the 'show system alarms' command display?",
    "def": "Active system alarms and their severity",
    "options": [
      "Historical log entries",
      "Active system alarms and their severity",
      "CPU utilization statistics",
      "Interface error counters"
    ],
    "explanation": "'show system alarms' displays any active alarms on the device, including their class (major/minor), description, and when they were raised.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "O que o comando 'mostrar alarmes do sistema' exibe?",
    "explanation_pt": "'mostrar alarmes do sistema' exibe todos os alarmes ativos no dispositivo, incluindo sua classe (maior/menor), descrição e quando foram acionados."
  },
  {
    "qid": 105,
    "term": "Which command shows the device's uptime and the time of the last reboot?",
    "def": "show system uptime",
    "options": [
      "show system uptime",
      "show chassis uptime",
      "show system boot-time",
      "show version"
    ],
    "explanation": "'show system uptime' displays the current system time, the time since the last boot, and information about protocol and user activity.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando mostra o tempo de atividade do dispositivo e a hora da última reinicialização?",
    "explanation_pt": "'show system uptime' exibe a hora atual do sistema, o tempo desde a última inicialização e informações sobre protocolo e atividade do usuário."
  },
  {
    "qid": 106,
    "term": "What is the purpose of the 'request system snapshot' command?",
    "def": "Create a backup copy of the current Junos OS and configuration on an alternate boot medium",
    "options": [
      "Take a screenshot of the J-Web interface",
      "Create a backup copy of the current Junos OS and configuration on an alternate boot medium",
      "Save a routing table snapshot",
      "Export interface statistics to a file"
    ],
    "explanation": "'request system snapshot' creates a copy of the running Junos OS and configuration on the alternate boot device (e.g., the alternate compact flash), providing a recovery option.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito do comando 'solicitar instantâneo do sistema'?",
    "explanation_pt": "'solicitar snapshot do sistema' cria uma cópia do Junos OS em execução e da configuração no dispositivo de inicialização alternativo (por exemplo, o compact flash alternativo), fornecendo uma opção de recuperação."
  },
  {
    "qid": 107,
    "term": "Which command is used to capture live packet data on a Junos device interface?",
    "def": "monitor traffic interface <name>",
    "options": [
      "monitor traffic interface <name>",
      "capture packets <name>",
      "tcpdump interface <name>",
      "show interface capture <name>"
    ],
    "explanation": "'monitor traffic interface <name>' captures and displays live packet data on the specified interface, similar to tcpdump functionality.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando é usado para capturar dados de pacotes ao vivo em uma interface de dispositivo Junos?",
    "explanation_pt": "'monitorar interface de tráfego <nome>' captura e exibe dados de pacotes ao vivo na interface especificada, semelhante à funcionalidade tcpdump."
  },
  {
    "qid": 108,
    "term": "What does the 'show route summary' command display?",
    "def": "A summary of the number of routes per protocol and per routing table",
    "options": [
      "Detailed information about each route in the table",
      "A summary of the number of routes per protocol and per routing table",
      "The default route configuration",
      "Only directly connected routes"
    ],
    "explanation": "'show route summary' provides a high-level overview of how many routes exist per protocol and per routing table, useful for a quick health check of the routing state.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "O que o comando 'show route summary' exibe?",
    "explanation_pt": "'show route summary' fornece uma visão geral de alto nível de quantas rotas existem por protocolo e por tabela de roteamento, útil para uma rápida verificação de integridade do estado de roteamento."
  },
  {
    "qid": 109,
    "term": "Which command is used to verify that a specific TCP port is reachable on a remote host from a Junos device?",
    "def": "telnet <host> port <number>",
    "options": [
      "ping",
      "telnet <host> port <number>",
      "traceroute",
      "show tcp connections"
    ],
    "explanation": "Using 'telnet <host> port <number>' tests whether a specific TCP port is reachable on a remote host, useful for verifying application-layer connectivity.",
    "domain": "Operational Monitoring & Maintenance",
    "module": "JNCIA-Junos (JN0-106) - Operational Monitoring & Maintenance",
    "theme": "JNCIA",
    "term_pt": "Qual comando é usado para verificar se uma porta TCP específica pode ser acessada em um host remoto a partir de um dispositivo Junos?",
    "explanation_pt": "O uso de 'telnet <host> porta <número>' testa se uma porta TCP específica pode ser acessada em um host remoto, útil para verificar a conectividade da camada de aplicativo."
  },
  {
    "qid": 110,
    "term": "What is the default route preference value for directly connected routes in Junos?",
    "def": "0",
    "options": [
      "0",
      "5",
      "10",
      "15"
    ],
    "explanation": "Directly connected (direct) routes have a preference of 0 in Junos, making them the most preferred route source by default.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é o valor de preferência de rota padrão para rotas conectadas diretamente no Junos?",
    "explanation_pt": "As rotas diretamente conectadas (diretas) têm preferência 0 no Junos, tornando-as a origem de rota preferida por padrão."
  },
  {
    "qid": 111,
    "term": "What is the default route preference for OSPF internal routes in Junos?",
    "def": "10",
    "options": [
      "5",
      "10",
      "100",
      "150"
    ],
    "explanation": "OSPF internal routes have a default preference of 10 in Junos, making them more preferred than external routes (150) but less preferred than static routes (5).",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é a preferência de rota padrão para rotas internas OSPF no Junos?",
    "explanation_pt": "As rotas internas OSPF têm uma preferência padrão de 10 no Junos, tornando-as mais preferidas que as rotas externas (150), mas menos preferidas que as rotas estáticas (5)."
  },
  {
    "qid": 112,
    "term": "Which routing table in Junos stores IPv4 unicast routes?",
    "def": "inet.0",
    "options": [
      "inet.0",
      "inet.1",
      "inet.2",
      "inet6.0"
    ],
    "explanation": "inet.0 is the default routing table for IPv4 unicast routes in Junos OS.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual tabela de roteamento no Junos armazena rotas unicast IPv4?",
    "explanation_pt": "inet.0 é a tabela de roteamento padrão para rotas unicast IPv4 no Junos OS."
  },
  {
    "qid": 113,
    "term": "What does the 'next-hop self' option do when configured under a BGP group?",
    "def": "The router rewrites the next-hop attribute of advertised routes to its own address",
    "options": [
      "The router uses its own loopback as the source address for BGP updates",
      "The router rewrites the next-hop attribute of advertised routes to its own address",
      "The router ignores the next-hop attribute entirely",
      "The router adds a secondary next-hop for redundancy"
    ],
    "explanation": "'next-hop self' causes the router to set itself as the next-hop in BGP route advertisements, commonly used when peering with iBGP neighbors.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O que a opção 'next-hop self' faz quando configurada em um grupo BGP?",
    "explanation_pt": "'next-hop self' faz com que o roteador se defina como o próximo salto em anúncios de rota BGP, comumente usados ​​ao emparelhar com vizinhos iBGP."
  },
  {
    "qid": 114,
    "term": "In Junos, what is a 'qualified next hop' on a static route?",
    "def": "An alternative next hop with a different preference, providing a backup path for the static route",
    "options": [
      "A next hop that has been verified by a routing protocol",
      "An alternative next hop with a different preference, providing a backup path for the static route",
      "A next hop that uses only IPv6",
      "A next hop restricted to management traffic only"
    ],
    "explanation": "A qualified next hop allows configuring multiple next hops for a static route with different preferences, enabling automatic failover if the primary next hop becomes unavailable.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "No Junos, o que é um 'próximo salto qualificado' em uma rota estática?",
    "explanation_pt": "Um próximo salto qualificado permite configurar vários próximos saltos para uma rota estática com preferências diferentes, permitindo o failover automático se o próximo salto primário ficar indisponível."
  },
  {
    "qid": 115,
    "term": "What happens when a static route's next hop becomes unreachable?",
    "def": "The static route is removed from the active routing table",
    "options": [
      "The static route remains active with no change",
      "The static route is removed from the active routing table",
      "The router automatically creates a new next hop",
      "The static route preference is lowered"
    ],
    "explanation": "When the next hop of a static route becomes unreachable (no valid forwarding path), Junos removes the route from the active routing table until the next hop becomes reachable again.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "O que acontece quando o próximo salto de uma rota estática se torna inacessível?",
    "explanation_pt": "Quando o próximo salto de uma rota estática se torna inacessível (nenhum caminho de encaminhamento válido), o Junos remove a rota da tabela de roteamento ativa até que o próximo salto se torne acessível novamente."
  },
  {
    "qid": 116,
    "term": "Which command displays only the active routes in the routing table?",
    "def": "show route active-only",
    "options": [
      "show route active-only",
      "show route exact",
      "show route brief",
      "show route hidden"
    ],
    "explanation": "'show route active-only' filters the routing table display to show only the routes that are currently active (selected as best) for each destination.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual comando exibe apenas as rotas ativas na tabela de roteamento?",
    "explanation_pt": "'show route active-only' filtra a exibição da tabela de roteamento para mostrar apenas as rotas que estão atualmente ativas (selecionadas como melhores) para cada destino."
  },
  {
    "qid": 117,
    "term": "What is the purpose of a routing policy applied as an 'export' policy on a routing protocol?",
    "def": "Control which routes the device advertises to its neighbors",
    "options": [
      "Control which routes the device accepts from neighbors",
      "Control which routes the device advertises to its neighbors",
      "Filter transit traffic at the interface level",
      "Encrypt route updates before sending them"
    ],
    "explanation": "An export policy determines which routes from the local routing table will be advertised to routing protocol neighbors.",
    "domain": "Routing Fundamentals",
    "module": "JNCIA-Junos (JN0-106) - Routing Fundamentals",
    "theme": "JNCIA",
    "term_pt": "Qual é o propósito de uma política de roteamento aplicada como política de “exportação” em um protocolo de roteamento?",
    "explanation_pt": "Uma política de exportação determina quais rotas da tabela de roteamento local serão anunciadas aos vizinhos do protocolo de roteamento."
  },
  {
    "qid": 118,
    "term": "In a Junos firewall filter, what does the 'count' action do?",
    "def": "Increments a named counter each time a packet matches the term",
    "options": [
      "Counts the number of filter terms configured",
      "Increments a named counter each time a packet matches the term",
      "Counts the total number of interfaces with filters applied",
      "Displays the total packet count for the device"
    ],
    "explanation": "The 'count <counter-name>' action increments a named counter every time a packet matches the term, useful for monitoring and troubleshooting without affecting traffic flow.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Em um filtro de firewall Junos, o que a ação de ‘contagem’ faz?",
    "explanation_pt": "A ação 'count <counter-name>' incrementa um contador nomeado sempre que um pacote corresponde ao termo, útil para monitoramento e solução de problemas sem afetar o fluxo de tráfego."
  },
  {
    "qid": 119,
    "term": "What is the effect of applying a firewall filter with a 'log' action to an interface?",
    "def": "Matching packets are logged to a buffer for later review, and processing continues with the next action",
    "options": [
      "Matching packets are dropped and logged",
      "Matching packets are logged to a buffer for later review, and processing continues with the next action",
      "All traffic on the interface is permanently stored to disk",
      "The firewall filter is disabled and only logging occurs"
    ],
    "explanation": "The 'log' action records packet header information in a buffer (viewable with 'show firewall log') without affecting the packet's forwarding — it is a non-terminating action.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual é o efeito de aplicar um filtro de firewall com uma ação de 'log' a uma interface?",
    "explanation_pt": "A ação 'log' registra as informações do cabeçalho do pacote em um buffer (visível com 'show firewall log') sem afetar o encaminhamento do pacote - é uma ação sem finalização."
  },
  {
    "qid": 120,
    "term": "Which match condition in a firewall filter term matches packets based on the DSCP value?",
    "def": "dscp",
    "options": [
      "dscp",
      "tos",
      "ip-precedence",
      "cos-value"
    ],
    "explanation": "The 'dscp' match condition matches packets based on the Differentiated Services Code Point (DSCP) value in the IP header, commonly used for QoS classification.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual condição de correspondência em um termo de filtro de firewall corresponde aos pacotes com base no valor DSCP?",
    "explanation_pt": "A condição de correspondência 'dscp' corresponde aos pacotes com base no valor do Ponto de Código de Serviços Diferenciados (DSCP) no cabeçalho IP, comumente usado para classificação de QoS."
  },
  {
    "qid": 121,
    "term": "What is a policer in the context of Junos firewall filters?",
    "def": "A rate-limiting mechanism that controls the amount of traffic allowed to pass",
    "options": [
      "A routing policy that blocks all traffic",
      "A rate-limiting mechanism that controls the amount of traffic allowed to pass",
      "A tool for monitoring firewall rule hits",
      "A process for encrypting firewall logs"
    ],
    "explanation": "A policer is a rate-limiting tool that can be referenced within a firewall filter term to enforce bandwidth limits, discarding or marking traffic that exceeds the defined rate.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "O que é um policial no contexto dos filtros de firewall Junos?",
    "explanation_pt": "Um policial é uma ferramenta de limitação de taxa que pode ser referenciada dentro de um termo de filtro de firewall para impor limites de largura de banda, descartando ou marcando o tráfego que excede a taxa definida."
  },
  {
    "qid": 122,
    "term": "In a Junos routing policy, what happens if a route does not match any term in the policy?",
    "def": "The default policy action of the protocol applies",
    "options": [
      "The route is always accepted",
      "The default policy action of the protocol applies",
      "The route is logged and discarded",
      "The policy is re-evaluated from the beginning"
    ],
    "explanation": "If a route does not match any explicit term in a routing policy, the protocol's default policy takes effect — for example, BGP's default import policy accepts all valid routes.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Em uma política de roteamento Junos, o que acontece se uma rota não corresponder a nenhum termo da política?",
    "explanation_pt": "Se uma rota não corresponder a nenhum termo explícito em uma política de roteamento, a política padrão do protocolo entrará em vigor — por exemplo, a política de importação padrão do BGP aceita todas as rotas válidas."
  },
  {
    "qid": 123,
    "term": "Which routing policy action modifies a route attribute without making a final accept/reject decision?",
    "def": "A non-terminating action such as setting a metric or community",
    "options": [
      "accept",
      "reject",
      "A non-terminating action such as setting a metric or community",
      "discard"
    ],
    "explanation": "Non-terminating actions (like setting metric, preference, or community) modify route attributes but allow evaluation to continue to the next term or the default policy action.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Qual ação da política de roteamento modifica um atributo de rota sem tomar uma decisão final de aceitação/rejeição?",
    "explanation_pt": "Ações sem término (como definição de métrica, preferência ou comunidade) modificam os atributos da rota, mas permitem que a avaliação continue para o próximo termo ou para a ação de política padrão."
  },
  {
    "qid": 124,
    "term": "What does the 'prefix-list-filter' match condition do in a routing policy?",
    "def": "It matches routes whose destination prefix appears in a named prefix list",
    "options": [
      "It matches routes based on the source IP of the packet",
      "It matches routes whose destination prefix appears in a named prefix list",
      "It filters routes based on the AS path length",
      "It matches routes based on the next-hop address only"
    ],
    "explanation": "'prefix-list-filter' references a named prefix list and matches routes whose destination prefix is contained in that list, enabling flexible and reusable match conditions.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "O que a condição de correspondência 'prefix-list-filter' faz em uma política de roteamento?",
    "explanation_pt": "'prefix-list-filter' faz referência a uma lista de prefixos nomeada e corresponde a rotas cujo prefixo de destino está contido nessa lista, permitindo condições de correspondência flexíveis e reutilizáveis."
  },
  {
    "qid": 125,
    "term": "When a firewall filter is applied to the loopback interface (lo0), what type of traffic does it affect?",
    "def": "Traffic destined to or originated from the router itself (control plane traffic)",
    "options": [
      "Only transit traffic passing through the router",
      "Traffic destined to or originated from the router itself (control plane traffic)",
      "Only multicast traffic",
      "Only traffic from directly connected networks"
    ],
    "explanation": "Filters on lo0 protect the Routing Engine by controlling traffic destined to the device itself, such as SSH, BGP, OSPF, and SNMP — this is a critical security best practice.",
    "domain": "Routing Policy & Firewall Filters",
    "module": "JNCIA-Junos (JN0-106) - Routing Policy & Firewall Filters",
    "theme": "JNCIA",
    "term_pt": "Quando um filtro de firewall é aplicado à interface de loopback (lo0), que tipo de tráfego ele afeta?",
    "explanation_pt": "Os filtros em lo0 protegem o Mecanismo de Roteamento controlando o tráfego destinado ao próprio dispositivo, como SSH, BGP, OSPF e SNMP — esta é uma prática recomendada de segurança crítica."
  }
];