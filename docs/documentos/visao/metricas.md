# 5. Métricas e Medições

## 5.1. GQM de medições

O acompanhamento das métricas será feito utilizando a estrutura Goal-Question-Metric (BASILI; CALDIERA; ROMBACH, 1994), em que um objetivo de medição (Goal) é desdobrado em perguntas (Questions) e cada pergunta é respondida por uma ou mais métricas (Metrics). O Quadro 12 define o objetivo de medição do projeto e relaciona as perguntas às métricas. As métricas são detalhadas nos Quadros 13 a 17: conclusão das issues planejadas (Quadro 13), proporção de defeitos (Quadro 14), saldo de débito técnico (Quadro 15), cobertura dos dados (Quadro 16) e tempo de resposta da consulta (Quadro 17). As duas últimas são métricas de negócio, ligadas à função do produto de entregar dados de IDHM completos e rápidos.

**Quadro 12 — Objetivo de medição (Goal) e estrutura GQM.**

| Atributo | Descrição |
|---|---|
| Analisar | o projeto de software |
| Com o propósito de | controlar |
| Com respeito ao | seu andamento, à qualidade técnica das entregas e à qualidade dos dados apresentados |
| Sob o ponto de vista da | equipe do projeto |
| No contexto do | Brasil Hub |
| Perguntas (Q) e métricas (M) | Q1: A equipe está concluindo o que foi planejado na Sprint? M1: conclusão das issues planejadas (Quadro 13). Q2: Qual a qualidade técnica das entregas? M2: proporção de defeitos (Quadro 14); M3: saldo de débito técnico (Quadro 15). Q3: Os dados apresentados estão completos e consistentes? M4: cobertura dos dados (Quadro 16). Q4: A consulta responde no tempo esperado? M5: tempo de resposta da consulta (Quadro 17). |

*Fonte: Autoria própria (2026).*

**Quadro 13 — Métrica 1: conclusão das issues planejadas.**

**Q1:** A equipe está concluindo o que foi planejado na sprint?

| Atributo | Descrição |
|---|---|
| Definição | Quantidades de issues planejadas para a sprint comparada às feitas ao final da sprint. |
| Cálculo | (Issues fechadas na sprint / issues planejadas na sprint) x 100. |
| Escala | Variação de 0-100% |
| Valor esperado | >90% |
| Análise | Comparar o realizado com o planejado no gráfico de burndown ao final de cada sprint. |
| Responsável/Frequência/Fonte | Scrum master, ao final de cada sprint, GitHub Projects (Kanban). |

*Fonte: Autoria própria (2026).*

**Quadro 14 — Métrica 2: proporção de defeitos.**

**Q2:** Qual a qualidade técnica das entregas?

| Atributo | Descrição |
|---|---|
| Definição | Quantidade de defeitos (bugs) reportados em relação às issues/funcionalidades entregues na Sprint. |
| Cálculo | (Nº de bugs reportados na sprint ÷ Nº de issues entregues na sprint) × 100. |
| Escala | Sem limite superior |
| Valor esperado | <10% |
| Análise | Comparar a densidade de defeitos entre sprints ao longo do projeto; tendência de queda indica melhoria na qualidade, enquanto picos apontam sprints com entregas mais instáveis. Pode-se cruzar com a taxa de conclusão (M1); sprints com alta taxa de conclusão e alta densidade de defeitos sugerem entregas apressadas. |
| Responsável/Frequência/Fonte | Equipe de desenvolvimento; ao final de cada sprint; GitHub Projects, a partir das issues com label `bug`. |

*Fonte: Autoria própria (2026).*

**Quadro 15 — Métrica 3: saldo de débito técnico.**

**Q2:** Qual a qualidade técnica das entregas?

| Atributo | Descrição |
|---|---|
| Definição | Quantidade de itens de débito técnico (refatorações pendentes e soluções provisórias) registrados na sprint, comparada à de itens resolvidos nela. |
| Cálculo | Nº de itens de débito técnico novos na sprint − Nº de itens resolvidos na sprint = saldo de débito técnico. |
| Escala | Contagem absoluta (saldo de itens) |
| Valor esperado | Saldo ≤ 0 por sprint |
| Análise | Comparar o saldo sprint a sprint; crescimento constante indica necessidade de priorizar refatoração na sprint seguinte. Pode-se cruzar com a taxa de conclusão (M1) — alta taxa de conclusão acompanhada de débito crescente sugere que o time está "empurrando" problemas para depois. |
| Responsável/Frequência/Fonte | Equipe de desenvolvimento (quem identifica e registra o débito técnico como issue); ao final de cada sprint; GitHub Projects, a partir das issues com label `tech-debt`. |

*Fonte: Autoria própria (2026).*

**Quadro 16 — Métrica 4: cobertura dos dados.**

**Q3:** Os dados apresentados estão completos e consistentes?

| Atributo | Descrição |
|---|---|
| Definição | Proporção de registros de IDHM (UF, ano e índice) carregados e aprovados na validação em relação ao total esperado. |
| Cálculo | (Registros válidos no PostgreSQL / registros esperados) x 100. O total esperado é 27 UFs x 16 anos x 4 índices (geral, longevidade, educação e renda) = 1.728 registros. |
| Escala | Variação de 0-100% |
| Valor esperado | 100% |
| Análise | Conferir a cada carga de dados. Valor abaixo de 100% indica UF, ano ou índice faltante, que deve virar uma issue de correção do tratamento dos dados. |
| Responsável/Frequência/Fonte | Desenvolvedores de back-end e infraestrutura (dados); a cada carga de dados e ao final de cada sprint; script de validação do tratamento e banco PostgreSQL. |

*Fonte: Autoria própria (2026).*

**Quadro 17 — Métrica 5: tempo de resposta da consulta.**

**Q4:** A consulta com filtros responde no tempo esperado?

| Atributo | Descrição |
|---|---|
| Definição | Tempo que a API leva para responder a uma requisição de filtro por estado e por dimensão do IDH (requisito B-05). |
| Cálculo | Tempo, em segundos, entre o envio da requisição e o recebimento da resposta completa, medido sobre o conjunto de teste definido e em condições iguais. |
| Escala | Segundos (valor contínuo) |
| Valor esperado | ≤ 3 segundos |
| Análise | Comparar as medições entre as sprints sobre a mesma base de teste; aumento indica necessidade de otimizar consultas ou índices do banco. |
| Responsável/Frequência/Fonte | Desenvolvedores de back-end; a cada sprint a partir da Sprint 3; caso de teste TC-06 (Quadro 18). |

*Fonte: Autoria própria (2026).*
