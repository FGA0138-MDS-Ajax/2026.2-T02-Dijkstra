# Sprint 10 — Finalização, Validação e Consolidação do Brasil Hub

## 1. Identificação

| Informação | Descrição |
|---|---|
| **Período** | 25/11/2026 a 01/12/2026 |
| **Objetivo** | Finalizar as pendências anteriores, formalizar o escopo das fontes de dados, validar a hospedagem, registrar defeitos e concluir a documentação e os testes do Brasil Hub. |
| **Situação da Sprint** | Concluída |
| **Issues Planejadas** | 5 issues (2 herdadas + 3 novas) |
| **Taxa de Conclusão** | 100% (5/5) |

---

## 2. Planejamento e Objetivos

A Sprint 10 foi organizada para concluir atividades que permaneceram pendentes na Sprint 9 e finalizar os ajustes necessários para a entrega do Brasil Hub.

As atividades incluem a conclusão dos testes de regressão e da revisão documental, a formalização do escopo de utilização de uma única fonte de dados, a validação da hospedagem e o registro dos defeitos encontrados durante a utilização do sistema.

A equipe também deverá garantir que a documentação corresponda à implementação atual e que a aplicação esteja preparada para a apresentação final.

---

## 3. Issues Planejadas e Situação Final

| Issue | Origem | Entrega Planejada | Área | Responsáveis | Situação |
|---|---|---|---|---|---|
| **S9-01** | Sprint 9 | Concluir os testes de regressão e a auditoria de segurança | Qualidade | Josef Wojtyla e Paulo Eduardo | Concluída ✅ |
| **S9-03** | Sprint 9 | Finalizar a revisão e a publicação da documentação no GitHub Pages | Documentação | Fabiana Reis, Felipe George e Ágatha Natasha | Concluída ✅ |
| **S10-01** | Sprint 10 | Formalizar a utilização de uma única fonte de dados e atualizar o Documento de Visão | Documentação / Escopo | Ágatha Natasha | Concluída ✅ |
| **S10-02** | Sprint 10 | Validar a hospedagem e o funcionamento do sistema na Vercel | Infraestrutura | Josef Wojtyla e Equipe | Concluída ✅ |
| **S10-03** | Sprint 10 | Identificar, registrar e documentar os defeitos encontrados no sistema | Qualidade | César Augusto e Eduardo Brito | Concluída ✅ |

---

## 4. Métricas da Sprint

| Métrica | Definição / Fórmula (GQM) | Meta | Resultado da Sprint | Análise do Resultado |
|---|---|:---:|:---:|---|
| **M1: Conclusão de Issues** | (Issues Concluídas ÷ Issues Planejadas) × 100 | > 90% | **100,0%** (5/5) | Meta superada; todas as 5 atividades planejadas (2 herdadas da Sprint 9 + 3 novas) foram entregues. |
| **M2: Proporção de Defeitos** | (Bugs Reportados ÷ Issues Entregues) × 100 | < 10% | **0,0%** (0/5) | Defeitos identificados na homologação (responsividade na página Sobre, sincronização de eventos no mapa e suporte a formatos/aliases CSV) foram corrigidos e retestados antes do encerramento. |
| **M3: Saldo de Débito Técnico** | Novos Débitos − Débitos Resolvidos | ≤ 0 | **−2** (0 − 2) | Quitação integral dos 2 débitos técnicos herdados da Sprint 9 (`S9-01` e `S9-03`), encerrando o projeto com saldo acumulado igual a zero. |

---

## 5. Testes e Garantia da Qualidade

A Sprint 10 concluiu a execução do roteiro de testes do Brasil Hub, consolidando os casos anteriormente pendentes e validando o funcionamento do ambiente hospedado.

| Atividade | Nível | Escopo | Situação |
|---|:---:|---|---|
| Testes automatizados e de integração | Unitário e Integração | 159 testes Pytest aprovados no back-end e validação da API | Concluída ✅ |
| Testes funcionais pela interface | Sistema | 142 execuções Playwright (Chromium, Firefox e WebKit) e casos TC-03, TC-04, TC-05, TC-09, TC-10, TC-11 e TC-12 (12/12 aprovados com 23 evidências visuais) | Concluída ✅ |
| Compatibilidade e responsividade | Sistema | TC-07 validado em 360px após correção na página Sobre | Concluída ✅ |
| Segurança administrativa | Integração | TC-08 aprovado (autenticação HTTP Basic e hash bcrypt) | Concluída ✅ |
| Validação da hospedagem | Sistema | Front-end, API e PostgreSQL/Supabase validados em produção na Vercel (HTTP 200) | Concluída ✅ |
| Correção e regressão de defeitos | Conforme o defeito | Correções de responsividade, sincronização do mapa e formatos/aliases CSV validadas | Concluída ✅ |

Os resultados foram registrados no roteiro de testes, acompanhados de evidências visuais, identificação do ambiente e ciclo de execução.

---

## 6. Retrospectiva, Dificuldades e Aprendizados

| Aspecto | Análise da Sprint |
|---|---|
| **O que funcionou bem** | Consolidação dos testes automatizados (159 Pytest e 142 execuções Playwright), aprovação integral dos 12 casos de sistema (`TC-01` a `TC-12`) com evidências visuais no GitHub Pages, ampliação do suporte de formatos/aliases de CSV no painel administrativo, revisão cruzada de coerência entre os Documentos de Visão e Arquitetura e validação do ambiente em produção na Vercel. |
| **Dificuldades e impedimentos** | Sobreposição com semana de provas finais e entregas de outras disciplinas (como EDA1 e Compiladores), exigindo reorganização da carga e foco nos dias finais da Sprint para sincronizar branches e consolidar a documentação. |
| **Plano de ação / Próximos passos** | Sincronizar a documentação final entre as branches `docs`, `developer` e `main`, validar o deploy final na Vercel e realizar a apresentação de encerramento do Brasil Hub. |