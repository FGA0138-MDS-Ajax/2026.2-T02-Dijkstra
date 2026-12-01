# 2.5 Visões

As diferentes visões arquiteturais apresentam o Brasil Hub sob perspectivas complementares, permitindo compreender o sistema quanto à sua utilização pelos atores, à organização lógica dos módulos, à estrutura interna dos componentes e ao ambiente no qual a aplicação será implantada. Juntas, essas visões complementam a representação arquitetural apresentada nas seções anteriores e permitem relacionar os requisitos do produto às decisões técnicas adotadas.

## 2.5.1 Visão uso

A visão de uso apresenta o sistema a partir das funcionalidades disponíveis para os atores que interagem com o Brasil Hub. São definidos dois atores principais: o Visitante e o Administrador.

O Visitante não necessita de autenticação e pode consultar os indicadores socioeconômicos disponibilizados pelo sistema, utilizar o mapa interativo, aplicar os filtros por estado e pelas dimensões do IDH, utilizar os recursos de acessibilidade e, quando implementados, utilizar os recursos complementares de comparação, tabelas, linha do tempo e exportação de dados.

O Administrador representa o usuário autenticado responsável pela manutenção dos dados da plataforma. Além das funcionalidades disponíveis ao Visitante, possui acesso à área administrativa e pode realizar o envio de arquivos CSV do Atlas do Desenvolvimento Humano no Brasil (PNUD/Ipea/FJP) para atualização da base de dados.

A **Figura 2** apresenta o diagrama de casos de uso do sistema, destacando os casos de uso prioritários do produto — consulta aos indicadores no mapa interativo (B-01), aplicação de filtros dinâmicos (B-02), utilização dos recursos de acessibilidade (B-03) e gerenciamento administrativo por meio de upload de dados (B-04 e B-09) — evidenciando a relação de herança na qual o Administrador estende as capacidades do Visitante.

**Figura 2 — Diagrama de Caso de Uso**

![Diagrama de Casos de Uso](assets/caso-uso.png)

*Fonte: autoria própria.*

A funcionalidade selecionada para o diagrama de atividades é o processo de atualização da base de dados pelo Administrador, por apresentar maior quantidade de etapas e dependências entre os componentes arquiteturais. O processo envolve autenticação e autorização prévia, recepção do arquivo CSV, validação estrutural do formato, processamento analítico com a biblioteca Pandas, persistência atômica no banco de dados e notificação de sucesso ou falha ao usuário.

Esse fluxo operacional é detalhado na **Figura 3**, que apresenta o diagrama de atividades da área administrativa.

**Figura 3 — Diagrama de Atividades, funcionalidade de Painel do Administrador**

![Diagrama de Atividades](assets/atividades.png)

*Fonte: autoria própria.*

A visão de uso também evidencia decisões que influenciaram a escolha do estilo arquitetural. Os requisitos de tratamento e padronização dos arquivos, desempenho da API, segurança da área administrativa e separação entre interface e processamento justificam a utilização da arquitetura Cliente-Servidor em Camadas. Dessa maneira, o navegador concentra a apresentação dos dados, enquanto o servidor concentra o processamento, as regras de acesso e a persistência.

## 2.5.2 Visão de organização lógica

O Brasil Hub é organizado logicamente em seis módulos principais, distribuídos entre as camadas da arquitetura. A divisão foi definida para concentrar responsabilidades relacionadas e minimizar dependências desnecessárias entre os componentes.

O módulo *src/frontend* concentra a apresentação e a interação com o usuário. O módulo *src/api* representa a fronteira de comunicação entre o navegador e o Back-end. O módulo *src/services* concentra as regras e a coordenação das operações da aplicação, incluindo a autenticação. O módulo *src/data* concentra a ingestão, validação, tratamento e mapeamento dos dados, além da carga inicial. O módulo *src/auth* concentra a geração e a verificação de hashes de senha, apoiando a segurança da aplicação. Por fim, *src/database* encapsula o acesso ao PostgreSQL.

As dependências entre os módulos são organizadas da seguinte forma. O *frontend* comunica-se com a *api*. A *api* aciona os *services*, utiliza o PasswordHasher, de *auth*, e instancia os repositórios de *database*, além de inicializar o esquema do banco. Os *services* utilizam *data* para tratar os arquivos CSV e *database* para consultar e persistir os indicadores e consultar as credenciais administrativas. O script de carga inicial, em *data*, também grava em *database*.

Dessa forma, o Front-end não possui conhecimento da estrutura interna do banco de dados, e os módulos de apresentação não implementam regras de persistência diretamente.

**Tabela 4 — Tabela de Módulos**

| Camada | Módulo | Papel resumido |
|---|---|---|
| Interface | src/frontend | Dashboard, mapas, filtros, acessibilidade e área administrativa |
| API | src/api | Rotas HTTP e contratos de entrada e saída |
| Lógica de aplicação | src/services | Coordenação das consultas, da atualização da base e da autenticação |
| Segurança | src/auth | Geração e verificação de hash de senhas |
| Dados | src/data | Leitura, validação, tratamento, mapeamento e carga inicial dos indicadores |
| Persistência | src/database | Conexão com o PostgreSQL e persistência das credenciais administrativas e dos indicadores socioeconômicos |

*Fonte: autoria própria.*

### 2.5.2.1 Razão lógica de cada módulo

- **src/frontend (JavaScript e Leaflet).** Concentra a camada de apresentação e todos os elementos de interface com os quais o usuário interage diretamente. Organiza as páginas HTML na raiz, separando-as das folhas de estilo em *css/*, dos scripts de comportamento e comunicação com a API em *js/* e dos recursos gráficos e geográficos em *assets/*. Dessa forma, a interface pode evoluir sem afetar as regras de negócio.
- **src/api (FastAPI).** É a fronteira do back-end: recebe as requisições do navegador e devolve as respostas. Cada rota tem uma responsabilidade: consultas de indicadores, upload de CSV pela administração e login. O módulo schemas.py define os contratos de entrada e saída, de modo que a validação do formato fica na borda do sistema e a lógica interna não depende dela. O módulo main.py também protege as rotas administrativas, por meio da função obter_admin_autenticado.
- **src/services.** Atua como camada intermediária entre as rotas da API e os módulos de dados e de persistência. O módulo indicador_service.py define duas classes principais: IndicadorService, responsável por coordenar as consultas e os filtros por estado e pelas dimensões do IDH e do IDHM; e ImportacaoService, encarregada de coordenar a atualização da base de dados. Já o módulo auth_service.py define a classe AuthService, que autentica o administrador consultando o AdminRepository e conferindo a senha com o PasswordHasher, ambos fornecidos pela API. Dessa forma, as rotas restringem-se a delegar as requisições, permitindo que as regras de negócio sejam alteradas ou testadas de maneira independente do protocolo HTTP.
- **src/data (Pandas).** Concentra o ciclo de ingestão, validação, transformação, mapeamento e carga inicial dos indicadores socioeconômicos, estruturado em três arquivos principais: processamento_csv.py, responsável por realizar a leitura dos arquivos CSV, normalizar os identificadores das Unidades da Federação, reestruturar as colunas anuais em registros tabulares e substituir por nulo os valores ausentes ou fora do intervalo válido (0 a 1); mapeamento_indicadores.py, encarregado de adequar o DataFrame tratado ao esquema lógico exigido pela camada de persistência, incorporando metadados como unidade de medida e fonte; e importar_csv.py, que orquestra o processamento em lote das bases brutas, verifica a existência prévia de registros para evitar duplicações e aciona a gravação dos dados consolidados no PostgreSQL. Isolar esse fluxo assegura a qualidade e a padronização das informações antes do armazenamento, impedindo que dados inválidos cheguem ao dashboard.
- **src/auth.** É responsável pela proteção das senhas administrativas. O módulo security.py define a classe PasswordHasher, encarregada de gerar o hash das senhas com bcrypt e de verificar se uma senha informada corresponde ao hash armazenado. A autenticação é coordenada pelo AuthService, em src/services, e o controle de acesso às rotas restritas é feito em src/api. Manter o tratamento das senhas isolado permite revisar e evoluir o mecanismo de hash com pouco impacto nos demais componentes.
- **src/database (PostgreSQL).** Encapsula a conexão em rede e as operações de persistência no banco de dados relacional, centralizando tanto o armazenamento dos indicadores socioeconômicos consolidados quanto das credenciais administrativas. O módulo está estruturado em três arquivos principais: database.py, responsável por gerenciar o ciclo de vida das conexões com o PostgreSQL, além de inicializar o esquema relacional das tabelas indicadores e administradores; admin_repository.py, que define a classe AdminRepository, encarregada de consultar e persistir os usuários administradores e suas senhas protegidas por hash; e indicador_repository.py, que define a classe IndicadorRepository, responsável por executar consultas filtradas e operações em lote de inserção e atualização dos indicadores tratados. Isolar o acesso aos dados nesse pacote concentra as instruções SQL na camada de persistência. Assim, uma eventual substituição da tecnologia de persistência teria impacto concentrado nesse pacote e no tratamento de erros dos serviços, sem afetar a camada de apresentação.

### 2.5.2.2 Comunicação entre os módulos

As dependências entre os módulos são organizadas da seguinte forma. O frontend comunica-se com a api. A api aciona os services, utiliza o PasswordHasher, de auth, e instancia os repositórios de database, além de inicializar o esquema do banco. Os services utilizam data para tratar os arquivos CSV e database para consultar e persistir os indicadores e consultar as credenciais administrativas. O script de carga inicial, em data, também grava em database.

### 2.5.2.3 Fluxos principais

A organização lógica pode ser compreendida a partir de dois fluxos principais.

No fluxo de consulta, o Visitante interage com a interface web e seleciona os critérios desejados. O Front-end envia uma requisição HTTP para a API, que valida os parâmetros e encaminha a operação para o serviço responsável. O serviço consulta os indicadores por meio dos repositórios da camada de persistência, retornando à API os registros correspondentes. A API transforma o resultado em JSON e o envia ao Front-end, que atualiza a visualização do mapa, tabela ou gráfico.

No fluxo de atualização, o Administrador realiza a autenticação, coordenada pelo AuthService, e, após ter o acesso autorizado, envia um arquivo CSV pela área administrativa. A API recebe o arquivo, o encaminha aos serviços responsáveis e o módulo de dados realiza a leitura, validação, limpeza e padronização utilizando Pandas. Após a validação, o serviço persiste os dados no PostgreSQL por meio do IndicadorRepository e o resultado da operação é retornado ao Administrador.

Essa divisão permite que a lógica de apresentação, as regras da aplicação, o processamento dos dados, a segurança e a persistência permaneçam isolados, facilitando a manutenção e a realização de testes.

**Tabela 5 — Tabela de Comunicação entre os Módulos**

| Origem → Destino | Forma de comunicação | Interface |
|---|---|---|
| frontend → api | Requisições HTTP feitas por js/api_client.js, com dados em JSON | Rotas HTTP de consulta de indicadores e de login |
| frontend → api (upload) | Envio do arquivo CSV por multipart/form-data, com autenticação HTTP Basic, feito por js/admin.js | Rota de upload em main.py |
| api → services | Importação de módulos e chamada de funções Python | Métodos de IndicadorService e ImportacaoService (indicador_service.py) e de AuthService (auth_service.py) |
| api → auth | Importação de módulos e chamada de funções Python | Métodos de PasswordHasher (security.py), instância também repassada ao AuthService |
| api → database | Importação de módulos e chamada de funções Python | Criação de IndicadorRepository e AdminRepository e chamada de init_db (database.py) |
| services → data | Importação de módulos e chamada de funções Python | Funções de leitura, tratamento e mapeamento em processamento_csv.py e mapeamento_indicadores.py |
| services → database | Importação de módulos e chamada de funções Python | Métodos de IndicadorRepository (indicador_repository.py) e AdminRepository (admin_repository.py) para consultar e persistir indicadores e consultar credenciais |
| data → database | Importação de módulos e chamadas de funções Python | Carga inicial (importar_csv.py): inicialização em database.py e persistência em lote via IndicadorRepository (indicador_repository.py) |

*Fonte: autoria própria.*

Em resumo, a comunicação entre o navegador e o servidor usa HTTP com JSON, e o CSV do upload segue por multipart/form-data. Dentro do back-end, os módulos Python se comunicam por importações e chamadas de função, sem protocolo de rede. Os dois fluxos principais são:

- **Consulta de indicadores:** frontend → api → services → database.
- **Atualização da base:** o administrador faz login (api → services → database, com a senha conferida pelo PasswordHasher, de auth) e envia o CSV, que passa por api → services; os services usam data para ler, validar e tratar o arquivo e database para gravar os dados.

**Figura 4 — Diagrama de pacotes**

![Diagrama de Pacotes](assets/diagrama-pacotes.png)

*Fonte: autoria própria.*

## 2.5.3 Visão estrutural

A visão estrutural apresenta os principais elementos internos do Brasil Hub e as relações entre eles, complementando a visão lógica apresentada anteriormente. Enquanto a visão lógica organiza os módulos por responsabilidade, a visão estrutural apresenta os componentes que participam diretamente da execução do sistema e as relações existentes entre eles.

Na camada de apresentação estão os componentes responsáveis pela interface web, incluindo o mapa interativo, os filtros, os recursos de acessibilidade e o painel administrativo. Esses componentes utilizam a API como única interface de comunicação com o Back-end.

Na camada de aplicação, o Controlador da API recebe as requisições, valida os parâmetros e encaminha as operações para os serviços responsáveis. O Processador de Dados utiliza Pandas para executar as etapas de leitura, validação, limpeza e padronização dos dados. O AuthService valida as credenciais, com o apoio do módulo de autenticação para verificar o hash da senha, e a API controla o acesso às rotas administrativas.

Na camada de persistência, o acesso ao banco de dados PostgreSQL é encapsulado pelas classes IndicadorRepository e AdminRepository, apoiadas pelas rotinas de conexão e inicialização de esquema definidas em database.py. A classe IndicadorRepository gerencia as consultas filtradas e as operações em lote de inserção e atualização dos indicadores socioeconômicos, enquanto a classe AdminRepository executa o armazenamento e a recuperação das credenciais administrativas protegidas por hash. Essa estrutura impede que as demais camadas da aplicação ou os atores externos acessem diretamente o banco de dados, reduzindo o acoplamento entre as regras de negócio e a tecnologia de persistência.

O diagrama de componentes apresenta as dependências entre os principais componentes de execução. O diagrama de classes apresenta os módulos, serviços e repositórios necessários para representar as responsabilidades estruturais do sistema, devendo manter a separação entre atores externos, componentes de aplicação e de persistência.

**Figura 5 — Diagrama de componentes**

![Diagrama de Componentes](assets/componentes.png)

*Fonte: autoria própria.*

**Figura 6 — Diagrama de Classes**

![Diagrama de Classes](assets/classes.png)

*Fonte: autoria própria.*
