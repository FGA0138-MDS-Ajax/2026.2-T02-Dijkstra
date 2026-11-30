# 2.6 Visão de Implantação

O Brasil Hub é implantado em uma infraestrutura de computação em nuvem utilizando a Vercel (VERCEL, 2026) como plataforma de hospedagem da aplicação web e da API. A Vercel atua na disponibilização do Front-end (arquivos estáticos servidos via rede de distribuição de conteúdo — CDN) e na execução do Back-end Python por meio de Functions, processando sob demanda as requisições direcionadas à API REST.

A camada de persistência em produção utiliza o banco de dados relacional PostgreSQL, hospedado como um serviço gerenciado em nuvem (DBaaS) independente da infraestrutura efêmera da Vercel. O Back-end em Python comunica-se diretamente com o servidor PostgreSQL via rede (TCP/IP), garantindo armazenamento durável e transacional para os dados socioeconômicos tratados e as credenciais administrativas protegidas por hash. Dessa forma, as atualizações realizadas pelo Administrador permanecem persistidas permanentemente entre as execuções serverless das Functions.

Durante o ciclo de desenvolvimento e homologação, o ambiente local do projeto é padronizado por meio de contêineres Docker (DOCKER, 2026). O arquivo compose.yaml orquestra a instância local do PostgreSQL, o back-end em Python, com as dependências do FastAPI e do Pandas, e o front-end (nginx). Os testes automatizados executados no GitHub Actions não utilizam esse arquivo, mas usam as mesmas versões principais do Python (3.12) e do PostgreSQL (17), reduzindo inconsistências decorrentes de variações entre os ambientes.

O fluxo de entrega contínua obedece à política de branches descrita no Documento de Visão e Projeto (GRUPO DIJKSTRA, 2026):

1. As implementações são desenvolvidas em branches específicas de funcionalidade (*feature/*);
2. Mediante abertura de Pull Request e aprovação por revisão de pares, os códigos são integrados à branch de integração *developer*;
3. Ao término de cada Sprint e consolidação das entregas de valor, a branch *developer* é promovida para a branch *main*, na qual as entregas são formalizadas com tags semânticas de versão, como a v1.0.0. Os testes do back-end são executados automaticamente pelo GitHub Actions em pushes e Pull Requests para as branches main e developer. A documentação técnica (MkDocs) é publicada no GitHub Pages a cada push na branch docs, e a aplicação é hospedada na Vercel.

A disposição física dos nós de computação, serviços em nuvem e canais de comunicação entre as camadas está esquematizada na **Figura 7**, que apresenta o diagrama de implantação do sistema.

**Figura 7 — Diagrama de Implantação**

![Diagrama de Implantação](assets/implantação.png)

*Fonte: autoria própria.*

## 2.7 Restrições adicionais

Além das metas e restrições apresentadas na Seção 2.4, o sistema possui restrições relacionadas à segurança, usabilidade, compatibilidade, portabilidade, manutenção e recuperação dos dados.

Quanto à segurança, a área administrativa deverá ser acessível somente após autenticação. O perfil Visitante não possuirá permissão para realizar alterações nos dados. O Administrador possuirá permissão adicional para enviar arquivos CSV e atualizar a base. As credenciais administrativas não deverão ser armazenadas em texto simples, devendo permanecer protegidas por mecanismo de hash.

Quanto à integridade dos dados, arquivos enviados pelo Administrador deverão passar pelas etapas de validação, tratamento e padronização antes de serem persistidos. Arquivos que não atendam ao formato esperado, como nome, colunas e identificação das Unidades da Federação, deverão ser rejeitados. Já os valores ausentes ou fora do intervalo de 0 a 1 deverão ser gravados como nulos, evitando que valores inválidos sejam utilizados pelo dashboard.

Quanto à usabilidade e acessibilidade, a interface deverá disponibilizar os recursos de ajuste de tamanho de fonte, modo noturno e alto contraste definidos no requisito B-03. Esses recursos não deverão impedir o acesso às informações ou aos controles essenciais da aplicação.

Quanto à compatibilidade, a aplicação deverá permanecer utilizável em telas a partir de 360 pixels de largura e nos navegadores Chrome, Firefox e Edge, conforme o requisito B-08.

Quanto à portabilidade, o ambiente de desenvolvimento deverá ser reproduzível por meio de Docker, permitindo a configuração uniforme das dependências e reduzindo diferenças entre os ambientes utilizados pelos integrantes.

Quanto à manutenibilidade, a separação entre Front-end, API, serviços, autenticação, processamento de dados e persistência deverá ser preservada. Alterações em uma camada deverão causar o mínimo possível de impacto nas demais, respeitando as interfaces estabelecidas pela arquitetura.

Quanto à recuperação dos dados, conforme o plano de riscos do Documento de Visão, a equipe deverá realizar semanalmente o backup do banco de dados, permitindo restaurá-lo a partir da última cópia salva em caso de problema.
