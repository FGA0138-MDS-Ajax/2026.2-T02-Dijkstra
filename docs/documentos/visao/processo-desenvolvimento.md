# 3. Processo de Desenvolvimento de Software

A equipe adotará uma integração da metodologia do Scrum com as práticas técnicas do Extreme Programming (XP). O fluxo de trabalho seguirá as seguintes etapas lógicas ao longo de Sprints de 7 dias:

- **Planejamento (Sprint Planning):** Reunião inicial para selecionar as Histórias de Usuário do Backlog do Produto, baseando-se na prioridade de negócio, e definir a Meta da Sprint e o Backlog da Sprint.
- **Execução e Sincronização (Daily Scrum):** Desenvolvimento focado utilizando Programação em Pares (Pair Programming) e a construção contínua de testes automatizados. O alinhamento do progresso será diário via comunicação assíncrona/síncrona.
- **Integração e Revisão de Código:** O código produzido passa por inspeção cruzada (Code Review) antes de ser integrado à base principal (Continuous Integration), garantindo a propriedade coletiva do código.
- **Definição de Pronto (Definition of Done):** uma história de usuário, ou issue do backlog, só é considerada pronta quando (i) atende aos critérios de aceitação definidos na história; (ii) possui testes unitários (Pytest no back-end e Jest no front-end) escritos e passando; (iii) os testes de integração aplicáveis, como a API e os filtros, passam; (iv) o pull request foi revisado por outro integrante e integrado à branch `develop`; (v) foi testada no ambiente de homologação gerado pelo pull request, com o caso de teste correspondente do Roteiro de Testes (Quadro 18) registrado como Aprovado e com evidência; e (vi) os defeitos encontrados foram corrigidos ou registrados como issues com a label "bug". A issue só é fechada no GitHub Projects quando atende a todos esses itens, de modo que a métrica de conclusão das issues planejadas (Quadro 13) mede trabalho realmente pronto e os testes fazem parte de cada Sprint.
- **Validação (Sprint Review):** Reunião para inspecionar o incremento de software funcionando. A validação dos critérios de aceitação será feita internamente pela equipe e, de forma periódica ou conforme disponibilidade, apresentada aos stakeholders (Monitor) para feedback.
- **Adaptação (Sprint Retrospective):** Sessão interna da equipe para inspecionar os processos e ferramentas, identificando e implementando melhorias para a próxima Sprint.
- **Rotação de Duplas e Propriedade Coletiva:** A equipe trabalhará sob a dinâmica de Programação em Pares (XP). Para equilibrar a curva de aprendizado com a necessidade de entregas contínuas, adotou-se o modelo de "Âncoras e Rotativos" para as Sprints iniciais (Sprint 3 e 4). Os âncoras permanecerão em suas áreas primárias de foco, enquanto os membros rotativos alternarão de frente (Back-end para Front-end, por exemplo). A partir da Sprint 5, os próprios âncoras iniciarão a rotação para outras áreas. Essa estratégia garante que, ao final do projeto, todos os membros tenham atuado em todas as camadas da aplicação, assegurando a real propriedade coletiva do código.

As responsabilidades seguem o Quadro 2, a comunicação segue o Quadro 4, e as métricas da Seção 5 são coletadas na Sprint Review. 

Ao final de cada Sprint, após a Review e a Retrospective, a branch `develop` é integrada à `main`, gerando uma release do incremento (Seção 6.1); a última, na Sprint 9, é a versão apresentada. Abaixo, na Figura 2, é apresentado o fluxo a ser seguido pela equipe.

**Figura 2 — Fluxo de trabalho de cada Sprint.**

![Fluxo de trabalho de cada Sprint: Planning, Daily, Integração e Code Review, Review e Retrospective](assets/fluxo-sprint.png)

*Fonte: Autoria própria (2026).*
