# 2. Representação Arquitetural

## 2.1 Definições

O Brasil Hub seguirá uma arquitetura Cliente-Servidor em Camadas (Three-Tier), composta por três níveis lógicos principais: apresentação, aplicação e persistência. A camada de apresentação corresponde ao Front-end executado no navegador do usuário; a camada de aplicação corresponde ao Back-end desenvolvido em Python e à API RESTful implementada com FastAPI; e a camada de persistência corresponde ao banco de dados relacional PostgreSQL.

A separação estrita entre essas camadas tem como objetivo principal reduzir o acoplamento entre a interface de usuário, as regras de negócio, a validação de dados e os mecanismos de armazenamento físico, promovendo modularidade, manutenibilidade e testabilidade independente dos componentes (BASS; CLEMENTS; KAZMAN, 2021; SOMMERVILLE, 2018).

A comunicação entre a camada de apresentação (cliente) e a camada de aplicação (servidor) é estabelecida pelo protocolo HTTP/HTTPS, aderindo aos princípios arquiteturais do modelo REST (FIELDING, 2000). As requisições e respostas estruturadas utilizam a notação JSON, enquanto o envio de lotes de dados brutos por administradores é realizado por meio do padrão de codificação *multipart/form-data*.

A camada de apresentação não possuirá acesso direto ao banco de dados. Todas as consultas e alterações deverão passar pela camada de aplicação, permitindo centralizar regras de validação, autenticação, autorização e tratamento dos dados.

## 2.2 Justificativa da escolha

A seleção da arquitetura Cliente-Servidor em Camadas decorre diretamente dos requisitos e restrições estabelecidos no Documento de Visão e do Projeto (GRUPO DIJKSTRA, 2026):

1. **Atendimento ao Desempenho (Requisito B-05):** O requisito B-05 estipula que as respostas às consultas de indicadores socioeconômicos devem ocorrer em até 3 segundos. A dissociação entre cliente e servidor permite concentrar o processamento das consultas na camada de aplicação e no banco de dados: o PostgreSQL filtra os indicadores por meio de consultas SQL, o serviço em Python organiza os resultados e a API desenvolvida com FastAPI valida os parâmetros e retorna ao cliente respostas em JSON.
2. **Segurança e Validação no Servidor (Requisitos B-04 e B-09):** O requisito B-04 exige a ingestão de arquivos CSV governamentais com garantia estrita de integridade estrutural, e o requisito B-09 impõe que as senhas administrativas sejam armazenadas no banco de dados somente em formato hash. Complementarmente, a aplicação exige autenticação nas rotas administrativas. Manter a lógica de validação, parsing com Pandas e hashing de senhas isoladas na camada de aplicação impede que código malicioso ou arquivos corrompidos afetem diretamente o armazenamento, assegurando que o Front-end permaneça como uma casca de visualização sem privilégios de persistência.
3. **Compatibilidade Multiplataforma e Responsividade (Requisito B-08):** O requisito B-08 estabelece suporte pleno a dispositivos a partir de 360 pixels de largura e navegadores modernos (Chrome, Firefox, Edge). O desacoplamento permite que a interface cliente seja construída com tecnologias web puras (HTML5, CSS3, JavaScript e Leaflet), operando de maneira leve e nativa no motor de renderização do cliente sem a sobrecarga de renderização server-side, garantindo fluidez e rápida resposta visual em telas reduzidas.
4. **Alinhamento com a Estrutura da Equipe:** A segregação em camadas viabiliza o desenvolvimento paralelo entre as duplas de trabalho da equipe Dijkstra (frente de interface e frente de dados/API), minimizando dependências de código e conflitos de integração durante as Sprints de desenvolvimento.

A camada de persistência utiliza o PostgreSQL, centralizando o armazenamento relacional estruturado dos indicadores socioeconômicos e das credenciais administrativas. A escolha do PostgreSQL fundamenta-se na necessidade de persistência durável em rede, controle de concorrência e integridade transacional, garantindo que as atualizações efetuadas pelos administradores permaneçam salvas de forma consistente entre as execuções serverless da API na Vercel, além de possuir integração nativa e madura com o ecossistema Python.

## 2.3 Detalhamento

A arquitetura é dividida em três camadas fundamentais:

1. **Interface do Usuário (Front-end)**: Camada responsável pela interação com o usuário final, exibição gráfica dos mapas e interface do Administrador para envio de CSV para atualização dos dados. Captura interações dos usuários e manda para a API.
2. **Servidor de API (Back-end):** Construído em FastAPI para tratar requisições e manipulação de Pandas, executar validações e processar as consultas feitas pelos usuários.
3. **Camada de Persistência (Banco de Dados):** Responsável pela integridade e persistência de dados das tabelas de indicadores socioeconômicos tratados e de usuários administradores com credenciais armazenadas com hash.

A disposição estrutural desses níveis e o fluxo de dados entre os componentes do sistema estão representados no diagrama arquitetural da **Figura 1**.

**Figura 1 — Diagrama Arquitetural Genérico**

![Diagrama arquitetural](assets/diagrama-arquitetural.png)

*Fonte: autoria própria.*

### 2.3.1 Descrição do Diagrama Arquitetural

O sistema adota o estilo arquitetural em camadas, com comunicação cliente-servidor, dividido em três camadas: apresentação, aplicação e persistência. Cada camada tem responsabilidades bem definidas e se comunica apenas com a camada adjacente, por meio de interfaces explícitas. Isso garante separação de responsabilidades, segurança no acesso aos dados e facilidade de manutenção.

A camada de apresentação (front-end) é uma aplicação web executada no navegador e é o ponto de interação dos dois atores do sistema: o visitante, que consulta os indicadores, e o administrador, que também mantém os dados. Ela reúne três componentes: o mapa e filtros, implementado com Leaflet, que exibe os indicadores de forma georreferenciada e interativa; a acessibilidade, que permite ajustar contraste e tamanho de fonte; e o painel de administração, que permite ao administrador, após autenticação, enviar arquivos CSV para atualizar a base.

A camada de aplicação (back-end) é um servidor desenvolvido em Python que concentra as regras do sistema. O Controlador da API, implementado com FastAPI, expõe as rotas HTTP, valida as requisições e encaminha as operações para os serviços responsáveis. Durante a execução, a aplicação FastAPI será servida pelo Uvicorn, responsável pelo atendimento das requisições HTTP no ambiente configurado.

O Motor de Dados, implementado com Pandas, realiza a leitura, validação, limpeza, padronização e consolidação dos dados provenientes dos arquivos CSV. Para a verificação do comportamento da API, os testes automatizados poderão utilizar HTTPX em conjunto com Pytest, permitindo avaliar as respostas dos endpoints e a integração entre os componentes do back-end.

A camada de persistência utiliza um banco PostgreSQL, que armazena os indicadores consolidados e as credenciais do administrador, estas em formato *hash*. Esse banco só é acessado pela camada de aplicação.

A comunicação entre as camadas ocorre por dois conectores. A Interface REST liga a apresentação à aplicação, usando HTTP com requisições GET (consulta de indicadores e filtros) e POST (login e envio de CSV), e respostas em JSON ou mensagens de erro. A Interface de Dados liga a camada de aplicação à persistência por meio das classes de repositório responsáveis pelo acesso ao PostgreSQL. O controlador da API instancia os repositórios e inicializa o esquema; as consultas SQL ficam encapsuladas nos repositórios, e a apresentação nunca realiza acesso direto à persistência.

**Tabela 3 — Componentes da arquitetura**

| Componente | Tecnologia | Responsabilidade | Entrada | Saída |
|---|---|---|---|---|
| Interface Web | JavaScript/Leaflet | Interação com usuários, mapas, filtros e acessibilidade | Ações do usuário | Requisições HTTP e apresentação dos resultados |
| Controlador da API | FastAPI | Receber requisições, validar dados e encaminhar operações | HTTP/JSON ou CSV | JSON, mensagens de erro ou resultado da operação |
| Serviço de Indicadores | Python | Coordenar consultas e filtros | Estado, dimensão e período | Registros filtrados |
| Serviço de Atualização | Python/Pandas | Coordenar atualização da base | Arquivo CSV | Resultado da validação e atualização |
| Módulo de Autenticação | Python | Validar Credenciais e autorização | Usuário e senha | Autorização ou rejeição |
| Processador de Dados | Pandas | Ler, validar, limpar e padronizar dados | CSV/DataFrame | DataFrame padronizado |
| Banco de Dados | PostgreSQL | Persistir credenciais e indicadores | Consultas/alterações SQL | Registros persistidos |

*Fonte: autoria própria.*

A arquitetura apresenta três camadas principais e módulos especializados distribuídos entre elas. A camada de apresentação concentra os componentes responsáveis pela interação com os usuários. A camada de aplicação concentra a API, a autenticação, os serviços de aplicação e o processamento dos dados. A camada de persistência concentra o armazenamento das informações.

A comunicação entre as camadas ocorre por interfaces explícitas. A interface REST utiliza HTTP para transportar requisições e respostas entre o navegador e a API. Requisições de consulta utilizam principalmente o método GET, enquanto operações que produzem alterações no sistema, como login e upload de arquivos, utilizam POST. As respostas estruturadas são representadas em JSON. O upload de arquivos CSV utiliza *multipart/form-data*, devido à necessidade de transportar o arquivo propriamente dito.

No interior do Back-end não existe uma comunicação de rede entre os módulos. A comunicação ocorre por chamadas de funções e importações entre módulos Python, seguindo a direção definida na arquitetura lógica. O Front-end depende exclusivamente da API. A API aciona os services, utiliza o PasswordHasher (auth) e instancia os repositórios. Os services utilizam data para tratar os CSVs e database para consultar e persistir indicadores e consultar credenciais.

O banco de dados PostgreSQL armazena dois grupos principais de informações: credenciais administrativas protegidas por hash e os indicadores socioeconômicos tratados. O Front-end nunca acessa diretamente o banco, garantindo que qualquer acesso aos dados seja intermediado pelo Back-end.

### 2.3.2 Modelo de persistência

O banco de dados do Brasil Hub utilizará PostgreSQL. A base será responsável por armazenar os dados socioeconômicos tratados e as informações necessárias à autenticação dos administradores.

A estrutura lógica mínima da base deverá contemplar uma tabela de administradores e uma estrutura para armazenamento dos indicadores socioeconômicos.

A tabela de administradores deverá armazenar, no mínimo, um identificador, o nome de usuário e a senha protegida por hash. A senha original não deverá ser persistida.

A estrutura dos indicadores deverá manter, no mínimo, informações referentes ao indicador, estado ou unidade territorial, dimensão socioeconômica, valor, período de referência, unidade de medida e fonte dos dados, permitindo preservar o contexto necessário para exibição e comparação.

O acesso ao PostgreSQL será encapsulado pela camada de persistência, evitando que os demais módulos dependam diretamente da implementação do banco. Essa decisão reduz o acoplamento e permite uma eventual substituição da tecnologia de persistência sem alterações no Front-end e com impacto concentrado na persistência e no tratamento de erros dos serviços.

## 2.4 Metas e restrições arquiteturais

As metas e restrições arquiteturais foram definidas a partir dos requisitos funcionais e não funcionais do Documento de Visão e do Projeto (GRUPO DIJKSTRA, 2026) e têm como objetivo garantir desempenho, manutenibilidade, segurança, compatibilidade e consistência estrutural do sistema.

1. **Comunicação por API REST:** a comunicação entre Front-end e Back-end deverá ocorrer exclusivamente por HTTP por meio da API REST. Requisições de consulta deverão utilizar GET, enquanto operações de criação ou alteração de dados deverão utilizar POST, respeitando a semântica dos métodos HTTP.
2. **Formato de dados:** respostas estruturadas da API deverão utilizar JSON. O envio de arquivos CSV deverá utilizar *multipart/form-data*.
3. **Desempenho:** as consultas realizadas por meio dos filtros deverão apresentar resposta da API em até 3 segundos, conforme estabelecido pelo requisito B-05. A medição deverá ser realizada em ambiente de teste controlado, utilizando o procedimento definido no roteiro de testes do projeto.
4. **Compatibilidade:** a interface deverá funcionar em telas com largura mínima de 360 pixels e nos navegadores Chrome, Firefox e Edge, sem quebra de layout ou perda das funcionalidades classificadas como MUST.
5. **Segurança:** o armazenamento de senhas administrativas deverá ser realizado exclusivamente utilizando valores de hash, impedindo o armazenamento da senha em texto simples. O acesso às operações administrativas deverá ser condicionado à autenticação e autorização do usuário.
6. **Padrão de desenvolvimento Back-end:** o código Python deverá seguir PEP 8, utilizando *snake_case* para funções e variáveis e *PascalCase* para classes.
7. **Padrão de desenvolvimento Front-end:** o código JavaScript deverá adotar as regras de lintagem do ESLint, utilizando *camelCase* para funções e variáveis e *UPPER_SNAKE_CASE* para constantes.
8. **Controle de versão, revisão de código e Integração Contínua:** as alterações deverão ser desenvolvidas em branches de trabalho e submetidas a Pull Requests para revisão antes da integração à branch de destino definida pela política de branches do projeto. O GitHub Actions será utilizado para executar automaticamente os testes do back-end nos eventos configurados, incluindo a abertura e a atualização de Pull Requests. Os testes deverão ser executados em um ambiente reproduzível, com as dependências necessárias instaladas a partir dos arquivos versionados no repositório. Os resultados da execução deverão permanecer disponíveis no GitHub Actions. Quando os testes falharem, a equipe deverá analisar os registros, corrigir os problemas identificados e executar novamente as verificações antes de considerar a alteração validada. A automação não substitui a revisão humana do código nem os demais testes previstos no projeto.
