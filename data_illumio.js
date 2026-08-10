const dataIllumio = [
  {
    "term": "Which of the following is an example of an 'Environment' label?",
    "def": "E-Development",
    "options": [
      "Role",
      "E-Development",
      "Application",
      "Environment"
    ],
    "explanation": "O prefixo E- representa o rótulo de Environment , que indica o estágio de implantação do workload , como desenvolvimento, teste ou produção.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 1,
    "term_pt": "Qual das alternativas a seguir é um exemplo de rótulo 'Meio Ambiente'?",
    "explanation_pt": "O prefixo E- representa o rótulo de Meio Ambiente, que indica o estágio de implantação da carga de trabalho, como desenvolvimento, teste ou produção."
  },
  {
    "term": "Why is it beneficial to use prefixes like 'R -' for role labels?",
    "def": "It makes label types easier to identify",
    "options": [
      "It makes label types easier to identify",
      "Role",
      "Environment",
      "Application"
    ],
    "explanation": "Prefixos como R- (Role), A- (Application), E- (Environment), e L- (Location) facilitam a identificação rápida do tipo de rótulo, promovendo clareza e consistência.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 2,
    "term_pt": "Por que é benéfico usar prefixos como 'R -' para rótulos de funções?",
    "explanation_pt": "Prefixos como R- (Função), A- (Aplicação), E- (Meio Ambiente), e L- (Localização) facilitam a identificação rápida do tipo de rótulo, promovendo clareza e consistência."
  },
  {
    "term": "A user-defined label for \"Cost Centre\" needs to be applied to all relevant workloads. What is the first step?",
    "def": "Add the new label category information to the naming conventions document",
    "options": [
      "Add the new label category information to the naming conventions document",
      "Environment",
      "Application",
      "Role"
    ],
    "explanation": "Antes de aplicar um rótulo personalizado, é essencial documentar sua categoria nas convenções de nomenclatura para garantir consistência e entendimento entre os usuários.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 3,
    "term_pt": "Um rótulo definido pelo usuário para \"Centro de Custo\" precisa ser aplicado a todas as cargas de trabalho relevantes. Qual é o primeiro passo?",
    "explanation_pt": "Antes de aplicar um rótulo personalizado, é essencial documentar sua categoria nas convenções de nomenclatura para garantir consistência e entendimento entre os usuários."
  },
  {
    "term": "If a workload is labeled as 'web server' and the environment is 'production,' what can be achieved?",
    "def": "A policy can be created that applies only to web servers in production",
    "options": [
      "Application",
      "Environment",
      "Role",
      "A policy can be created that applies only to web servers in production"
    ],
    "explanation": "Combinando os rótulos Role e Environment , é possível criar políticas específicas que se aplicam apenas a workloads com essas características.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 4,
    "term_pt": "Se uma carga de trabalho for rotulada como “servidor web” e o ambiente for “produção”, o que pode ser alcançado?",
    "explanation_pt": "Combinando os rótulos Função e Meio Ambiente, é possível criar políticas específicas que se apliquem apenas a cargas de trabalho com essas características."
  },
  {
    "term": "Which of the following best describes the usage of IP lists in the Illumio platform?",
    "def": "For covering traffic from workloads that don’t have installed VENs",
    "options": [
      "For covering traffic from workloads that don’t have installed VENs",
      "To allow or block specific communications as per the new policy",
      "Put",
      "To secure communications with the PCE"
    ],
    "explanation": "As IP lists são usadas para definir regras de tráfego para workloads que não possuem VEN (Virtual Enforcement Node) instalado, permitindo segmentação mesmo sem agentes.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 5,
    "term_pt": "Qual das alternativas a seguir descreve melhor o uso de listas de IP na plataforma Illumio?",
    "explanation_pt": "As listas de IP são usadas para definir regras de tráfego para cargas de trabalho que não possuem VEN (Virtual Enforcement Node) instalado, permitindo a segmentação mesmo sem agentes."
  },
  {
    "term": "Which label would you use to specify that a workload operates in a testing environment?",
    "def": "E-Testing",
    "options": [
      "Role",
      "E-Testing",
      "Environment",
      "Application"
    ],
    "explanation": "O rótulo E-Testing indica que o workload está em ambiente de testes, essencial para aplicar políticas específicas.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 6,
    "term_pt": "Qual rótulo você usaria para especificar que uma carga de trabalho opera em um ambiente de teste?",
    "explanation_pt": "O rótulo E-Testing indica que a carga de trabalho está em ambiente de testes, essencial para aplicar políticas específicas."
  },
  {
    "term": "What should you consider when choosing label categories for your naming conventions?",
    "def": "The different types of objects to label and choosing labels that are meaningful and easy to remember",
    "options": [
      "Role",
      "Application",
      "Environment",
      "The different types of objects to label and choosing labels that are meaningful and easy to remember"
    ],
    "explanation": "Rótulos devem ser claros e intuitivos , facilitando a gestão e aplicação de políticas.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 7,
    "term_pt": "O que você deve considerar ao escolher categorias de rótulos para suas convenções de nomenclatura?",
    "explanation_pt": "Os rótulos devem ser claros e intuitivos, facilitando a gestão e aplicação de políticas."
  },
  {
    "term": "What analogy is used to explain labels in the Illumio platform?",
    "def": "Postal system",
    "options": [
      "Postal system",
      "Environment",
      "Role",
      "Application"
    ],
    "explanation": "A analogia com o sistema postal ajuda a entender como os rótulos funcionam como partes de um endereço, permitindo segmentação precisa.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 8,
    "term_pt": "Que analogia é usada para explicar os rótulos na plataforma Illumio?",
    "explanation_pt": "A analogia com o sistema postal ajuda a entender como os rótulos funcionam como partes de um endereço, permitindo segmentação precisa."
  },
  {
    "term": "You have created a new user -defined label category and added labels to it. However, some workloads are not being managed correctly. What might be a possible reason?",
    "def": "The base 4 labels were not assigned to the workloads",
    "options": [
      "Role",
      "Application",
      "The base 4 labels were not assigned to the workloads",
      "Environment"
    ],
    "explanation": "Os workloads precisam dos 4 rótulos base (Role, Application, Environment, Location) para serem corretamente gerenciados.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 9,
    "term_pt": "Você criou uma nova categoria de rótulo definida pelo usuário e adicionou rótulos a ela. No entanto, algumas cargas de trabalho não estão sendo gerenciadas corretamente. Qual poderia ser uma possível razão?",
    "explanation_pt": "As cargas de trabalho precisam de 4 rótulos base (Função, Aplicação, Ambiente, Localização) para serem gerenciadas corretamente."
  },
  {
    "term": "Which label would be most appropriate for a workload using an asset management application?",
    "def": "A-AssetManagement",
    "options": [
      "A-AssetManagement",
      "Application",
      "Environment",
      "Role"
    ],
    "explanation": "O prefixo A- representa Application , e \"AssetManagement\" identifica o aplicativo usado pelo workload.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 10,
    "term_pt": "Qual rótulo seria mais apropriado para uma carga de trabalho que usa um aplicativo de gerenciamento de ativos?",
    "explanation_pt": "O prefixo A- representa Application e “AssetManagement” identifica o aplicativo usado pela carga de trabalho."
  },
  {
    "term": "What types of Windows based services are supported (Choose 2)",
    "def": "Windows Inbound Process Based Service",
    "options": [
      "To get security in place while developing allow rules",
      "automated policy checks",
      "update peers that the workload is trusted again",
      "Windows Inbound Process Based Service"
    ],
    "explanation": "Illumio suporta serviços baseados em processo para tráfego de entrada e saída no Windows.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 11,
    "term_pt": "Quais tipos de serviços baseados no Windows são suportados (escolha 2)",
    "explanation_pt": "Illumio suporta serviços baseados em processo para tráfego de entrada e saída no Windows."
  },
  {
    "term": "After implementing naming conventions, you find that some personnel are not following them correctly. What is a necessary step to address this issue?",
    "def": "Train relevant personnel on how to use the conventions consistently",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Train relevant personnel on how to use the conventions consistently"
    ],
    "explanation": "Treinamento garante que todos compreendam e apliquem corretamente as convenções de nomenclatura.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 12,
    "term_pt": "Depois de implementar as convenções de nomenclatura, você descobre que algumas pessoas não as seguem corretamente. Qual é a etapa necessária para resolver esse problema?",
    "explanation_pt": "Treinamento garante que todos compreendam e apliquem corretamente as convenções de nomenclatura."
  },
  {
    "term": "What does the 'Role' label represent in the Illumio platform?",
    "def": "The building or house",
    "options": [
      "Role",
      "The building or house",
      "Application",
      "Environment"
    ],
    "explanation": "Na analogia postal, o rótulo Role representa a função do workload , como \"Web Server\" ou \"Database\".",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 13,
    "term_pt": "O que o rótulo 'Função' representa na plataforma Illumio?",
    "explanation_pt": "Na analogia postal, o rótulo Role representa a função do workload , como \"Web Server\" ou \"Database\"."
  },
  {
    "term": "Which of the following is an example of a Windows Port and/or Protocol in a Windows Process -Based service?",
    "def": "514 UDP",
    "options": [
      "To preserve existing Linux host configurations",
      "A web interface",
      "514 UDP",
      "E-Testing"
    ],
    "explanation": "Embora pareça incompleto, 514 UDP é um exemplo válido de porta e protocolo que pode ser usado em serviços baseados em processo no Windows, especialmente quando o processo é descoberto automaticamente pelo VEN.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 14,
    "term_pt": "Qual das alternativas a seguir é um exemplo de porta e/ou protocolo do Windows em um serviço baseado em processo do Windows?",
    "explanation_pt": "Embora pareça incompleto, 514 UDP é um exemplo válido de porta e protocolo que pode ser usado em serviços baseados em processo no Windows, especialmente quando o processo é descoberto automaticamente pelo VEN."
  },
  {
    "term": "Which prefix is recommended for 'Role' labels to make them easier to identify?",
    "def": "R-",
    "options": [
      "Role",
      "R-",
      "Application",
      "Environment"
    ],
    "explanation": "O prefixo R- identifica rótulos de Role, facilitando a leitura e organização dos workloads por função.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 15,
    "term_pt": "Qual prefixo é recomendado para rótulos de 'Função' para facilitar sua identificação?",
    "explanation_pt": "O prefixo R- identifica rótulos de função, facilitando a leitura e organização das cargas de trabalho por função."
  },
  {
    "term": "Which label type can be user -defined to create new categories?",
    "def": "Flexible labels",
    "options": [
      "Role",
      "Application",
      "Flexible labels",
      "Environment"
    ],
    "explanation": "Além dos 4 rótulos base, o Illumio permite criar categorias flexíveis para atender necessidades específicas.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 16,
    "term_pt": "Qual tipo de rótulo pode ser definido pelo usuário para criar novas categorias?",
    "explanation_pt": "Além dos 4 rótulos base, o Illumio permite criar categorias flexíveis para atender às necessidades específicas."
  },
  {
    "term": "What should your naming conventions document include to ensure consistency?",
    "def": "Guidelines for labels and all other policy objects",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Guidelines for labels and all other policy objects"
    ],
    "explanation": "O documento deve conter diretrizes claras para rótulos e objetos de política, garantindo consistência.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 17,
    "term_pt": "O que seu documento de convenções de nomenclatura deve incluir para garantir consistência?",
    "explanation_pt": "O documento deve conter diretrizes claras para rótulos e objetos de política, garantindo consistência."
  },
  {
    "term": "If a workload labeled \"CRM\" needs to be moved from \"development\" to \"production,\" what label needs to be updated?",
    "def": "Environment",
    "options": [
      "Application",
      "Role",
      "Environment",
      "Location"
    ],
    "explanation": "O rótulo Environment define o estágio de implantação. Deve ser atualizado para refletir a mudança.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 18,
    "term_pt": "Se uma carga de trabalho denominada “CRM” precisar ser movida de “desenvolvimento” para “produção”, qual rótulo precisa ser atualizado?",
    "explanation_pt": "O rótulo Meio Ambiente define o estágio de implantação. Deve ser atualizado para refletir a mudança."
  },
  {
    "term": "An administrator labeled as 'security manager' cannot access a specific workload labeled 'security'. What could be the problem?",
    "def": "The environment label is missing",
    "options": [
      "Application",
      "Role",
      "Environment",
      "The environment label is missing"
    ],
    "explanation": "A ausência do rótulo Environment pode impedir que as políticas sejam aplicadas corretamente, bloqueando o acesso.",
    "module": "110 Labels & Policy Objects (Self Paced)",
    "theme": "Associate",
    "qid": 19,
    "term_pt": "Um administrador rotulado como 'gerente de segurança' não pode acessar uma carga de trabalho específica rotulada como 'segurança'. Qual poderia ser o problema?",
    "explanation_pt": "A ausência do rótulo Meio Ambiente pode impedir que as políticas sejam aplicadas corretamente, bloqueando o acesso."
  },
  {
    "term": "What does it mean when a workload is in \"Offline\" state?",
    "def": "The workload cannot communicate with the PCE.",
    "options": [
      "to enable one-time login across multiple platforms",
      "Investigate errors reported by the VEN during policy application.",
      "Both source",
      "The workload cannot communicate with the PCE."
    ],
    "explanation": "• Por que está certo: “Offline” indica perda de comunicação entre o VEN e o PCE, logo não há sincronização de políticas, atualização de estado ou telemetria. • Impacto: O workload não recebe novas policies e não reporta eventos, podendo operar com configurações desatualizadas. • Por que outras opções não servem: Qualquer alternativa que sugira funcionamento normal contradiz a definição de “Offline”.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 20,
    "term_pt": "O que significa quando uma carga de trabalho está no estado \"Off-line\"?",
    "explanation_pt": "• Por que está certo: “Offline” indica perda de comunicação entre o VEN e o PCE, logo não há sincronização de políticas, atualização de estado ou telemetria. • Impacto: A carga de trabalho não recebe novas políticas e não reporta eventos, podendo operar com configurações desatualizadas. • Por que outras opções não servem: Qualquer alternativa que sugira o funcionamento normal contradiz a definição de “Offline”."
  },
  {
    "term": "Which process should be followed to update the VEN and verify its new version on Windows?",
    "def": "stop → update VEN software → start → version",
    "options": [
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "stop → update VEN software → start → version",
      "Create specific allow rules"
    ],
    "explanation": "• Por que está certo: Parar o serviço evita arquivos bloqueados; atualizar aplica os binários; iniciar restaura a operação; “version” confirma a atualização. • Boas práticas: Não altera pareamento nem enforcement; é uma manutenção controlada do serviço. • Por que deactivate/activate está errado: Muda estado de enforcement/pareamento sem necessidade. “Unpair/pair” é mais disruptivo e não é exigido para update.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 21,
    "term_pt": "Qual processo deve ser seguido para atualizar o VEN e verificar sua nova versão no Windows?",
    "explanation_pt": "• Por que está certo: Parar o serviço evita arquivos bloqueados; atualizar aplicativos binários; iniciar a restauração da operação; “versão” confirma a atualização. • Boas práticas: Não altera pareamento nem fiscalização; é uma manutenção controlada do serviço. • Por que desativar/ativar está errado: Muda estado de fiscalização/pareamento sem necessidade. “Desemparelhar/emparelhar” é mais perturbador e não é exigido para atualização."
  },
  {
    "term": "What does \"Offline\" state mean for a workload?",
    "def": "The workload cannot communicate with the PCE.",
    "options": [
      "Guidelines for labels and all other policy objects",
      "Tier-to-Tier Segmentation",
      "Postal system",
      "The workload cannot communicate with the PCE."
    ],
    "explanation": "• Por que está certo: É a definição operacional: sem heartbeats e sem canal de controle com o PCE. • Causas comuns: Firewall, DNS, rota, certificado, ou serviço VEN parado.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 22,
    "term_pt": "O que significa o estado \"Off-line\" para uma carga de trabalho?",
    "explanation_pt": "• Por que está certo: É a definição operacional: sem heartbeats e sem canal de controle com o PCE. • Causas comuns: Firewall, DNS, rota, certificado, ou serviço VEN parado."
  },
  {
    "term": "Which command unpairs a VEN from the PCE on Windows?",
    "def": "illumio-ven-ctl.ps1 unpair",
    "options": [
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Adjust segmentation rules",
      "illumio-ven-ctl.ps1 unpair"
    ],
    "explanation": "• Por que está certo: “unpair” remove o vínculo criptográfico e lógico do VEN com o PCE. • Efeito: O workload deixa de receber policies e telemetria até novo “pair”. • Por que outros comandos não servem: “stop”/“suspend” não removem o vínculo; apenas afetam execução/enforcement.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 23,
    "term_pt": "Qual comando desemparelha um VEN do PCE no Windows?",
    "explanation_pt": "• Por que está certo: “unpair” remove o vínculo criptográfico e lógico do VEN com o PCE. • Efeito: A carga de trabalho deixa de receber políticas e telemetria até novo “par”. • Por que outros comandos não servem: “stop”/“suspend” não removem o vínculo; apenas afeta execução/execução."
  },
  {
    "term": "How to resolve a workload that entered \"Offline\" state?",
    "def": "Check network connectivity issues and ensure the workload can communicate with the PCE.",
    "options": [
      "If the changes are in draft mode or pending provisioning",
      "Check network connectivity issues and ensure the workload can communicate with the PCE.",
      "The VEN is offline and excluded from checks.",
      "Environment Ringfencing"
    ],
    "explanation": "• Por que está certo: O problema central é comunicação; resolver rede/filtro/rota restaura heartbeats e sync. • Passos típicos: Testar porta 8444/TCP, DNS do PCE, caminhos de TLS, políticas locais de firewall. • Por que outras ações são menos efetivas: Sem rede, qualquer ação no VEN não restabelece conexão.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 24,
    "term_pt": "Como resolver uma carga de trabalho que entrou no estado “Offline”?",
    "explanation_pt": "• Por que está certo: O problema central é comunicação; resolver rede/filtro/rota restaura heartbeats e sincroniza. • Passos típicos: Testar porta 8444/TCP, DNS do PCE, caminhos de TLS, políticas locais de firewall. • Por que outras ações são menos efetivas: Sem rede, qualquer ação no VEN não restabelece conexão."
  },
  {
    "term": "What is the first step when troubleshooting VEN –PCE connection issues?",
    "def": "Verify firewall rules allow traffic on port 8444 TCP",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Verify firewall rules allow traffic on port 8444 TCP",
      "Define clear labeling and policy rules"
    ],
    "explanation": "• Por que está certo: 8444/TCP é o canal padrão de controle entre VEN e PCE; se bloqueado, não há sync. • Sequência: Validar porta, DNS, TLS, roteamento. • Por que outros checks depois: Sem a porta aberta, checagens avançadas são infrutíferas.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 25,
    "term_pt": "Qual é a primeira etapa para solucionar problemas de conexão VEN –PCE?",
    "explanation_pt": "• Por que está certo: 8444/TCP é o canal padrão de controle entre VEN e PCE; está bloqueado, não há sincronização. • Sequência: Validar porta, DNS, TLS, roteamento. • Por que outros cheques depois: Sem a porta aberta, verificagens avançadas são infrutíferas."
  },
  {
    "term": "When does the VEN use Ipsec?",
    "def": "To secure communications with the PCE",
    "options": [
      "Ipfilter",
      "iptables",
      "To secure communications with the PCE",
      "Ipsec"
    ],
    "explanation": "• Por que está certo: Ipsec provê criptografia, integridade e autenticação para o canal VEN ↔PCE. • Resultado: Mitiga interceptação, spoofing e manipulação de políticas. • Alternativas inadequadas: Usos fora do canal de controle não refletem o propósito principal.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 26,
    "term_pt": "Quando o VEN usa Ipsec?",
    "explanation_pt": "• Por que está certo: Ipsec fornece criptografia, integridade e autenticação para o canal VEN ↔PCE. • Resultado: Mitiga interceptação, spoofing e manipulação de políticas. • Alternativas convincentes: Usos fora do canal de controle não refletem o propósito principal."
  },
  {
    "term": "How to prevent incidents after missed heartbeats?",
    "def": "Implement regular health checks and monitor heartbeats closely.",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Implement regular health checks and monitor heartbeats closely."
    ],
    "explanation": "• Por que está certo: Heartbeats são o “sinal de vida” do VEN; monitorar permite ação rápida antes de virar “Offline”. • Medidas: Alertas, thresholds, verificação de latência e perda de pacotes, watchdog do serviço. • Por que soluções reativas falham: Sem monitoramento, a detecção é tardia e aumenta risco.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 27,
    "term_pt": "Como prevenir incidentes após batimentos cardíacos perdidos?",
    "explanation_pt": "• Por que está certo: Heartbeats são o “sinal de vida” do VEN; Monitorar permite ação rápida antes de virar “Offline”. • Medidas: Alertas, limiares, verificação de latência e perda de pacotes, watchdog do serviço. • Por que soluções reativas falham: Sem monitoramento, a detecção é tardia e aumenta o risco."
  },
  {
    "term": "Which command suspends the VEN on a workload?",
    "def": "illumio-ven-ctl suspend",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "illumio-ven-ctl suspend"
    ],
    "explanation": "• Por que está certo: “suspend” pausa enforcement e aplicação de políticas, útil para manutenção/testes, sem remover pareamento. • Vantagem: Reversível e controlado. • Por que “stop”/“deactivate” não são equivalentes: “stop” para o serviço; “deactivate” muda enforcement/estado e é mais disruptivo.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 28,
    "term_pt": "Qual comando suspende o VEN em uma carga de trabalho?",
    "explanation_pt": "• Por que está certo: “suspend” pausa compliance e aplicação de políticas, útil para manutenção/testes, sem remover pareamento. • Vantagem: Reversível e controlado. • Por que “stop”/“deactivate” não são equivalentes: “stop” para o serviço; “desativar” a aplicação de muda/estado e é mais disruptivo."
  },
  {
    "term": "What does \"Missed 12 Heartbeats\" imply for the VEN?",
    "def": "The VEN is offline and excluded from checks.",
    "options": [
      "The VEN is offline and excluded from checks.",
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "• Por que está certo: Após múltiplos heartbeats perdidos, o VEN é marcado como “Offline” e sai de verificações ativas. • Consequência: Sem sync de policies; exige investigação de rede/serviço.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 29,
    "term_pt": "O que “Missed 12 Heartbeats” significa para o VEN?",
    "explanation_pt": "• Por que está certo: Após vários batimentos cardíacos perdidos, o VEN é marcado como “Offline” e sai de verificações ativas. • Consequência: Sem sincronização de políticas; exige investigação de rede/serviço."
  },
  {
    "term": "What could cause a VEN to fail receiving a new encryption key from the PCE?",
    "def": "Network connectivity issues between VEN and PCE",
    "options": [
      "Create specific allow rules",
      "Network connectivity issues between VEN and PCE",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "• Por que está certo: A rotação/renovação de chave exige canal confiável; sem rede/TLS, não há entrega de chave. • Causas: Porta bloqueada, falha de DNS, MTU/rota, certificação inválida. • Por que disco/CPU não são causa direta: Afetam performance, mas não a troca segura de chaves.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 30,
    "term_pt": "O que poderia fazer com que um VEN não recebesse uma nova chave de criptografia do PCE?",
    "explanation_pt": "• Por que está certo: A rotação/renovação de chave exige canal confiável; sem rede/TLS, não há entrega de chave. • Causas: Porta bloqueada, falha de DNS, MTU/rota, certificação inválida. • Por que disco/CPU não são causa direta: Afetam o desempenho, mas não a troca segura de chaves."
  },
  {
    "term": "What actions should be taken when a workload is in \"Suspended\" state?",
    "def": "Investigate logs and diagnose the cause of suspension.",
    "options": [
      "login.illum.io:443",
      "Putting a boundary around all the workloads in an environment",
      "Investigate logs and diagnose the cause of suspension.",
      "json' -d '{\"data\":\"example\"}'"
    ],
    "explanation": "• Por que está certo: “Suspended” é intencional ou por erro; logs do VEN/SO indicam origem (comando, falha, compliance). • Evita: Reinstalações desnecessárias e perda de contexto. • Depois do diagnóstico: Retomar enforcement com ação apropriada.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 31,
    "term_pt": "Quais ações devem ser tomadas quando uma carga de trabalho está no estado \"Suspenso\"?",
    "explanation_pt": "• Por que está certo: “Suspended” é intencional ou por erro; logs do VEN/SO indicam origem (comando, falha, compliance). • Evita: Reinstalações desnecessárias e perda de contexto. • Depois do diagnóstico: Retomar a aplicação com ação pertinente."
  },
  {
    "term": "What is the difference between managed and unmanaged workloads in terms of enforcement?",
    "def": "Managed workloads always have inbound and outbound enforcement points.",
    "options": [
      "Full",
      "Idle",
      "which can then be used to apply policies",
      "Managed workloads always have inbound and outbound enforcement points."
    ],
    "explanation": "• Por que está certo: Workloads “managed” têm VEN e aplicam policies bidirecionais no host; “unmanaged” não fazem enforcement. • Efeito: Segmentação efetiva e controle granular só com managed.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 32,
    "term_pt": "Qual é a diferença entre cargas de trabalho gerenciadas e não gerenciadas em termos de aplicação?",
    "explanation_pt": "• Por que está certo: Cargas de trabalho “gerenciadas” têm VEN e aplicam políticas bidirecionais no host; “não gerenciado” não faz fiscalização. • Efeito: Segmentação efetiva e controle granular só com gerenciamento."
  },
  {
    "term": "How can you ensure consistent policy application when some workloads cannot install VEN?",
    "def": "Utilize unmanaged workloads as policy enforcement placeholders",
    "options": [
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Utilize unmanaged workloads as policy enforcement placeholders",
      "Adjust segmentation rules"
    ],
    "explanation": "• Por que está certo: Placeholders permitem modelar políticas e dependências para ativos sem VEN, mantendo coerência da malha de segurança. • Uso prático: Representar sistemas legados/terceiros em regras e simulações, sem enforcement no host. • Por que “limitar a comunicação a managed” falha: Nem sempre é viável; pode quebrar fluxos necessários e não resolve a necessidade de modelagem.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 33,
    "term_pt": "Como você pode garantir a aplicação consistente de políticas quando algumas cargas de trabalho não conseguem instalar o VEN?",
    "explanation_pt": "• Por que está certo: Placeholders permitem políticas e dependências modelares para ativos sem VEN, mantendo a coerência da malha de segurança. • Uso prático: Representar sistemas legados/terceiros em regras e simulações, sem aplicação no host. • Por que “limitar a comunicação a gerenciada” falha: Nem sempre é viável; pode quebrar fluxos necessários e não resolver a necessidade de modelagem."
  },
  {
    "term": "What is essential to ensure a VEN upgrade proceeds correctly?",
    "def": "The PCE VEN repository must have the correct version of the VEN software and the latest compatibility matrix",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "The PCE VEN repository must have the correct version of the VEN software and the latest compatibility matrix",
      "Define clear labeling and policy rules"
    ],
    "explanation": "• Por que está certo: Compatibilidade entre versão do VEN, SO e PCE é mandatória; sem isso, o upgrade falha ou fica inconsistente. • Boa prática: Validar “compatibility matrix” e disponibilizar pacotes corretos no PCE repository.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 34,
    "term_pt": "O que é essencial para garantir que uma atualização do VEN ocorra corretamente?",
    "explanation_pt": "• Por que está certo: Compatibilidade entre versão do VEN, SO e PCE é obrigatória; sem isso, a atualização falha ou fica inconsistente. • Boa prática: Validar “matriz de compatibilidade” e disponibilizar pacotes corretos no repositório PCE."
  },
  {
    "term": "What benefit does the Blocked + Allowed traffic visibility mode offer over Blocked mode?",
    "def": "It collects details for both allowed and blocked connections.",
    "options": [
      "Blocked + Allowed",
      "Blocked",
      "Off (No Detail)",
      "It collects details for both allowed and blocked connections."
    ],
    "explanation": "• Por que está certo: Amplia a telemetria para incluir tráfego permitido, permitindo afinar políticas com base em uso real. • Resultado: Menos falsos bloqueios e melhor planejamento de enforcement.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 35,
    "term_pt": "Qual benefício o modo de visibilidade de tráfego Bloqueado + Permitido oferece em relação ao modo Bloqueado?",
    "explanation_pt": "• Por que está certo: Amplia a telemetria para incluir o tráfego permitido, permitindo afinar políticas com base em uso real. • Resultado: Menos falsos bloqueios e melhor planejamento de execução."
  },
  {
    "term": "Which mode provides the least detail about workload traffic connections?",
    "def": "Off (No Detail)",
    "options": [
      "Full",
      "Off (No Detail)",
      "Idle",
      "Adjust segmentation rules"
    ],
    "explanation": "• Por que está certo: “Off” desativa coleta/telemetria de tráfego; logo, fornece zero detalhes. • Comparação: “Blocked” só bloqueios; “Blocked + Allowed” ambos; “Visibility” é o mais rico.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 36,
    "term_pt": "Qual modo fornece menos detalhes sobre conexões de tráfego de carga de trabalho?",
    "explanation_pt": "• Por que está certo: “Off” desativa coleta/telemetria de tráfego; logotipo, fornece zero detalhes. • Comparação: “Bloqueado” só bloqueios; “Bloqueado + Permitido” ambos; “Visibilidade” é o mais rico."
  },
  {
    "term": "The VEN reports \"Active (Syncing)\" but fails to apply the new policy. What should be done?",
    "def": "Investigate errors reported by the VEN during policy application.",
    "options": [
      "Define clear labeling and policy rules",
      "Investigate errors reported by the VEN during policy application.",
      "Adjust segmentation rules",
      "Create specific allow rules"
    ],
    "explanation": "• Por que está certo: O estado indica tentativa de sync; falhas na aplicação constam em logs/erros do VEN, essenciais para identificar causa (conflitos, dependências, falhas de compilação). • Ações: Checar logs do VEN, status do policy compiler e conectividade.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 37,
    "term_pt": "O VEN informa \"Ativo (Sincronização)\", mas não aplica a nova política. O que deveria ser feito?",
    "explanation_pt": "• Por que está certo: O estado indica tentativa de sincronização; falhas na aplicação constam em logs/erros do VEN, essenciais para identificar causa (conflitos, dependências, falhas de compilação). • Ações: Verificar logs do VEN, status do compilador de políticas e conectividade."
  },
  {
    "term": "Which of the following is a requirement for configuring the VEN software after installation?",
    "def": "Using a script and activation key",
    "options": [
      "Using a script and activation key",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "• Por que está certo: A configuração exige script de ativação e “activation key” derivada do pairing profile para autenticar e parear com o PCE. • Sem isso: O VEN não entra em “Active” nem recebe policies.",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 38,
    "term_pt": "Qual das opções a seguir é um requisito para configurar o software VEN após a instalação?",
    "explanation_pt": "• Por que está certo: A configuração exige script de ativação e “chave de ativação” derivada do perfil de emparelhamento para autenticar e parear com o PCE. • Sem isso: O VEN não entra em “Ativo” nem recebe políticas."
  },
  {
    "term": "Why are custom iptables rules important in the Illumio platform?",
    "def": "To preserve existing Linux host configurations",
    "options": [
      "To preserve existing Linux host configurations",
      "Ipsec",
      "iptables",
      "Ipfilter"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 39,
    "term_pt": "Por que as regras personalizadas de iptables são importantes na plataforma Illumio?"
  },
  {
    "term": "What is a primary benefit of using application micro -segmentation with minimal effort?",
    "def": "90% reduction in the attack surface",
    "options": [
      "90% reduction in the attack surface",
      "Environmental Segmentation",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 40,
    "term_pt": "Qual é o principal benefício de usar a microssegmentação de aplicativos com esforço mínimo?"
  },
  {
    "term": "A new application requires interaction between components within the same scope. Which rule type should be used?",
    "def": "Intra-Scope Rules",
    "options": [
      "Extra-Scope Rules",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 41,
    "term_pt": "Uma nova aplicação requer interação entre componentes do mesmo escopo. Qual tipo de regra deve ser usado?"
  },
  {
    "term": "When should you switch to using \"Specific Workloads\" and \"Specific Services\"?",
    "def": "Once the exact services and workload roles are known",
    "options": [
      "Configure custom roles with appropriate scopes for each group",
      "Define Extra -Scope Rules",
      "Implement nano -segmentation",
      "Once the exact services and workload roles are known"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 42,
    "term_pt": "Quando você deve passar a usar \"Cargas de trabalho específicas\" e \"Serviços específicos\"?"
  },
  {
    "term": "Why is it essential to start with broader definitions when defining rules?",
    "def": "To learn the specific roles and services that need to be allowed",
    "options": [
      "To learn the specific roles and services that need to be allowed",
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 43,
    "term_pt": "Por que é essencial começar com definições mais amplas ao definir regras?"
  },
  {
    "term": "Dev↔Prod communications are not controlled. What should you do?",
    "def": "Implement deny rules and create specific allow rules for required",
    "options": [
      "Through the PCE Web Console or REST API",
      "Problem with the VEN or security policy",
      "Implement deny rules and create specific allow rules for required",
      "Network connectivity issues between VEN and PCE"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 44,
    "term_pt": "As comunicações Dev↔Prod não são controladas. O que você deve fazer?"
  },
  {
    "term": "What does application micro -segmentation block?",
    "def": "Both incoming and outgoing communications for the application group",
    "options": [
      "Both incoming and outgoing communications for the application group",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 45,
    "term_pt": "O que a microssegmentação de aplicativos bloqueia?"
  },
  {
    "term": "To permit specific incoming/outgoing communications, what must you do?",
    "def": "Create specific rules",
    "options": [
      "Create specific rules",
      "To block traffic without needing all details",
      "Switch to Specific Workloads/Services",
      "Change VEN Mode to Idle"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 46,
    "term_pt": "Para permitir comunicações específicas de entrada/saída, o que você deve fazer?"
  },
  {
    "term": "After applying deny rules, necessary communications are blocked. What do you do?",
    "def": "Review and adjust allow rules for the specific necessary communications",
    "options": [
      "Review and adjust allow rules for the specific necessary communications",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 47,
    "term_pt": "Depois de aplicar regras de negação, as comunicações necessárias são bloqueadas. O que você faz?"
  },
  {
    "term": "You have a broad rule (\"All Workloads\" + \"All Services\") and need tighter security.",
    "def": "Switch to using \"Specific Workloads\" and \"Specific Services\"",
    "options": [
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Switch to using \"Specific Workloads\" and \"Specific Services\""
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 48,
    "term_pt": "Você tem uma regra ampla (\"Todas as cargas de trabalho\" + \"Todos os serviços\") e precisa de uma segurança mais rígida."
  },
  {
    "term": "An essential application is blocked by a deny rule. What do you do first?",
    "def": "Identify communication needs and create an allow rule",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Identify communication needs and create an allow rule"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 49,
    "term_pt": "Um aplicativo essencial está bloqueado por uma regra de negação. O que você faz primeiro?"
  },
  {
    "term": "What increases when moving from micro -segmentation to nano - segmentation?",
    "def": "Time and effort to manage security policies",
    "options": [
      "Time and effort to manage security policies",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Intra-Scope Rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 50,
    "term_pt": "O que aumenta ao passar da microssegmentação para a nanossegmentação?"
  },
  {
    "term": "External -source communications are not being controlled. Which rule type must be reviewed?",
    "def": "Extra-Scope Rules",
    "options": [
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Extra-Scope Rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 51,
    "term_pt": "As comunicações de fontes externas não estão sendo controladas. Qual tipo de regra deve ser revisado?"
  },
  {
    "term": "Application scope needs to communicate with a global service. What do you do?",
    "def": "Define Extra -Scope rules",
    "options": [
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation",
      "Define Extra -Scope rules",
      "Intra-Scope Rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 52,
    "term_pt": "O escopo do aplicativo precisa se comunicar com um serviço global. O que você faz?"
  },
  {
    "term": "Dev needs temporary RDP access to Prod. What should you do?",
    "def": "Create a temporary allow rule for RDP",
    "options": [
      "PCE",
      "Create a temporary allow rule for RDP",
      "policy enforcement rules",
      "outbound communications"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 53,
    "term_pt": "Dev precisa de acesso RDP temporário ao Prod. O que você deve fazer?"
  },
  {
    "term": "How much does micro -segmentation reduce the attack surface?",
    "def": "90%",
    "options": [
      "Tier-to-Tier Segmentation",
      "90%",
      "Environmental Segmentation",
      "Intra-Scope Rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 54,
    "term_pt": "Quanto a microssegmentação reduz a superfície de ataque?"
  },
  {
    "term": "What color highlights the application currently in scope?",
    "def": "Orange",
    "options": [
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Orange",
      "Environmental Segmentation"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 55,
    "term_pt": "Que cor destaca o aplicativo atualmente em escopo?"
  },
  {
    "term": "Developers need access to a specific database after segmentation. What should you do?",
    "def": "Create specific rules",
    "options": [
      "Environmental Segmentation",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Create specific rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 56,
    "term_pt": "Os desenvolvedores precisam de acesso a um banco de dados específico após a segmentação. O que você deve fazer?"
  },
  {
    "term": "Attack surface still large after segmentation. What additional step can you take?",
    "def": "Implement nano -segmentation",
    "options": [
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Intra-Scope Rules",
      "Implement nano -segmentation"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 57,
    "term_pt": "Superfície de ataque ainda grande após segmentação. Que passo adicional você pode tomar?"
  },
  {
    "term": "Developers need temporary RDP access but strict deny rules exist. What do you do?",
    "def": "Create a temporary allow rule for RDP access",
    "options": [
      "Create a temporary allow rule for RDP access",
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "",
    "module": "120 Workloads (Self Paced)",
    "theme": "Associate",
    "qid": 58,
    "term_pt": "Os desenvolvedores precisam de acesso RDP temporário, mas existem regras rígidas de negação. O que você faz?"
  },
  {
    "term": "Why are custom iptables rules important in the Illumio platform?",
    "def": "To preserve existing Linux host configurations",
    "options": [
      "To preserve existing Linux host configurations",
      "Ipsec",
      "iptables",
      "Ipfilter"
    ],
    "explanation": "O Illumio não substitui completamente o firewall do sistema operacional. Ele usa o que já existe no host , como regras iptables, e adiciona suas próprias regras para aplicar microsegmentação. Se ele ignorasse regras existentes, poderia quebrar serviços críticos do sistema. Por isso ele preserva as regras já presentes — garantindo compatibilidade e estabilidade.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 59,
    "term_pt": "Por que as regras personalizadas de iptables são importantes na plataforma Illumio?",
    "explanation_pt": "O Illumio não substitui completamente o firewall do sistema operacional. Ele usa o que já existe no host , como regras iptables, e adiciona suas próprias regras para aplicar microssegmentação. Se ele ignorasse as regras existentes, poderia quebrar os serviços críticos do sistema. Por isso ele preserva as regras já presentes — garantindo compatibilidade e estabilidade."
  },
  {
    "term": "Primary benefit of micro -segmentation with minimal effort?",
    "def": "90% reduction in the attack surface",
    "options": [
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Intra-Scope Rules",
      "90% reduction in the attack surface"
    ],
    "explanation": "A maior parte dos ataques ocorre por movimentação lateral. Microsegmentação bloqueia todas as conexões que não forem explicitamente permitidas, o que automaticamente: • remove caminhos desnecessários • reduz comunicação entre workloads • impede ataques internos de se espalharem Mesmo com configuração mínima, essa abordagem reduz cerca de 90% da superfície de ataque , porque corta os caminhos que um invasor poderia usar.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 60,
    "term_pt": "Principal benefício da microssegmentação com esforço mínimo?",
    "explanation_pt": "A maior parte dos ataques ocorre por movimentação lateral. A microsegmentação bloqueia todas as conexões que não são explicitamente permitidas, o que automaticamente: • remove caminhos desnecessários • reduz a comunicação entre cargas de trabalho • impede ataques internos de se espalharem Mesmo com configuração mínima, essa abordagem reduz cerca de 90% da superfície de ataque, porque corta os caminhos que um invasor poderia usar."
  },
  {
    "term": "Rule type for interactions inside the same scope?",
    "def": "Intra-Scope Rules",
    "options": [
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Extra-Scope Rules",
      "Intra-Scope Rules"
    ],
    "explanation": "Um application scope agrupa componentes que pertencem à mesma aplicação. Se esses componentes precisam conversar entre si, isso é tráfego interno à aplicação. As Intra-Scope Rules foram criadas exatamente para esse tipo de comunicação. São regras internas, específicas do escopo.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 61,
    "term_pt": "Tipo de regra para interações dentro do mesmo escopo?",
    "explanation_pt": "Um escopo de aplicação agrupa componentes que pertencem à mesma aplicação. Se esses componentes precisam conversar entre si, isso é tráfego interno à aplicação. As Regras Intra-Escopo foram criadas exatamente para esse tipo de comunicação. São regras internas, específicas do escopo."
  },
  {
    "term": "When to use Specific Workloads/Services?",
    "def": "When exact roles/services are known",
    "options": [
      "within tiers",
      "90% reduction in the attack surface",
      "Create specific allow rules for inbound",
      "When exact roles/services are known"
    ],
    "explanation": "No início, você ainda não sabe: • quais portas a aplicação realmente usa • quais workloads conversam entre si Então começa com regras amplas. Depois que o tráfego é observado e entendido no mapa, você pode “estreitar” as regras. Quando você tem clareza do papel de cada workload e do tráfego necessário, aí sim troca para regras específicas , aumentando a segurança.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 62,
    "term_pt": "Quando usar cargas de trabalho/serviços específicos?",
    "explanation_pt": "No início, você ainda não sabe: • quais portas a aplicação realmente usa • quais workloads conversam entre si Então começa com regras amplas. Depois que o tráfego é observado e entendido no mapa, você pode “estreitar” as regras. Quando você tem claro o papel de cada carga de trabalho e o tráfego necessário, aí sim troca para regras específicas, aumentando a segurança."
  },
  {
    "term": "Why start with broader definitions?",
    "def": "To learn what roles and services must be allowed",
    "options": [
      "To restrict their access to only the necessary workloads",
      "Intra-Scope Rules",
      "To learn what roles and services must be allowed",
      ")"
    ],
    "explanation": "Começar de forma restrita demais pode quebrar a aplicação. Com regras amplas, você observa como a aplicação realmente funciona : • quem fala com quem • em que portas • com qual frequência Depois, com esse conhecimento, você cria regras mais precisas e seguras.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 63,
    "term_pt": "Por que começar com definições mais amplas?",
    "explanation_pt": "Começar de forma restrita demais pode quebrar a aplicação. Com regras amplas, você observa como a aplicação realmente funciona: • quem fala com quem • em que portas • com qual frequência Depois, com esse conhecimento, você cria regras mais precisas e seguras."
  },
  {
    "term": "Dev↔Prod not controlled — what to do?",
    "def": "Implement deny rules and create specific allow rules",
    "options": [
      "It lists interfaces as PUBLIC",
      "For covering traffic from workloads that don’t have installed VENs",
      "90% reduction in the attack surface",
      "Implement deny rules and create specific allow rules"
    ],
    "explanation": "Dev e Prod devem ser ambientes isolados. O certo é: 1. Bloquear tudo (deny) como padrão. 2. Liberar somente o necessário (allow) com regras específicas. Esse modelo é “zero trust” e impede acesso acidental ou malicioso entre ambientes.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 64,
    "term_pt": "Dev↔Prod não controlado — o que fazer?",
    "explanation_pt": "Dev e Prod devem ser ambientes isolados. O certo é: 1. Bloquear tudo (deny) como padrão. 2. Liberar somente o necessário (allow) com regras específicas. Esse modelo é “confiança zero” e impede acesso acidental ou malicioso entre ambientes."
  },
  {
    "term": "What does micro -segmentation block?",
    "def": "Both incoming and outgoing traffic",
    "options": [
      "Tier-to-Tier Segmentation",
      "Both incoming and outgoing traffic",
      "Intra-Scope Rules",
      "Environmental Segmentation"
    ],
    "explanation": "A segmentação controla todo o tráfego , não só o de entrada. Isso é importante porque: • Um workload comprometido pode tentar enviar ataques para outros. • Não adianta proteger só entrada se saída está liberada. Microsegmentação é bidirecional.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 65,
    "term_pt": "O que a microssegmentação bloqueia?",
    "explanation_pt": "A segmentação controla todo o tráfego, não apenas o de entrada. Isso é importante porque: • Uma carga de trabalho comprometida pode tentar enviar ataques para outros. • Não adianta proteger só entrada se saída for liberada. Microssegmentação é bidirecional."
  },
  {
    "term": "To permit specific communications, what must you do?",
    "def": "Create specific rules",
    "options": [
      "Both source",
      "Create specific rules",
      "It downloads the VEN package from the PCE VEN Repository",
      "The environment label is incorrect"
    ],
    "explanation": "Illumio segue o princípio de deny all. Nada é liberado automaticamente. Logo, para permitir um fluxo, você precisa escrever uma regra allow dizendo: • quem → fala com quem • em qual porta/protocolo Sem regra, não há comunicação.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 66,
    "term_pt": "Para permitir comunicações específicas, o que você deve fazer?",
    "explanation_pt": "Illumio segue o princípio de deny all. Nada é liberado automaticamente. Logo, para permitir um fluxo, você precisa escrever uma regra que permita dizer: • quem → fala com quem • em qual porta/protocolo Sem regra, não há comunicação."
  },
  {
    "term": "Deny rules blocked necessary traffic — what to do?",
    "def": "Review and adjust allow rules",
    "options": [
      "Review and adjust allow rules",
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Adjust segmentation rules"
    ],
    "explanation": "Não se remove regras de bloqueio, pois elas são parte da segurança. O processo correto é entender o que está sendo bloqueado e criar/ajustar regras allow para liberar apenas aquilo que é necessário.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 67,
    "term_pt": "As regras de negação bloquearam o tráfego necessário – o que fazer?",
    "explanation_pt": "Não se remova regras de bloqueio, pois elas fazem parte da segurança. O processo correto é entender o que está sendo bloqueado e criar/ajustar regras permitir para liberar apenas aquilo que é necessário."
  },
  {
    "term": "You have a broad rule; need more security.",
    "def": "Switch to Specific Workloads/Services",
    "options": [
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Switch to Specific Workloads/Services"
    ],
    "explanation": "Regras amplas (All Workloads / All Services) são perigosas a longo prazo. Quando a aplicação está mapeada, você deve tornar as regras: • mais restritas • mais específicas • mais alinhadas ao tráfego real Isso diminui a superfície de ataque.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 68,
    "term_pt": "Você tem uma regra ampla; precisa de mais segurança.",
    "explanation_pt": "Regras amplas (todas as cargas de trabalho/todos os serviços) são perigosas a longo prazo. Quando uma aplicação é mapeada, você deve tornar as regras: • mais restritas • mais específicas • mais homologadas ao tráfego real Isso diminui a superfície de ataque."
  },
  {
    "term": "Essential app blocked by deny — what do you do first?",
    "def": "Identify needs and create an allow rule",
    "options": [
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Identify needs and create an allow rule",
      "Create specific allow rules"
    ],
    "explanation": "Antes de habilitar tudo de volta, você deve identificar: • qual fluxo é essencial • qual porta precisa ser aberta • qual workload é o destino Somente depois criar uma regra allow mínima para restaurar a aplicação.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 69,
    "term_pt": "Aplicativo essencial bloqueado por negação – o que você faz primeiro?",
    "explanation_pt": "Antes de ativar tudo de volta, você deve identificar: • qual fluxo é essencial • qual porta precisa ser aberta • qual carga de trabalho é o destino Somente depois de criar uma regra permitida mínima para restaurar um aplicativo."
  },
  {
    "term": "What increases when moving to nano -segmentation?",
    "def": "Time and effort to manage policies",
    "options": [
      "Time and effort to manage policies",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "Nano-segmentação é extremamente granular e detalhada. Mais detalhes = mais regras = mais trabalho operacional. É segura, porém exige maior esforço administrativo.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 70,
    "term_pt": "O que aumenta ao passar para a nanossegmentação?",
    "explanation_pt": "A nanossegmentação é extremamente granular e detalhada. Mais detalhes = mais regras = mais trabalho operacional. É seguro, porém exige maior esforço administrativo."
  },
  {
    "term": "External traffic not controlled — which rule to review?",
    "def": "Extra-Scope Rules",
    "options": [
      "Adjust segmentation rules",
      "Define clear labeling and policy rules",
      "Extra-Scope Rules",
      "Create specific allow rules"
    ],
    "explanation": "Extra-Scope Rules lidam com tráfego: • de fora → para dentro • de dentro → para fora • entre escopos diferentes Portanto, sempre que há fonte externa não controlada, elas são as regras relevantes.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 71,
    "term_pt": "Tráfego externo não controlado — qual regra revisar?",
    "explanation_pt": "Regras Extra-Escopo lidam com tráfego: • de fora → para dentro • de dentro → para fora • entre escopos diferentes Portanto, sempre que há fonte externa não controlada, elas são as regras relevantes."
  },
  {
    "term": "App needs to talk with a global service.",
    "def": "Define Extra -Scope Rules",
    "options": [
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Define Extra -Scope Rules",
      "Intra-Scope Rules"
    ],
    "explanation": "Global Services ficam fora do escopo da aplicação. Qualquer comunicação “para fora” do application scope exige regras Extra -Scope.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 72,
    "term_pt": "O aplicativo precisa conversar com um serviço global.",
    "explanation_pt": "Global Services ficam fora do escopo da aplicação. Qualquer comunicação “para fora” do escopo da aplicação exige regras Extra -Scope."
  },
  {
    "term": "Dev needs temporary RDP to Prod.",
    "def": "Create a temporary allow rule",
    "options": [
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Create a temporary allow rule"
    ],
    "explanation": "Como Dev ↔ Prod é isolado, não se abre tudo. Cria-se uma regra temporária (com escopo e duração limitados) e depois remove - se. Ajuda na auditoria e mantém segurança.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 73,
    "term_pt": "Dev precisa de RDP temporário para Prod.",
    "explanation_pt": "Como Dev ↔ Prod é isolado, não se abre tudo. Crie-se uma regra temporária (com escopo e duração limitadas) e depois remova - se. Ajuda na auditoria e mantém segurança."
  },
  {
    "term": "How much does micro -segmentation reduce attack surface?",
    "def": "90%",
    "options": [
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "90%"
    ],
    "explanation": "Bloqueia -se praticamente todo tráfego desnecessário, permitindo apenas o que foi explicitamente autorizado. Isso elimina a maioria dos caminhos de ataque lateral.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 74,
    "term_pt": "Quanto a microssegmentação reduz a superfície de ataque?",
    "explanation_pt": "Bloqueia - é praticamente todo o tráfego necessário, permitindo apenas o que foi explicitamente autorizado. Isso elimina a maioria dos caminhos de ataque lateral."
  },
  {
    "term": "Color highlighting application in scope?",
    "def": "Orange",
    "options": [
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Orange"
    ],
    "explanation": "A interface visual usa o laranja para destacar qual aplicação está selecionada, ajudando a evitar erros ao configurar regras.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 75,
    "term_pt": "Aplicação de realce de cores no escopo?",
    "explanation_pt": "A interface visual usa o laranja para destacar qual aplicação está especificada, ajudando a evitar erros ao configurar regras."
  },
  {
    "term": "Developers need DB access after segmentation.",
    "def": "Create specific rules",
    "options": [
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Create specific rules"
    ],
    "explanation": "Não se remove segmentação. Apenas cria -se uma regra específica para permitir exatamente: • quem é o dev • qual DB • qual porta • qual protocolo Mantém segurança e funcionalidade.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 76,
    "term_pt": "Os desenvolvedores precisam de acesso ao banco de dados após a segmentação.",
    "explanation_pt": "Não se remove a segmentação. Apenas crie uma regra específica para permitir exatamente: • quem é o desenvolvedor • qual banco de dados • qual porta • qual protocolo Mantém segurança e funcionalidade."
  },
  {
    "term": "Attack surface still large — what next?",
    "def": "Implement nano -segmentation",
    "options": [
      "json-schema.org",
      "R-",
      "suspend → unsuspend",
      "Implement nano -segmentation"
    ],
    "explanation": "Se micro -segmentação ainda não é suficiente, a nano -segmentação permite: • controle mais granular • separação ainda maior entre processos • restrições específicas entre serviços internos É o nível máximo de detalhamento.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 77,
    "term_pt": "A superfície de ataque ainda é grande – o que vem a seguir?",
    "explanation_pt": "Se a microssegmentação ainda não é suficiente, a nanossegmentação permite: • controle mais granular • separação ainda maior entre processos • restrições específicas entre serviços internos É o nível máximo de detalhamento."
  },
  {
    "term": "Developers need temporary RDP access under deny rules.",
    "def": "Create a temporary allow rule",
    "options": [
      "Create specific allow rules",
      "Create a temporary allow rule",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "Deny rules devem permanecer. Você cria uma regra temporária e limitada apenas para o RDP enquanto durar o troubleshooting. Depois remove.",
    "module": "130 Policy Management I (Self Paced)",
    "theme": "Associate",
    "qid": 78,
    "term_pt": "Os desenvolvedores precisam de acesso RDP temporário sob regras de negação.",
    "explanation_pt": "As regras de negação devem permanecer. Você cria uma regra temporária e limitada apenas para o RDP enquanto durar a solução de problemas. Depois remova."
  },
  {
    "term": "What Dashboards can you find in the PCE Web UI?",
    "def": "Server",
    "options": [
      "Endpoint Dashboard",
      "Ransomware Protection for Server Dashboard",
      "Server",
      "Server and Endpoint Dashboard",
      "Only Endpoint Dashboard",
      "Only Server Dashboard"
    ],
    "explanation": "Esses dashboards fornecem visibilidade sobre servidores, endpoints e proteção contra ransomware. As opções com 'only' são incorretas pois limitam funcionalidades.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 79,
    "term_pt": "Quais painéis você pode encontrar na UI da Web do PCE?",
    "explanation_pt": "Esses painéis fornecem visibilidade sobre servidores, endpoints e proteção contra ransomware. As opções com 'only' são incorretas pois limitam funcionalidades."
  },
  {
    "term": "How do you suspend the VEN?",
    "def": "Using the illumio-ven-ctl command on the workload",
    "options": [
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Using the illumio-ven-ctl command on the workload",
      "Adjust segmentation rules"
    ],
    "explanation": "O comando illumio-ven-ctl é usado localmente no workload para suspender o VEN. API ou PCE não fazem isso diretamente.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 80,
    "term_pt": "Como você suspende o VEN?",
    "explanation_pt": "O comando illumio-ven-ctl é usado localmente no workload para suspender o VEN. API ou PCE não fazem isso diretamente."
  },
  {
    "term": "How can activation codes for VEN pairing be obtained?",
    "def": "Through the PCE Web Console or REST API",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Through the PCE Web Console or REST API",
      "Define clear labeling and policy rules"
    ],
    "explanation": "Os códigos são gerados pelo PCE via console ou API, garantindo segurança e controle centralizado.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 81,
    "term_pt": "Como podem ser obtidos os códigos de ativação para o emparelhamento VEN?",
    "explanation_pt": "Os códigos são gerados pelo PCE via console ou API, garantindo segurança e controle centralizado."
  },
  {
    "term": "Which of the following is a type of workload in Illumio's platform?",
    "def": "Managed Workload",
    "options": [
      "Switch to Specific Workloads/Services",
      "None of the above",
      "Managed Workload",
      "Utilize unmanaged workloads as policy enforcement placeholders",
      "Unmanaged Workload"
    ],
    "explanation": "Workloads podem ser gerenciados (com VEN) ou não gerenciados (sem VEN).",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 82,
    "term_pt": "Qual das opções a seguir é um tipo de carga de trabalho na plataforma da Illumio?",
    "explanation_pt": "As cargas de trabalho podem ser gerenciadas (com VEN) ou não gerenciadas (sem VEN)."
  },
  {
    "term": "What does Data Ingestion involve?",
    "def": "Incorporating vulnerability scan data",
    "options": [
      "Global Viewer",
      "monitor performance",
      "Incorporating vulnerability scan data",
      "Restrictive scope limits how broadly rules can be written"
    ],
    "explanation": "Data Ingestion significa importar dados externos, como vulnerabilidades, para enriquecer políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 83,
    "term_pt": "O que envolve a ingestão de dados?",
    "explanation_pt": "Ingestão de dados significa importar dados externos, como vulnerabilidades, para enriquecer políticas."
  },
  {
    "term": "Developers need temporary RDP access. What should you do?",
    "def": "Create a temporary allow rule for RDP access",
    "options": [
      "Switch to Specific Workloads/Services",
      "A workload with the VEN software installed",
      "Single Sign-On",
      "Create a temporary allow rule for RDP access"
    ],
    "explanation": "Criar regra temporária específica é seguro e evita abrir toda a rede.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 84,
    "term_pt": "Os desenvolvedores precisam de acesso RDP temporário. O que você deve fazer?",
    "explanation_pt": "Criar uma regra temporária específica é seguro e evita abrir toda a rede."
  },
  {
    "term": "What is the function of a label in the Illumio platform?",
    "def": "It is used to identify workloads",
    "options": [
      "It is used to identify workloads",
      "Application",
      "in the creation of policies",
      "Environment",
      "Role"
    ],
    "explanation": "Labels classificam workloads para aplicar políticas dinâmicas, sem depender de IPs.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 85,
    "term_pt": "Qual é a função de uma etiqueta na plataforma Illumio?",
    "explanation_pt": "Labels classificam cargas de trabalho para aplicar políticas dinâmicas, sem depender de IPs."
  },
  {
    "term": "Which is an example of an All Operating systems service which is Port and Protocol based?",
    "def": "514 UDP",
    "options": [
      "514 UDP",
      "policy enforcement rules",
      "R-",
      "A-AssetManagement"
    ],
    "explanation": "É um serviço definido apenas por porta e protocolo, aplicável a qualquer SO.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 86,
    "term_pt": "Qual é um exemplo de serviço para todos os sistemas operacionais baseado em porta e protocolo?",
    "explanation_pt": "É um serviço definido apenas por porta e protocolo, aplicável a qualquer SO."
  },
  {
    "term": "Which firewall platform does the VEN use on newer Solaris systems?",
    "def": "Ipfilter",
    "options": [
      "Adjust segmentation rules",
      "Define clear labeling and policy rules",
      "Ipfilter",
      "Create specific allow rules"
    ],
    "explanation": "Solaris usa IPFilter, enquanto Linux usa iptables/nftables.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 87,
    "term_pt": "Qual plataforma de firewall o VEN usa nos sistemas Solaris mais recentes?",
    "explanation_pt": "Solaris usa IPFilter, enquanto Linux usa iptables/nftables."
  },
  {
    "term": "Benefit of controlling communications between tiers and workloads?",
    "def": "Provides approximately 40%-50% reduction in attack surface",
    "options": [
      "within tiers",
      "Allows you to control communications between tiers",
      "json' -d '{\"data\":\"example\"}'",
      "updates",
      "Provides approximately 40%-50% reduction in attack surface",
      "environments"
    ],
    "explanation": "Reduz superfície de ataque e permite controle granular entre camadas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 88,
    "term_pt": "Benefício de controlar as comunicações entre camadas e cargas de trabalho?",
    "explanation_pt": "Reduz a superfície de ataque e permite o controle granular entre camadas."
  },
  {
    "term": "What is the primary function of an unmanaged workload?",
    "def": "To act as a placeholder object",
    "options": [
      "Review and adjust allow rules",
      "It is used to identify workloads",
      "Configure custom roles with appropriate scopes for each group",
      "To act as a placeholder object"
    ],
    "explanation": "Workloads não gerenciados servem como representação no PCE, sem aplicar políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 89,
    "term_pt": "Qual é a função principal de uma carga de trabalho não gerenciada?",
    "explanation_pt": "Cargas de trabalho não gerenciadas servem como representação no PCE, sem aplicar políticas."
  },
  {
    "term": "What is environmental segmentation similar to?",
    "def": "Putting a boundary around all the workloads in an environment",
    "options": [
      "Putting a boundary around all the workloads in an environment",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "Segmentação ambiental cria barreiras entre ambientes (produção, teste).",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 90,
    "term_pt": "A que se assemelha a segmentação ambiental?",
    "explanation_pt": "Segmentação ambiental cria barreiras entre ambientes (produção, teste)."
  },
  {
    "term": "Which method reduces attack surface by 90% without knowing internal communications?",
    "def": "Environmental Segmentation",
    "options": [
      "The VEN is offline and excluded from checks.",
      "Environmental Segmentation",
      "Ruleset Viewer",
      "Environment"
    ],
    "explanation": "Isola ambientes sem precisar mapear fluxos internos.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 91,
    "term_pt": "Qual método reduz a superfície de ataque em 90% sem conhecer as comunicações internas?",
    "explanation_pt": "Isola ambientes sem necessidade de mapear fluxos internos."
  },
  {
    "term": "Benefit of applying deny rules with different labels and groups?",
    "def": "Increases system security while developing allow list policies",
    "options": [
      "Role",
      "Application",
      "Environment",
      "Allows detailed control of traffic blocking",
      "Increases system security while developing allow list policies"
    ],
    "explanation": "Deny rules aumentam segurança e permitem controle granular.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 92,
    "term_pt": "Benefício de aplicar regras de negação com rótulos e grupos diferentes?",
    "explanation_pt": "As regras de negação aumentam a segurança e permitem o controle granular."
  },
  {
    "term": "How is a managed workload defined?",
    "def": "A workload with the VEN software installed",
    "options": [
      "A workload with the VEN software installed",
      "R-",
      "monitor performance",
      "Identify needs and create an allow rule"
    ],
    "explanation": "Managed workloads possuem VEN instalado para aplicar políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 93,
    "term_pt": "Como é definida uma carga de trabalho gerenciada?",
    "explanation_pt": "Cargas de trabalho gerenciadas possuem VEN instalado para aplicar políticas."
  },
  {
    "term": "After implementing naming conventions, some personnel are not following them. What should you do?",
    "def": "Train relevant personnel on how to use the conventions consistently",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Train relevant personnel on how to use the conventions consistently"
    ],
    "explanation": "Treinamento garante adesão correta às convenções.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 94,
    "term_pt": "Depois de implementar as convenções de nomenclatura, alguns funcionários não as seguem. O que você deve fazer?",
    "explanation_pt": "Treinamento garante adesão correta às convenções."
  },
  {
    "term": "What ensures correct VEN version for upgrades?",
    "def": "PCE VEN repository has the correct version",
    "options": [
      "latest compatibility matrix",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules",
      "PCE VEN repository has the correct version",
      "Create specific allow rules"
    ],
    "explanation": "O repositório do PCE garante versão correta e compatibilidade.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 95,
    "term_pt": "O que garante a versão correta do VEN para atualizações?",
    "explanation_pt": "O repositório do PCE garante versão correta e compatibilidade."
  },
  {
    "term": "Role of Illumio ZTS Platform for containerized environments?",
    "def": "Secures containerized applications",
    "options": [
      "environments",
      "Global Policy Object Provisioner",
      "Using a script and activation key",
      "Secures containerized applications",
      "Ipsec"
    ],
    "explanation": "Protege aplicações e ambientes baseados em containers.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 96,
    "term_pt": "Papel da plataforma Illumio ZTS para ambientes conteinerizados?",
    "explanation_pt": "Protege aplicações e ambientes baseados em containers."
  },
  {
    "term": "What does segmenting application groups achieve?",
    "def": "Increased granularity by segmenting each application within each environment",
    "options": [
      "Intra-Scope Rules",
      "Increased granularity by segmenting each application within each environment",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "Permite controle detalhado entre aplicações dentro do mesmo ambiente.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 97,
    "term_pt": "O que a segmentação de grupos de aplicativos alcança?",
    "explanation_pt": "Permite controle detalhado entre aplicações dentro do mesmo ambiente."
  },
  {
    "term": "Strategy for managing unmanaged workloads?",
    "def": "Define clear labeling",
    "options": [
      "To block traffic without needing all details",
      "policy enforcement rules",
      "JSON Schema (http:",
      "Switch to using \"Specific Workloads\" and \"Specific Services\"",
      "Define clear labeling"
    ],
    "explanation": "Labels bem definidas garantem visibilidade e controle.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 98,
    "term_pt": "Estratégia para gerenciar cargas de trabalho não gerenciadas?",
    "explanation_pt": "Etiquetas bem definidas garantem visibilidade e controle."
  },
  {
    "term": "A workload labeled as 'web server' is not accessible in 'production'. Potential issue?",
    "def": "The environment label is incorrect",
    "options": [
      "Application",
      "The environment label is incorrect",
      "Environment",
      "Role"
    ],
    "explanation": "Labels incorretas impedem aplicação de políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 99,
    "term_pt": "Uma carga de trabalho rotulada como ‘servidor web’ não está acessível em ‘produção’. Problema potencial?",
    "explanation_pt": "Rótulos incorretos impedem a aplicação de políticas."
  },
  {
    "term": "VEN performance issue after enabling SecureConnect. What to do?",
    "def": "Disable SecureConnect",
    "options": [
      "Disable SecureConnect",
      "Define clear labeling and policy rules",
      "monitor performance",
      "Adjust segmentation rules",
      "Create specific allow rules"
    ],
    "explanation": "Desabilitar temporariamente ajuda a confirmar a causa.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 100,
    "term_pt": "Problema de desempenho do VEN após ativar o SecureConnect. O que fazer?",
    "explanation_pt": "Desabilitar temporariamente ajuda a confirmar a causa."
  },
  {
    "term": "How does scope apply to extra-scope rules?",
    "def": "Global Source side only",
    "options": [
      "Global Source side only",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "Escopo afeta apenas o lado de origem global.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 101,
    "term_pt": "Como o escopo se aplica a regras fora do escopo?",
    "explanation_pt": "Escopo afeta apenas o lado de origem global."
  },
  {
    "term": "Which segmentation strategy when source/destination labels are known but not exact flows?",
    "def": "Tier-to-Tier Segmentation",
    "options": [
      "Tier-to-Tier Segmentation",
      "Extra-Scope Rules",
      "Environmental Segmentation",
      "Intra-Scope Rules"
    ],
    "explanation": "Permite controle entre funções sem mapear fluxos detalhados.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 102,
    "term_pt": "Qual estratégia de segmentação quando os rótulos de origem/destino são conhecidos, mas não são fluxos exatos?",
    "explanation_pt": "Permite controlar entre funções sem mapear fluxos detalhados."
  },
  {
    "term": "What does 'Active (Syncing)' state indicate?",
    "def": "The VEN is actively applying a new policy",
    "options": [
      "The VEN is actively applying a new policy",
      "Problem with the VEN or security policy",
      "Implement nano -segmentation",
      "The environment label is missing"
    ],
    "explanation": "Indica sincronização e aplicação de nova política.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 103,
    "term_pt": "O que indica o estado 'Ativo (Sincronização)'?",
    "explanation_pt": "Indica sincronização e aplicação de nova política."
  },
  {
    "term": "Purpose of creating policy objects like services, IP lists, and label groups?",
    "def": "To make it easier to create",
    "options": [
      "Application",
      "Environment",
      "Role",
      "update security policies",
      "To make it easier to create"
    ],
    "explanation": "Objetos simplificam criação e atualização de políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 104,
    "term_pt": "Objetivo de criar objetos de política como serviços, listas de IP e grupos de rótulos?",
    "explanation_pt": "Objetos simplificados de criação e atualização de políticas."
  },
  {
    "term": "What is Environmental Segmentation also known as?",
    "def": "Environment Ringfencing",
    "options": [
      "Tier-to-Tier Segmentation",
      "Environment Ringfencing",
      "Environmental Segmentation",
      "Intra-Scope Rules"
    ],
    "explanation": "Cria barreiras lógicas entre ambientes.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 105,
    "term_pt": "Como também é conhecida a Segmentação Ambiental?",
    "explanation_pt": "Cria barreiras lógicas entre ambientes."
  },
  {
    "term": "What analogy explains labels in Illumio?",
    "def": "Postal system",
    "options": [
      "Postal system",
      "Application",
      "Role",
      "Environment"
    ],
    "explanation": "Labels funcionam como endereços para aplicar políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 106,
    "term_pt": "Que analogia explica os rótulos no Illumio?",
    "explanation_pt": "As etiquetas funcionam como endereços para aplicar políticas."
  },
  {
    "term": "What does the management interface of Illumio include?",
    "def": "A web interface",
    "options": [
      "R-",
      "Network connectivity issues between VEN and PCE",
      "A web interface",
      "The environment label is incorrect",
      "an API"
    ],
    "explanation": "Permite gerenciamento manual e automação.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 107,
    "term_pt": "O que inclui a interface de gerenciamento do Illumio?",
    "explanation_pt": "Permite gerenciamento manual e automação."
  },
  {
    "term": "Why start with broader definitions when defining rules?",
    "def": "To learn the specific roles",
    "options": [
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "To learn the specific roles",
      "services that need to be allowed",
      "Create specific allow rules"
    ],
    "explanation": "Ajuda a entender padrões antes de aplicar regras restritivas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 108,
    "term_pt": "Por que começar com definições mais amplas ao definir regras?",
    "explanation_pt": "Ajuda a entender os padrões antes de aplicar regras restritivas."
  },
  {
    "term": "What does Comprehensive Environment Coverage include?",
    "def": "Data Centers",
    "options": [
      "If the changes are in draft mode or pending provisioning",
      "Orange headings",
      "Hybrid",
      "Cloud setups",
      "Data Centers",
      "Endpoints",
      "The label does not match any predefined categories"
    ],
    "explanation": "Cobertura completa para todos os tipos de ambientes.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 109,
    "term_pt": "O que inclui a Cobertura Ambiental Abrangente?",
    "explanation_pt": "Cobertura completa para todos os tipos de ambientes."
  },
  {
    "term": "VEN in Full enforcement mode blocking legitimate traffic. What to do?",
    "def": "Adjust segmentation rules",
    "options": [
      "in the creation of policies",
      "Adjust segmentation rules",
      "Idle",
      "Change VEN Mode to Idle",
      "Full"
    ],
    "explanation": "Ajustar regras e usar Idle temporariamente são soluções seguras.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 110,
    "term_pt": "VEN no modo de aplicação total bloqueando o tráfego legítimo. O que fazer?",
    "explanation_pt": "Ajustar regras e usar Idle temporariamente são soluções seguras."
  },
  {
    "term": "What happens when pairing script is run as root?",
    "def": "It downloads the VEN package from the PCE VEN Repository",
    "options": [
      "Rebuild the policy for the data center to accept inbound requests",
      "Verify network connectivity between the managed workload",
      "environments",
      "It downloads the VEN package from the PCE VEN Repository"
    ],
    "explanation": "O script baixa e instala o VEN a partir do repositório do PCE.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 111,
    "term_pt": "O que acontece quando o script de emparelhamento é executado como root?",
    "explanation_pt": "O script baixa e instala o VEN a partir do repositório do PCE."
  },
  {
    "term": "Usage of IP lists in Illumio?",
    "def": "For covering traffic from workloads that don’t have installed VENs",
    "options": [
      "Use API keys",
      "For covering traffic from workloads that don’t have installed VENs",
      "Managed workloads always have inbound and outbound enforcement points.",
      "Putting a boundary around all the workloads in an environment"
    ],
    "explanation": "IP lists permitem incluir workloads sem VEN nas políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 112,
    "term_pt": "Uso de listas de IP no Illumio?",
    "explanation_pt": "As listas de IP permitem incluir cargas de trabalho sem VEN nas políticas."
  },
  {
    "term": "If a workload is labeled 'web server' and environment 'production', what can be achieved?",
    "def": "A policy can be created that applies only to web servers in production",
    "options": [
      "A policy can be created that applies only to web servers in production",
      "Role",
      "Application",
      "Environment"
    ],
    "explanation": "Labels permitem políticas específicas sem depender de IPs.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 113,
    "term_pt": "Se uma carga de trabalho for rotulada como 'servidor web' e um ambiente como 'produção', o que pode ser alcançado?",
    "explanation_pt": "Etiquetas permitem políticas específicas sem depender de IPs."
  },
  {
    "term": "Corrective action if VEN misses 3 consecutive heartbeats?",
    "def": "Monitor for recovery after successful heartbeats to the PCE",
    "options": [
      "Monitor for recovery after successful heartbeats to the PCE",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Create specific allow rules"
    ],
    "explanation": "Monitorar antes de agir evita medidas drásticas desnecessárias.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 114,
    "term_pt": "Ação corretiva se o VEN perder 3 batimentos cardíacos consecutivos?",
    "explanation_pt": "Monitorar antes de agir evita medidas drásticas desnecessárias."
  },
  {
    "term": "Which Visibility mode provides the least detail?",
    "def": "Off (No Detail)",
    "options": [
      "Blocked",
      "Visibility",
      "Blocked + Allowed",
      "Off (No Detail)"
    ],
    "explanation": "Modo Off não coleta nenhuma informação de tráfego.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 115,
    "term_pt": "Qual modo de visibilidade fornece menos detalhes?",
    "explanation_pt": "Modo Off não coleta nenhuma informação de tráfego."
  },
  {
    "term": "Critical managed workload cannot enforce policies due to communication issue. What to do?",
    "def": "Verify network connectivity between the managed workload",
    "options": [
      "Verify network connectivity between the managed workload",
      "ensuring secure access",
      "To ensure each user has access to the appropriate resources",
      "an API",
      "PCE"
    ],
    "explanation": "Problemas de sincronização geralmente são causados por falhas de rede.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 116,
    "term_pt": "A carga de trabalho gerenciada crítica não pode impor políticas devido a problemas de comunicação. O que fazer?",
    "explanation_pt": "Problemas de sincronização geralmente são causados ​​por falhas de rede."
  },
  {
    "term": "New label category created, workloads not managed correctly. Possible reason?",
    "def": "The base 4 labels were not assigned to the workloads",
    "options": [
      "Application",
      "Environment",
      "The base 4 labels were not assigned to the workloads",
      "Role"
    ],
    "explanation": "Labels principais são obrigatórias para aplicação de políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 117,
    "term_pt": "Nova categoria de rótulo criada, cargas de trabalho não gerenciadas corretamente. Possível motivo?",
    "explanation_pt": "As etiquetas principais são obrigatórias para aplicação de políticas."
  },
  {
    "term": "In what scenario does the VEN use the Ipsec tool?",
    "def": "To secure communications with the PCE",
    "options": [
      "iptables",
      "To secure communications with the PCE",
      "Ipsec",
      "Ipfilter"
    ],
    "explanation": "IPsec protege comunicações entre VEN e PCE com criptografia.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 118,
    "term_pt": "Em que cenário o VEN utiliza a ferramenta Ipsec?",
    "explanation_pt": "IPsec protege comunicações entre VEN e PCE com criptografia."
  },
  {
    "term": "Organization needs detailed insights without blocking traffic. Which modes?",
    "def": "Visibility",
    "options": [
      "Blocked + Allowed",
      "Idle",
      "Implement the principle of least privilege",
      "Visibility",
      "Full"
    ],
    "explanation": "Fornece visibilidade completa sem aplicar bloqueios.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 119,
    "term_pt": "A organização precisa de insights detalhados sem bloquear o tráfego. Quais modos?",
    "explanation_pt": "Fornecer visibilidade completa sem aplicar bloqueios."
  },
  {
    "term": "In application micro-segmentation, what must you do to permit specific communications?",
    "def": "Create specific allow rules for inbound",
    "options": [
      "outbound communications",
      "Intra-Scope Rules",
      "Create specific allow rules for inbound",
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "Regras específicas garantem segurança granular.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 120,
    "term_pt": "Na microssegmentação de aplicativos, o que você deve fazer para permitir comunicações específicas?",
    "explanation_pt": "Regras específicas garantem segurança granular."
  },
  {
    "term": "Main purpose of using deny rules?",
    "def": "To get security in place while developing allow rules",
    "options": [
      "Create specific allow rules",
      "Adjust segmentation rules",
      "To get security in place while developing allow rules",
      "Define clear labeling and policy rules",
      "To block traffic without needing all details"
    ],
    "explanation": "Deny rules reforçam segurança e reduzem riscos.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 121,
    "term_pt": "Objetivo principal do uso de regras de negação?",
    "explanation_pt": "As regras de negação reforçam a segurança e os riscos."
  },
  {
    "term": "Commands to suspend and resume VEN services?",
    "def": "suspend → unsuspend",
    "options": [
      "suspend → unsuspend",
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "Comandos específicos para pausar e retomar políticas.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 122,
    "term_pt": "Comandos para suspender e retomar os serviços VEN?",
    "explanation_pt": "Comandos específicos para pausar e retomar políticas."
  },
  {
    "term": "When switch to Specific Workloads and Services?",
    "def": "Once the exact services",
    "options": [
      "API key",
      "Time and effort to manage policies",
      "workload roles are known",
      "Once the exact services",
      "Switch to using \"Specific Workloads\" and \"Specific Services\""
    ],
    "explanation": "Regras específicas só devem ser aplicadas com visibilidade completa.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 123,
    "term_pt": "Quando mudar para cargas de trabalho e serviços específicos?",
    "explanation_pt": "As regras específicas devem ser aplicadas com visibilidade completa."
  },
  {
    "term": "What does 'Error' state indicate for VEN?",
    "def": "Problem with the VEN or security policy",
    "options": [
      "Problem with the VEN or security policy",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "Indica falha que impede funcionamento normal.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 124,
    "term_pt": "O que o estado 'Erro' indica para VEN?",
    "explanation_pt": "Indica falha que impede o funcionamento normal."
  },
  {
    "term": "Error applying policy to workload labeled 'finance'. Cause?",
    "def": "The label does not match any predefined categories",
    "options": [
      "Environment",
      "The label does not match any predefined categories",
      "Application",
      "Role"
    ],
    "explanation": "Labels devem pertencer às categorias padrão.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 125,
    "term_pt": "Erro ao aplicar a política à carga de trabalho denominada 'finanças'. Causa?",
    "explanation_pt": "As etiquetas devem pertencer às categorias padrão."
  },
  {
    "term": "Which enforcement mode enforces segmentation rules for all inbound and outbound services?",
    "def": "Full",
    "options": [
      "Full",
      "Idle",
      "The token was not used within 10 minutes of inactivity",
      "E-Development"
    ],
    "explanation": "Full aplica todas as regras de segmentação.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 126,
    "term_pt": "Qual modo de imposição impõe regras de segmentação para todos os serviços de entrada e saída?",
    "explanation_pt": "Aplicativo completo para todas as regras de segmentação."
  },
  {
    "term": "In Intra-Scope rules, what must match the labels defined in the scope?",
    "def": "Both source",
    "options": [
      "Intra-Scope Rules",
      "destination labels",
      "Environmental Segmentation",
      "Both source",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "Labels de origem e destino devem corresponder ao escopo.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 127,
    "term_pt": "Nas regras intra-escopo, o que deve corresponder aos rótulos definidos no escopo?",
    "explanation_pt": "Rótulos de origem e destino correspondentes ao escopo."
  },
  {
    "term": "Which tool does the VEN use to protect against security threats using cryptography?",
    "def": "Ipsec",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Ipsec"
    ],
    "explanation": "IPsec garante criptografia e integridade nas comunicações.",
    "module": "Exame (não categorizado por módulo)",
    "theme": "Associate",
    "qid": 128,
    "term_pt": "Qual ferramenta o VEN usa para se proteger contra ameaças à segurança por meio de criptografia?",
    "explanation_pt": "IPsec garante criptografia e integridade nas comunicações."
  },
  {
    "term": "What happens if a breaking change is needed for a Public Stable API?",
    "def": "A new version of the API will be introduced",
    "options": [
      "Session token",
      "Basic Auth over HTTPS",
      "A new version of the API will be introduced",
      "API key"
    ],
    "explanation": "Alterações incompatíveis exigem nova versão para manter compatibilidade e evitar falhas.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 129,
    "term_pt": "O que acontece se uma alteração significativa for necessária para uma API pública estável?",
    "explanation_pt": "Alterações incompatíveis desativar nova versão para manter compatibilidade e evitar falhas."
  },
  {
    "term": "A user with read-only permissions tries to delete a record using the API but fails. What could be the reason?",
    "def": "They have insufficient permissions",
    "options": [
      "API key",
      "They have insufficient permissions",
      "Session token",
      "Basic Auth over HTTPS"
    ],
    "explanation": "Perfis read-only não podem executar operações de escrita ou exclusão.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 130,
    "term_pt": "Um usuário com permissões somente leitura tenta excluir um registro usando a API, mas falha. Qual poderia ser o motivo?",
    "explanation_pt": "Perfis somente leitura não pode executar operações escritas ou de exclusão."
  },
  {
    "term": "What is the URL for the Illumio Login Service for Illumio Core Cloud users?",
    "def": "https:",
    "options": [
      "which can then be used to apply policies",
      "login.illum.io:443",
      "illumio-ven-ctl.ps1 unpair",
      "https:",
      "curl -X POST -u username:password -H 'Content-Type: application"
    ],
    "explanation": "Esse é o endpoint oficial para autenticação segura via HTTPS.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 131,
    "term_pt": "Qual é o URL do serviço de login Illumio para usuários do Illumio Core Cloud?",
    "explanation_pt": "Esse é o endpoint oficial para autenticação segura via HTTPS."
  },
  {
    "term": "If a user needs to update their own information via the API but cannot delete data, what role do they have?",
    "def": "None of the above",
    "options": [
      "API key",
      "Session token",
      "Basic Auth over HTTPS",
      "None of the above"
    ],
    "explanation": "Nenhuma das opções corresponde ao cenário. Read-only não é correto porque não permite atualização; Administrator e Organization Owner teriam permissões amplas, incluindo exclusão. Esse comportamento indica um perfil customizado (self-service), não listado.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 132,
    "term_pt": "Se um usuário precisar atualizar suas próprias informações por meio da API, mas não puder excluir dados, qual função ele terá?",
    "explanation_pt": "Nenhuma das opções corresponde ao cenário. Somente leitura não é correto porque não permite atualização; O Administrador e o Proprietário da Organização concedem licenças amplas, incluindo exclusão. Esse comportamento indica um perfil customizado (self-service), não listado."
  },
  {
    "term": "How long will the old version be supported after a breaking change?",
    "def": "At least 6 months",
    "options": [
      "Unmanaged Workload",
      "Unauthorized policy changes",
      "Investigate logs and diagnose the cause of suspension.",
      "At least 6 months"
    ],
    "explanation": "Illumio garante suporte mínimo de 6 meses para migração segura.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 133,
    "term_pt": "Por quanto tempo a versão antiga terá suporte após uma alteração significativa?",
    "explanation_pt": "Illumio garante suporte mínimo de 6 meses para migração segura."
  },
  {
    "term": "A developer needs to validate JSON data against a schema for an Illumio API. What standard should they refer to?",
    "def": "JSON Schema (http:",
    "options": [
      "Basic Auth over HTTPS",
      "API key",
      ")",
      "json-schema.org",
      "JSON Schema (http:",
      "Session token"
    ],
    "explanation": "JSON Schema é o padrão para validação de dados JSON.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 134,
    "term_pt": "Um desenvolvedor precisa validar dados JSON em um esquema para uma API Illumio. A que padrão eles devem se referir?",
    "explanation_pt": "JSON Schema é o padrão para validação de dados JSON."
  },
  {
    "term": "Which classification of the Illumio API is used by the PCE web console and not exposed to end-users?",
    "def": "Private",
    "options": [
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Private",
      "Adjust segmentation rules"
    ],
    "explanation": "APIs privadas são usadas internamente pelo console e não são documentadas para clientes.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 135,
    "term_pt": "Qual classificação da API Illumio é usada pelo console web PCE e não exposta aos usuários finais?",
    "explanation_pt": "APIs privadas são usadas internamente pelo console e não são documentadas para clientes."
  },
  {
    "term": "An administrator is trying to access the API using HTTP instead of HTTPS and is facing security issues. What is the best solution?",
    "def": "Switch to using HTTPS",
    "options": [
      "API key",
      "Switch to using HTTPS",
      "Basic Auth over HTTPS",
      "Session token"
    ],
    "explanation": "HTTPS garante criptografia e segurança contra ataques.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 136,
    "term_pt": "Um administrador está tentando acessar a API usando HTTP em vez de HTTPS e está enfrentando problemas de segurança. Qual é a melhor solução?",
    "explanation_pt": "HTTPS garante criptografia e segurança contra ataques."
  },
  {
    "term": "Which curl command is correct for authenticating and sending data via POST?",
    "def": "curl -X POST -u username:password -H 'Content-Type: application",
    "options": [
      "Session token",
      "json' -d '{\"data\":\"example\"}'",
      "Basic Auth over HTTPS",
      "curl -X POST -u username:password -H 'Content-Type: application",
      "API key"
    ],
    "explanation": "Inclui método POST, autenticação básica, cabeçalho Content-Type para JSON e corpo (-d).",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 137,
    "term_pt": "Qual comando curl é correto para autenticar e enviar dados via POST?",
    "explanation_pt": "Inclui método POST, autenticação básica, cabeçalho Content-Type para JSON e corpo (-d)."
  },
  {
    "term": "How are Public Experimental APIs identified in the guide?",
    "def": "Orange headings",
    "options": [
      "Session token",
      "Orange headings",
      "API key",
      "Basic Auth over HTTPS"
    ],
    "explanation": "Cabeçalhos laranja indicam APIs experimentais que podem mudar a cada release.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 138,
    "term_pt": "Como as APIs experimentais públicas são identificadas no guia?",
    "explanation_pt": "Cabeçalhos laranja indicam APIs experimentais que podem mudar a cada lançamento."
  },
  {
    "term": "A script needs to run automatically every night. Which type of authentication is most appropriate?",
    "def": "API key",
    "options": [
      "Basic Auth over HTTPS",
      "Session token",
      "SSO",
      "API key"
    ],
    "explanation": "API keys são ideais para automação, pois não expiram por inatividade.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 139,
    "term_pt": "Um script precisa ser executado automaticamente todas as noites. Qual tipo de autenticação é mais apropriada?",
    "explanation_pt": "As chaves de API são ideais para automação, pois não expiram por inatividade."
  },
  {
    "term": "What is the naming convention for Illumio REST API schema files?",
    "def": "They use hyphens instead of slashes",
    "options": [
      "Define clear labeling and policy rules",
      "They use hyphens instead of slashes",
      "Adjust segmentation rules",
      "Create specific allow rules"
    ],
    "explanation": "Hífens substituem barras para evitar problemas em sistemas de arquivos.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 140,
    "term_pt": "Qual é a convenção de nomenclatura para arquivos de esquema da API REST do Illumio?",
    "explanation_pt": "Hifens substituem barras para evitar problemas em sistemas de arquivos."
  },
  {
    "term": "During troubleshooting, a developer finds that their session token expired too quickly. What might be the reason?",
    "def": "The token was not used within 10 minutes of inactivity",
    "options": [
      "Basic Auth over HTTPS",
      "The token was not used within 10 minutes of inactivity",
      "Session token",
      "API key"
    ],
    "explanation": "Tokens de sessão expiram após períodos curtos de inatividade por segurança.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 141,
    "term_pt": "Durante a solução de problemas, um desenvolvedor descobre que o token de sessão expirou muito rapidamente. Qual pode ser o motivo?",
    "explanation_pt": "Os tokens de sessão expiram após períodos curtos de inatividade por segurança."
  },
  {
    "term": "A developer notices that an API they were using has an orange heading and now behaves differently. What classification is this API likely under?",
    "def": "Public Experimental",
    "options": [
      "the API can change with each release",
      "API key",
      "Public Experimental",
      "Session token",
      "Basic Auth over HTTPS"
    ],
    "explanation": "APIs experimentais podem mudar a cada versão e não são estáveis.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 142,
    "term_pt": "Um desenvolvedor percebe que uma API que estava usando tem um título laranja e agora se comporta de maneira diferente. Em qual classificação esta API provavelmente está?",
    "explanation_pt": "APIs experimentais podem mudar a cada versão e não são resultados."
  },
  {
    "term": "What should you check if a session token does not work for API calls?",
    "def": "If the token has expired after 10 minutes of inactivity",
    "options": [
      "Session token",
      "If the token has expired after 10 minutes of inactivity",
      "API key",
      "Basic Auth over HTTPS"
    ],
    "explanation": "Tokens expiram rapidamente se não forem usados.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 143,
    "term_pt": "O que você deve verificar se um token de sessão não funcionar para chamadas de API?",
    "explanation_pt": "Os tokens expiram rapidamente se não forem usados."
  },
  {
    "term": "After using Workloader to add labels from GCP, the labels are not appearing in the PCE. What might be the cause?",
    "def": "The --update-pce flag was not used",
    "options": [
      "so changes were not applied",
      "Application",
      "Role",
      "The --update-pce flag was not used",
      "Environment"
    ],
    "explanation": "Sem essa flag, as alterações não são sincronizadas com o PCE.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 144,
    "term_pt": "Depois de usar o Workloader para adicionar rótulos do GCP, os rótulos não aparecem no PCE. Qual pode ser a causa?",
    "explanation_pt": "Sem essa bandeira, as alterações não são sincronizadas com o PCE."
  },
  {
    "term": "What method would you use to change the name of an existing label in the PCE?",
    "def": "Put",
    "options": [
      "Put",
      "Environment",
      "Application",
      "Role"
    ],
    "explanation": "PUT é o método HTTP para atualizar recursos existentes.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 145,
    "term_pt": "Que método você usaria para alterar o nome de uma etiqueta existente no PCE?",
    "explanation_pt": "PUT é o método HTTP para atualizar recursos existentes."
  },
  {
    "term": "How can a script be written to authenticate automatically without user intervention?",
    "def": "Use API keys",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Use API keys"
    ],
    "explanation": "API keys permitem autenticação não interativa e segura.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 146,
    "term_pt": "Como um script pode ser escrito para autenticação automática sem intervenção do usuário?",
    "explanation_pt": "Chaves de API permitem autenticação não interativa e segura."
  },
  {
    "term": "Where can you download Workloader from?",
    "def": "Illumio Support",
    "options": [
      "Ipsec",
      "Illumio Support",
      "iptables",
      "Ipfilter"
    ],
    "explanation": "Workloader é fornecido oficialmente pelo suporte Illumio para garantir compatibilidade.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 147,
    "term_pt": "De onde você pode baixar o Workloader?",
    "explanation_pt": "Workloader é fornecido oficialmente pelo suporte Illumio para garantir compatibilidade."
  },
  {
    "term": "Which parameter defines the hostname for the PCE in the runtime_env.yml file?",
    "def": "pce_fqdn",
    "options": [
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "pce_fqdn"
    ],
    "explanation": "pce_fqdn define o Fully Qualified Domain Name do PCE.",
    "module": "210 API and Workloader",
    "theme": "Specialist",
    "qid": 148,
    "term_pt": "Qual parâmetro define o nome do host do PCE no arquivo runtime_env.yml?",
    "explanation_pt": "pce_fqdn define o Nome de Domínio Totalmente Qualificado do PCE."
  },
  {
    "term": "out of 20: What is the function of the 'history' feature in policy management? (Choose 1)",
    "def": "To see past versions",
    "options": [
      "90% reduction in the attack surface",
      "Configure custom roles with appropriate scopes for each group",
      "differences",
      "To see past versions",
      "Unauthorized policy changes"
    ],
    "explanation": "O recurso de histórico permite visualizar versões anteriores de políticas e comparar diferenças, auxiliando auditoria, rastreabilidade e controle de mudanças.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 149,
    "term_pt": "de 20: Qual é a função do elemento “histórico” na gestão de políticas? (Escolha 1)",
    "explanation_pt": "O recurso de histórico permite visualizar versões anteriores de políticas e comparar diferenças, auxiliando auditorias, rastreabilidade e controle de mudanças."
  },
  {
    "term": "out of 20: What is a con of using scope-based policies? (Choose 1)",
    "def": "Restrictive scope limits how broadly rules can be written",
    "options": [
      "Restrictive scope limits how broadly rules can be written",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "Escopos muito restritivos reduzem a abrangência das regras, dificultando aplicar políticas amplas entre ambientes/aplicações.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 150,
    "term_pt": "de 20: Qual é a desvantagem de usar políticas baseadas em escopo? (Escolha 1)",
    "explanation_pt": "Escopos muito restritivos limitados à abrangência das regras, dificultando a aplicação de políticas amplas entre ambientes/aplicações."
  },
  {
    "term": "out of 20: What is a disadvantage of server workloads? (Choose 1)",
    "def": "Less flexibility",
    "options": [
      "Public Experimental",
      "Less flexibility",
      "Provides approximately 40%-50% reduction in attack surface",
      "Remove the Global Viewer privilege"
    ],
    "explanation": "Servidores são estáticos e focados em funções específicas; isso reduz flexibilidade para mudanças rápidas, ao contrário de endpoints/containers.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 151,
    "term_pt": "de 20: Qual é a desvantagem das cargas de trabalho do servidor? (Escolha 1)",
    "explanation_pt": "Os servidores são estáticos e específicos em funções específicas; isso reduz a flexibilidade para mudanças rápidas, ao contrário de endpoints/containers."
  },
  {
    "term": "out of 20: Why might an organization prefer to use version 22.3 or later of Illumio? (Choose 1)",
    "def": "Because it can apply policies to external interfaces",
    "options": [
      "latest compatibility matrix",
      "Because it can apply policies to external interfaces",
      "To block traffic without needing all details",
      "Once the exact services"
    ],
    "explanation": "A partir da versão 22.3, é possível aplicar políticas também em interfaces externas, ampliando cobertura e proteção.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 152,
    "term_pt": "de 20: Por que uma organização pode preferir usar a versão 22.3 ou posterior do Illumio? (Escolha 1)",
    "explanation_pt": "A partir da versão 22.3, é possível aplicar políticas também em interfaces externas, ampliando cobertura e proteção."
  },
  {
    "term": "out of 20: A device transitions from a home network to a corporate VPN, changing its status from external to domain joined. What impact does this have on the applied policies? (Choose 1)",
    "def": "Domain joined policies will now apply",
    "options": [
      "Switch to using HTTPS",
      "Domain joined policies will now apply",
      "ensuring secure access",
      "Because different policies may need to be applied based on the interface status",
      "Their assigned scopes to include the new workloads"
    ],
    "explanation": "Ao entrar no domínio corporativo, políticas específicas de 'domain joined' passam a vigorar, garantindo segurança adequada ao novo contexto.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 153,
    "term_pt": "de 20: um dispositivo faz a transição de uma rede doméstica para uma VPN corporativa, alterando seu status de externo para ingresso no domínio. Que impacto isso tem nas políticas aplicadas? (Escolha 1)",
    "explanation_pt": "Ao entrar no domínio corporativo, as políticas específicas de 'domínio associado' passam a vigorar, garantindo segurança adequada ao novo contexto."
  },
  {
    "term": "out of 20: What is the primary function of peers updating their firewalls based on new policies? (Choose 1)",
    "def": "To allow or block specific communications as per the new policy",
    "options": [
      "Private",
      "The base 4 labels were not assigned to the workloads",
      "To allow or block specific communications as per the new policy",
      "Train relevant personnel on how to use the conventions consistently"
    ],
    "explanation": "Atualizações de firewall aplicam as regras definidas, permitindo/bloqueando tráfego conforme a política provisionada.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 154,
    "term_pt": "de 20: Qual é a principal função dos peers atualizarem seus firewalls com base em novas políticas? (Escolha 1)",
    "explanation_pt": "Atualizações de firewall aplicam-se conforme as regras definidas, permitindo/bloqueando o tráfego conforme a política provisionada."
  },
  {
    "term": "out of 20: Why are server workloads considered reliable? (Choose 1)",
    "def": "They are not powered on",
    "options": [
      "off frequently",
      "management of user roles",
      "Create specific allow rules for inbound",
      "Switch to using \"Specific Workloads\" and \"Specific Services\"",
      "They are not powered on"
    ],
    "explanation": "Servidores permanecem ligados de forma contínua, garantindo estabilidade e alta disponibilidade para serviços críticos.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 155,
    "term_pt": "de 20: Por que as cargas de trabalho do servidor são consideradas confiáveis? (Escolha 1)",
    "explanation_pt": "Os servidores permaneceram ligados de forma contínua, garantindo estabilidade e alta disponibilidade para serviços críticos."
  },
  {
    "term": "out of 20: What troubleshooting steps should be taken if an endpoint VEN consistently fails to receive updated policies? (Choose 1)",
    "def": "Check the connectivity between the VEN",
    "options": [
      "Create specific allow rules",
      "ensure the PCE is provisioning policies correctly",
      "PCE",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Check the connectivity between the VEN"
    ],
    "explanation": "Sem conectividade ou provisionamento correto, o VEN não sincroniza políticas; verificar esses pontos resolve a causa raiz.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 156,
    "term_pt": "de 20: Quais etapas de solução de problemas devem ser tomadas se um endpoint VEN falhar consistentemente ao receber políticas atualizadas? (Escolha 1)",
    "explanation_pt": "Sem conectividade ou provisionamento correto, o VEN não sincroniza políticas; verifique esses pontos resolvidos a causa raiz."
  },
  {
    "term": "out of 20: What do peers do when they receive the new policy from the PCE? (Choose 1)",
    "def": "Update their firewalls to allow communication",
    "options": [
      "Create specific allow rules",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules",
      "Update their firewalls to allow communication"
    ],
    "explanation": "Os VENs aplicam políticas no firewall do SO, ajustando regras para permitir/bloquear comunicações conforme definido.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 157,
    "term_pt": "de 20: O que os pares fazem quando recebem a nova política do PCE? (Escolha 1)",
    "explanation_pt": "Os VENs aplicam políticas no firewall do SO, ajustando regras para permitir/bloquear comunicações conforme definido."
  },
  {
    "term": "out of 20: During a security audit, you discover that a broad scopeless rule has inadvertently allowed more communication than intended. What steps would you take to mitigate this issue? (Choose 1)",
    "def": "Replace the scopeless rule with a more restrictive scope-based rule",
    "options": [
      "Environmental Segmentation",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Replace the scopeless rule with a more restrictive scope-based rule"
    ],
    "explanation": "Regras sem escopo são muito amplas; substituí-las por regras com escopo restringe aplicação a labels/ambientes corretos.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 158,
    "term_pt": "de 20: Durante uma auditoria de segurança, você descobre que uma regra ampla e sem escopo permitiu inadvertidamente mais comunicação do que o pretendido. Que medidas você tomaria para mitigar esse problema? (Escolha 1)",
    "explanation_pt": "Regras sem escopo são muito amplas; substitua-as por regras com escopo restrito à aplicação de rótulos/ambientes corretos."
  },
  {
    "term": "out of 20: What should you do to make changes to rulesets, IP lists, services, and secure connect settings effective? (Choose 1)",
    "def": "Provision the changes",
    "options": [
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "Provision the changes"
    ],
    "explanation": "Salvar não basta; é necessário provisionar para enviar e aplicar mudanças aos workloads/VENs.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 159,
    "term_pt": "de 20: O que você deve fazer para tornar efetivas as alterações em conjuntos de regras, listas de IP, serviços e configurações de conexão segura? (Escolha 1)",
    "explanation_pt": "Salvar não basta; é necessário provisionar para enviar e aplicar alterações às cargas de trabalho/VENs."
  },
  {
    "term": "out of 20: Why is it important to know whether an interface is domain joined or external when applying policies? (Choose 1)",
    "def": "Because different policies may need to be applied based on the interface status",
    "options": [
      "Cloud setups",
      "The building or house",
      "Because different policies may need to be applied based on the interface status",
      "Provision the changes"
    ],
    "explanation": "O status da interface determina políticas distintas (corporativo vs. externo), garantindo proteção adequada ao contexto.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 160,
    "term_pt": "de 20: Por que é importante saber se uma interface é associada ao domínio ou externa ao aplicar políticas? (Escolha 1)",
    "explanation_pt": "O status da interface determina políticas específicas (corporativa vs. externa), garantindo proteção adequada ao contexto."
  },
  {
    "term": "out of 20: How would you optimize the policy update process for a network with a high number of frequently moving endpoints? (Choose 1)",
    "def": "Implement more frequent",
    "options": [
      "automated policy checks",
      "A new version of the API will be introduced",
      "Implement more frequent",
      "management of user roles",
      "API key",
      "updates"
    ],
    "explanation": "Automatizar e aumentar a frequência de verificação/atualização garante que endpoints móveis recebam políticas atuais.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 161,
    "term_pt": "de 20: Como você otimizaria o processo de atualização de políticas para uma rede com um grande número de endpoints em movimento frequente? (Escolha 1)",
    "explanation_pt": "Automatizar e aumentar a frequência de verificação/atualização garante que endpoints móveis recebam políticas atuais."
  },
  {
    "term": "out of 20: After a VEN goes offline and then comes back online, what steps must the PCE take to reinstate trust? (Choose 1)",
    "def": "Rebuild the policy for the data center to accept inbound requests",
    "options": [
      "update peers that the workload is trusted again",
      "Rebuild the policy for the data center to accept inbound requests",
      "Adjust segmentation rules",
      "Define clear labeling and policy rules",
      "Create specific allow rules"
    ],
    "explanation": "O PCE precisa re-sincronizar políticas e informar aos peers que o workload voltou a ser confiável, restabelecendo comunicações.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 162,
    "term_pt": "de 20: Depois que um VEN fica offline e depois volta a ficar online, que medidas o PCE deve tomar para restabelecer a confiança? (Escolha 1)",
    "explanation_pt": "O PCE precisa ressincronizar políticas e informar aos pares que a carga de trabalho foi entregue de forma confiável, restabelecendo comunicações."
  },
  {
    "term": "out of 20: How does the Get-NetConnectionProfile command relate to applying policies in Illumio? (Choose 1)",
    "def": "It lists interfaces as PUBLIC",
    "options": [
      "Investigate errors reported by the VEN during policy application.",
      "Because different policies may need to be applied based on the interface status",
      "which can then be used to apply policies",
      "Global Viewer",
      "It lists interfaces as PUBLIC"
    ],
    "explanation": "O comando exibe perfis (PUBLIC/PRIVATE/DOMAIN); saber quais são PUBLIC ajuda a aplicar políticas mais restritivas.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 163,
    "term_pt": "de 20: Como o comando Get-NetConnectionProfile se relaciona com a aplicação de políticas no Illumio? (Escolha 1)",
    "explanation_pt": "O comando exibe perfis (PÚBLICO/PRIVADO/DOMÍNIO); saber quais são PUBLIC ajuda a aplicar políticas mais restritivas."
  },
  {
    "term": "out of 20: What benefit do endpoint workloads offer in terms of usage patterns? (Choose 1)",
    "def": "Dynamic usage",
    "options": [
      "Create specific allow rules for inbound",
      "R-",
      "Dynamic usage",
      "If the token has expired after 10 minutes of inactivity"
    ],
    "explanation": "Endpoints mudam frequentemente de rede/local, exigindo políticas adaptativas; por isso, o uso é dinâmico.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 164,
    "term_pt": "de 20: Que benefícios as cargas de trabalho de endpoint oferecem em termos de padrões de uso? (Escolha 1)",
    "explanation_pt": "Os endpoints mudam frequentemente de rede/local, exigindo políticas adaptativas; por isso, o uso é sonoro."
  },
  {
    "term": "out of 20: You have made several policy changes, but traffic is still not being blocked as expected. What should you check first? (Choose 1)",
    "def": "If the changes are in draft mode or pending provisioning",
    "options": [
      "Ruleset Viewer",
      "A policy can be created that applies only to web servers in production",
      "The different types of objects to label and choosing labels that are meaningful and easy to remember",
      "If the changes are in draft mode or pending provisioning"
    ],
    "explanation": "Sem provisionamento, mudanças permanecem como rascunho e não surtem efeito nos workloads.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 165,
    "term_pt": "de 20: Você fez diversas alterações na política, mas o tráfego ainda não está sendo bloqueado conforme o esperado. O que você deve verificar primeiro? (Escolha 1)",
    "explanation_pt": "Sem provisionamento, mudanças permanecem como rascunho e não surtem efeito nas cargas de trabalho."
  },
  {
    "term": "out of 20: What primary advantage do endpoint workloads have over server workloads in terms of connectivity? (Choose 1)",
    "def": "Greater mobility",
    "options": [
      "ease of connectivity",
      "Greater mobility",
      "Managed Workload",
      "json-schema.org",
      "environments"
    ],
    "explanation": "Endpoints alternam entre redes (casa, VPN, pública) com facilidade, proporcionando mobilidade e conectividade flexíveis.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 166,
    "term_pt": "de 20: Qual a principal vantagem que as cargas de trabalho de endpoint têm sobre as cargas de trabalho de servidor em termos de conectividade? (Escolha 1)",
    "explanation_pt": "Endpoints alternam entre redes (casa, VPN, pública) com facilidade, oferecendo mobilidade e conectividade flexível."
  },
  {
    "term": "out of 20: A new critical workload requires strict security rules immediately upon pairing. How do you ensure it adheres to the latest policy configurations? (Choose 1)",
    "def": "Provision the current policy version",
    "options": [
      "Create specific allow rules",
      "Provision the current policy version",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "Provisionar garante que o workload recém-pareado receba e aplique imediatamente a versão mais recente das políticas.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 167,
    "term_pt": "de 20: Uma nova carga de trabalho crítica exige regras de segurança rígidas imediatamente após o emparelhamento. Como você garante que ele cumpra as configurações de política mais recentes? (Escolha 1)",
    "explanation_pt": "Provisionar garantir que a carga de trabalho recém-pareada receba e aplique imediatamente a versão mais recente das políticas."
  },
  {
    "term": "out of 20: A laptop frequently switches between being on a corporate network and public networks. How should policies be configured in Illumio to handle this dynamic environment? (Choose 1)",
    "def": "Use the 'Both' rule option to apply policies to both domain joined",
    "options": [
      "Use the 'Both' rule option to apply policies to both domain joined",
      "pce_fqdn",
      "Postal system",
      "Flexible labels",
      "external interfaces"
    ],
    "explanation": "A opção 'Both' assegura aplicação consistente de políticas em interfaces corporativas e externas, evitando lacunas de segurança.",
    "module": "150 Policy Management II and Endpoint",
    "theme": "Specialist",
    "qid": 168,
    "term_pt": "de 20: Um laptop alterna frequentemente entre estar em uma rede corporativa e em redes públicas. Como as políticas devem ser configuradas no Illumio para lidar com esse ambiente dinâmico? (Escolha 1)",
    "explanation_pt": "A opção 'Ambos' garante aplicação consistente de políticas em interfaces corporativas e externas, evitando lacunas de segurança."
  },
  {
    "term": "out of 20: What is the advantage of using built-in roles with global scopes in Illumio? (Choose 1)",
    "def": "They simplify the initial setup",
    "options": [
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "management of user roles",
      "They simplify the initial setup"
    ],
    "explanation": "Funções integradas com escopos globais agilizam a configuração inicial e fornecem permissões padronizadas, reduzindo erros e tempo de implantação.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 169,
    "term_pt": "de 20: Qual é a vantagem de usar funções integradas com escopos globais no Illumio? (Escolha 1)",
    "explanation_pt": "Funções integradas com escopos globais agilizam a configuração inicial e fornecem tarefas padronizadas, reduzindo erros e tempo de implantação."
  },
  {
    "term": "out of 20: A Ruleset Provisioner and Workload Manager needs to manage a new set of workloads but finds they lack access. What should be checked or modified? (Choose 1)",
    "def": "Their assigned scopes to include the new workloads",
    "options": [
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Their assigned scopes to include the new workloads",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "O acesso depende dos escopos; incluir os novos workloads no escopo do usuário habilita a gestão sem conceder privilégios excessivos.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 170,
    "term_pt": "de 20: Um provedor de conjunto de regras e um gerenciador de carga de trabalho precisam gerenciar um novo conjunto de cargas de trabalho, mas descobre que não têm acesso. O que deve ser verificado ou modificado? (Escolha 1)",
    "explanation_pt": "O acesso depende dos escopos; incluir as novas cargas de trabalho no escopo do usuário habilitado a gestão sem concessão de privilégios extraordinários."
  },
  {
    "term": "out of 20: An IT team wants to ensure that only senior IT professionals can write security rules, while junior staff can only monitor. How should this be configured in the Illumio platform? (Choose 1)",
    "def": "Configure custom roles with appropriate scopes for each group",
    "options": [
      "Create specific allow rules",
      "Adjust segmentation rules",
      "Configure custom roles with appropriate scopes for each group",
      "Define clear labeling and policy rules"
    ],
    "explanation": "Roles personalizados permitem separar permissões: escrita para seniores e leitura/monitoramento para juniores, cada um com seu escopo.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 171,
    "term_pt": "de 20: Uma equipe de TI deseja garantir que apenas profissionais seniores de TI possam escrever regras de segurança, enquanto a equipe júnior só possa monitorar. Como isso deve ser configurado na plataforma Illumio? (Escolha 1)",
    "explanation_pt": "Funções personalizadas permitem permissões: escrita para idosos e leitura/monitoramento para juniores, cada um com seu escopo."
  },
  {
    "term": "out of 20: Which role limits a user to only change their Profile settings, generate read-only API Keys and have viewing privileges in the PCE Web UI? (Choose 1)",
    "def": "Global Viewer",
    "options": [
      "Create specific allow rules",
      "Global Viewer",
      "Define clear labeling and policy rules",
      "Adjust segmentation rules"
    ],
    "explanation": "Global Viewer fornece visibilidade e ajustes de perfil, sem capacidade de editar políticas ou objetos.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 172,
    "term_pt": "de 20: Qual função limita um usuário a alterar apenas suas configurações de perfil, gerar chaves de API somente leitura e ter privilégios de visualização na UI da Web do PCE? (Escolha 1)",
    "explanation_pt": "Global Viewer fornece visibilidade e ajustes de perfil, sem capacidade de editar políticas ou objetos."
  },
  {
    "term": "out of 20: When assigning roles in the Illumio platform, why is it important to configure custom role assignments? (Choose 1)",
    "def": "To ensure each user has access to the appropriate resources",
    "options": [
      "To ensure each user has access to the appropriate resources",
      "Server",
      "Putting a boundary around all the workloads in an environment",
      "Switch to Specific Workloads/Services"
    ],
    "explanation": "Segue o princípio de menor privilégio, garantindo que cada usuário tenha somente os acessos necessários.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 173,
    "term_pt": "de 20: Ao atribuir funções na plataforma Illumio, por que é importante configurar atribuições de funções personalizadas? (Escolha 1)",
    "explanation_pt": "Segue o princípio de menores privilégios, garantindo que cada usuário tenha somente os acessos necessários."
  },
  {
    "term": "out of 20: A junior-level security administrator is assigned to manage VEN software but accidentally has provisioning policy change permissions. What potential risk does this pose? (Choose 1)",
    "def": "Unauthorized policy changes",
    "options": [
      "Adjust segmentation rules",
      "Define clear labeling and policy rules",
      "Create specific allow rules",
      "Unauthorized policy changes"
    ],
    "explanation": "Provisionamento incorreto pode aplicar regras indevidas, abrindo brechas ou causando interrupções.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 174,
    "term_pt": "de 20: Um administrador de segurança de nível júnior é designado para gerenciar o software VEN, mas acidentalmente tem permissões de provisionamento para alteração de política. Que risco potencial isso representa? (Escolha 1)",
    "explanation_pt": "O provisionamento incorreto pode aplicar regras indevidas, abrindo brechas ou causando interferências."
  },
  {
    "term": "out of 20: What does SSO stand for and what is its purpose?",
    "def": "Single Sign-On",
    "options": [
      "Session token",
      "to enable one-time login across multiple platforms",
      "Basic Auth over HTTPS",
      "API key",
      "Single Sign-On"
    ],
    "explanation": "SSO permite autenticação única para várias aplicações, melhorando experiência e reduzindo múltiplas credenciais.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 175,
    "term_pt": "de 20: O que significa SSO e qual é a sua finalidade?",
    "explanation_pt": "O SSO permite autenticação única para várias aplicações, melhorando a experiência e diversas credenciais."
  },
  {
    "term": "out of 20: Why would an organization use the 'Monitor a specific group of workloads' privilege for certain users? (Choose 1)",
    "def": "To restrict their access to only the necessary workloads",
    "options": [
      "To restrict their access to only the necessary workloads",
      "in the creation of policies",
      "stop → update VEN software → start → version",
      "Create a temporary allow rule for RDP access"
    ],
    "explanation": "Limita a visibilidade de usuários a um subconjunto de workloads para auditoria/monitoramento, alinhado ao menor privilégio.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 176,
    "term_pt": "de 20: Por que uma organização usaria o privilégio 'Monitorar um grupo específico de cargas de trabalho' para determinados usuários? (Escolha 1)",
    "explanation_pt": "Limita a visibilidade dos usuários a um subconjunto de cargas de trabalho para auditoria/monitoramento, alinhado ao menor privilégio."
  },
  {
    "term": "out of 20: An organization uses a corporate IdP for authentication. They need to ensure only specific groups can access certain resources. How should this be managed in Illumio? (Choose 1)",
    "def": "Configure access roles based on IdP group membership",
    "options": [
      "Configure access roles based on IdP group membership",
      "Session token",
      "Basic Auth over HTTPS",
      "API key"
    ],
    "explanation": "Mapear grupos do IdP para roles no PCE automatiza e padroniza permissões conforme diretórios corporativos.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 177,
    "term_pt": "de 20: Uma organização usa um IdP corporativo para autenticação. Eles precisam garantir que apenas grupos específicos possam acessar determinados recursos. Como isso deve ser gerenciado no Illumio? (Escolha 1)",
    "explanation_pt": "Mapear grupos do IdP para funções no PCE automatiza e padroniza permissões conforme diretórios corporativos."
  },
  {
    "term": "out of 20: If an IT professional needs to manage workloads in a specific environment, what principle should be applied? (Choose 1)",
    "def": "Least required privilege",
    "options": [
      "They simplify the initial setup",
      "Least required privilege",
      "services that need to be allowed",
      "ease of connectivity"
    ],
    "explanation": "Conceder apenas as permissões estritamente necessárias reduz superfície de ataque e risco operacional.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 178,
    "term_pt": "de 20: Se um profissional de TI precisar gerenciar cargas de trabalho em um ambiente específico, qual princípio deverá ser aplicado? (Escolha 1)",
    "explanation_pt": "Conceda apenas as missões de controle para reduzir a superfície de ataque e o risco operacional."
  },
  {
    "term": "out of 20: To grant full rule-writing privileges within a scope while restricting access to specific features and internet connectivity, which role would you assign? (Choose 1)",
    "def": "Limited Ruleset Manager",
    "options": [
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Limited Ruleset Manager"
    ],
    "explanation": "Permite escrita de regras dentro do escopo, sem acesso irrestrito a outras funcionalidades/globais.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 179,
    "term_pt": "de 20: Para conceder privilégios totais de redação de regras dentro de um escopo e, ao mesmo tempo, restringir o acesso a recursos específicos e à conectividade com a Internet, que função você atribuiria? (Escolha 1)",
    "explanation_pt": "Permite escrita de regras dentro do escopo, sem acesso irrestrito a outras funcionalidades/globais."
  },
  {
    "term": "out of 20: Which role can only view Rulesets and Rules within their assigned application scope, without editing capabilities? (Choose 1)",
    "def": "Ruleset Viewer",
    "options": [
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Ruleset Viewer"
    ],
    "explanation": "Papel de visualização restrita ao escopo, sem capacidade de edição, útil para auditoria monitorada.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 180,
    "term_pt": "de 20: Qual função só pode visualizar conjuntos de regras e regras dentro do escopo de aplicativo atribuído, sem recursos de edição? (Escolha 1)",
    "explanation_pt": "Papel de visualização restrito ao escopo, sem capacidade de edição, útil para auditorias monitoradas."
  },
  {
    "term": "out of 20: A user reports that they are unable to access certain workloads despite having the Full Ruleset Manager role. What could be a possible reason? (Choose 1)",
    "def": "The scope of the role does not include the specific workloads",
    "options": [
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation",
      "The scope of the role does not include the specific workloads"
    ],
    "explanation": "Sem escopo cobrindo os workloads, as permissões do papel não se aplicam e o acesso é negado.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 181,
    "term_pt": "de 20: um usuário relata que não consegue acessar determinadas cargas de trabalho, apesar de ter a função Full Ruleset Manager. Qual poderia ser uma possível razão? (Escolha 1)",
    "explanation_pt": "Sem escopo cobrindo as cargas de trabalho, as permissões do papel não se aplicam e o acesso é negado."
  },
  {
    "term": "out of 20: A security audit reveals that multiple users have more privileges than necessary. What immediate action should be taken to enhance security? (Choose 1)",
    "def": "Implement the principle of least privilege",
    "options": [
      "Implement the principle of least privilege",
      "Unmanaged Workload",
      "The scope of the role does not include the specific workloads",
      "Global Source side only"
    ],
    "explanation": "Reduzir privilégios aos mínimos necessários melhora a postura de segurança imediatamente.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 182,
    "term_pt": "de 20: Uma auditoria de segurança revela que vários usuários têm mais privilégios do que o necessário. Que medidas imediatas devem ser tomadas para aumentar a segurança? (Escolha 1)",
    "explanation_pt": "Reduzir as instruções aos mínimos necessários para melhorar a postura de segurança imediatamente."
  },
  {
    "term": "out of 20: What does RBAC stand for in the context of the Illumio platform? (Choose 1)",
    "def": "Role-Based Access Control",
    "options": [
      "Implement nano -segmentation",
      "Visibility",
      "Extra-Scope Rules",
      "Role-Based Access Control"
    ],
    "explanation": "Modelo que atribui permissões por função, simplificando gestão e alinhando com menor privilégio.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 183,
    "term_pt": "de 20: O que significa RBAC no contexto da plataforma Illumio? (Escolha 1)",
    "explanation_pt": "Modelo que atribui atribuições por função, simplificando gestão e alinhando com menor privilégio."
  },
  {
    "term": "out of 20: How should roles and scopes be combined to support secure access for IT teams? (Choose 1)",
    "def": "Configure RBAC roles with specific scopes",
    "options": [
      "Configure RBAC roles with specific scopes",
      "Intra-Scope Rules",
      "Tier-to-Tier Segmentation",
      "Environmental Segmentation"
    ],
    "explanation": "Roles definem o que o usuário pode fazer; escopos definem onde pode fazer, criando controle granular.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 184,
    "term_pt": "de 20: Como as funções e escopos devem ser combinados para oferecer suporte ao acesso seguro para equipes de TI? (Escolha 1)",
    "explanation_pt": "As funções definem o que o usuário pode fazer; escopos definem onde podemos fazer, criando controle granular."
  },
  {
    "term": "out of 20: Which role has full rule-writing privileges within their scope? (Choose 1)",
    "def": "Ruleset Manager",
    "options": [
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Environmental Segmentation",
      "Ruleset Manager"
    ],
    "explanation": "Concede criação/edição de regras dentro do escopo atribuído, sem acesso global ilimitado.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 185,
    "term_pt": "de 20: Qual função tem privilégios totais de redação de regras dentro de seu escopo? (Escolha 1)",
    "explanation_pt": "Concede criação/edição de regras dentro do escopo atribuído, sem acesso global ilimitado."
  },
  {
    "term": "out of 20: To ensure a user can only manage their Profile settings and not alter any resources, which role should they be given? (Choose 1)",
    "def": "Global Viewer",
    "options": [
      "Global Viewer",
      "Adjust segmentation rules",
      "Create specific allow rules",
      "Define clear labeling and policy rules"
    ],
    "explanation": "Visão global em modo leitura e ajustes de perfil, sem alterar recursos ou políticas.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 186,
    "term_pt": "de 20: Para garantir que um usuário possa apenas gerenciar as configurações do seu perfil e não alterar nenhum recurso, que função ele deve receber? (Escolha 1)",
    "explanation_pt": "Visão global em modo leitura e ajustes de perfil, sem alterar recursos ou políticas."
  },
  {
    "term": "out of 20: What must be done to limit a person to Ruleset View with a particular scope? (Choose 1)",
    "def": "Remove the Global Viewer privilege",
    "options": [
      "Intra-Scope Rules",
      "Remove the Global Viewer privilege",
      "Environmental Segmentation",
      "Tier-to-Tier Segmentation"
    ],
    "explanation": "Global Viewer concede visibilidade ampla. Para limitar a visualização ao escopo, remova Global Viewer e aplique um papel de visualização escopado (ex.: Ruleset Viewer).",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 187,
    "term_pt": "de 20: O que deve ser feito para limitar uma pessoa à Visualização do conjunto de regras com um escopo específico? (Escolha 1)",
    "explanation_pt": "O Global Viewer concede ampla visibilidade. Para limitar a visualização ao escopo, remova o Global Viewer e aplique um papel de visualização escolhido (ex.: Ruleset Viewer)."
  },
  {
    "term": "out of 20: Which role would be most suitable for someone responsible for provisioning IP Lists and label groups but not managing Rulesets? (Choose 1)",
    "def": "Global Policy Object Provisioner",
    "options": [
      "Global Policy Object Provisioner",
      "Tier-to-Tier Segmentation",
      "Intra-Scope Rules",
      "Environmental Segmentation"
    ],
    "explanation": "Permite provisionar objetos de política (listas de IP/grupos de labels) sem gerenciar Rulesets, alinhado ao menor privilégio.",
    "module": "160 User Administration",
    "theme": "Specialist",
    "qid": 188,
    "term_pt": "de 20: Qual função seria mais adequada para alguém responsável pelo provisionamento de listas de IP e grupos de rótulos, mas não pelo gerenciamento de conjuntos de regras? (Escolha 1)",
    "explanation_pt": "Permite provisionar objetos de política (listas de IP/grupos de rótulos) sem gerenciar conjuntos de regras, alinhados ao menor privilégio."
  }
];