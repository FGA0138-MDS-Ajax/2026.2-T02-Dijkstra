# Testes e Garantia de Qualidade

Foi estruturada uma estratégia contínua de testes que acompanhou cada entrega desde as primeiras Sprints.

Esta página consolida o que testamos ao longo das **Sprints 1 a 10**, como executamos cada nível de verificação, o mapeamento completo dos casos de teste (**TC-01 a TC-12**) definidos no [Documento de Visão](../documentos/visao/testes.md) e as evidências registradas.

## Resumo da Suíte Automatizada (Homologação)

A verificação e validação do **Brasil Hub** totalizam **301 execuções automatizadas aprovadas** entre testes de back-end no GitHub Actions e testes E2E multi-navegador:

- **Back-end e API (Pytest — 159 testes):** Testes unitários e de integração cobrindo ingestão/higienização de CSV com Pandas, regras de negócio, repositório PostgreSQL, contratos REST, hash `bcrypt` e tempo de resposta (`B-05`).
- **Front-end e Sistema E2E (Playwright — 142 execuções aprovadas em Chromium, Firefox e WebKit, com 5 casos condicionais pulados):** Testes ponta a ponta em navegador real distribuídos em 6 arquivos de especificação:
  - `tests/test_front/acessibilidade.spec.js`
  - `tests/test_front/area-adm.spec.js`
  - `tests/test_front/erros.spec.js`
  - `tests/test_front/index.spec.js`
  - `tests/test_front/mapa.spec.js`
  - `tests/test_front/valores-oficiais.spec.js`

---

## 1. Arquitetura de Testes na Prática

Ao longo das entregas, dividimos nossa verificação de qualidade em três camadas complementares:

```
[ Testes Unitários ]       -> Validam regras isoladas (tratamento Pandas, ordenação e cálculos no Service)
        ↓
[ Testes de Integração ]   -> Validam contratos HTTP entre a API (FastAPI) e a camada de Persistência (PostgreSQL)
        ↓
[ Testes de Sistema ]      -> Validam a aplicação integrada pela interface web (Mapa, Filtros, Acessibilidade)
```

### Automação e Integração Contínua (CI)

No back-end, construímos uma suíte com **159 testes automatizados utilizando Pytest**, integrada ao **GitHub Actions**:

- A cada Pull Request aberto para a `developer` ou para a `main`, o pipeline de CI inicializa o ambiente isolado, instala as dependências e executa toda a suíte automatizada.
- Qualquer falha em teste unitário ou de integração bloqueia o merge, protegendo a branch principal contra regressões.

---

## 2. Escopo Coberto pela Suíte Automatizada

1. **Tratamento de Dados e Regras de Negócio (`tests/data/test_processamento_csv.py`):**
   - Padronização de siglas de UF, códigos IBGE (11 a 53) e validação das 4 dimensões (`idhm_geral`, `renda`, `educacao`, `longevidade`).
   - Preservação de valores ausentes como `None`/`null` (**RN-02**), garantindo que períodos sem medição jamais sejam convertidos em zero.
   - Rejeição controlada de arquivos vazios, corrompidos, com colunas ausentes ou codificação inválida.

2. **Segurança e Autenticação Administrativa (`tests/test_auth_service.py`):**
   - Verificação de senhas com hash `bcrypt` e salt dinâmico (**B-09 / TC-08**).
   - Garantia de que a senha em texto puro nunca é persistida e o `password_hash` nunca é exposto nas respostas da API.

3. **Consultas, Comparação e Desempenho da API (`tests/test_funcionalidade_api.py` e `tests/test_indicador_service.py`):**
   - Validação dos filtros combinados de estado, dimensão e período (**B-02 / TC-01 e TC-02**).
   - Verificação automatizada do requisito de desempenho **B-05 (TC-06)**: tempo de resposta inferior a 3 segundos medido com `time.perf_counter()`.
   - Regras de comparação entre duas UFs (**B-06 / TC-09**) e estruturação determinística para gráficos e tabelas (**B-10 / TC-10**).

4. **Upload Protegido e Transacionalidade (`tests/test_upload_indicadores.py`):**
   - Bloqueio de uploads sem credenciais válidas (`HTTP 401`) e garantia de atomicidade (**RN-05**): se uma linha do CSV for inválida, nenhuma alteração parcial é gravada no banco.

---

## 3. Matriz de Rastreabilidade e Resultados dos Casos de Teste (TC-01 a TC-12)

A tabela abaixo correlaciona cada caso de teste do Documento de Visão com sua situação atual, funções de teste automatizadas e evidências:

| Caso | Requisito | Nível | Como foi testado | Teste(s) responsável(is) / Evidência | Arquivo | Situação |
| :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| **TC-01** (Filtrar dados) | B-02 | Unitário | Automatizado | `test_filtros_sao_enviados_como_parametros()`<br>`test_consultar_repassa_filtros_ao_repositorio()`<br>`test_b05_filtros_validos()` | `tests/test_indicador_repository.py`<br>`tests/test_indicador_service.py` | **Aprovado ✅ (Ciclo 1)** |
| **TC-02** (API de filtros) | B-02 | Integração | Automatizado | `test_sucesso_busca_indicadores_via_http()`<br>`test_validacao_estado_vazio()`<br>`test_validacao_dimensao_invalida_ou_vazia()`<br>`test_validacao_periodo_limites_e_tipos_invalidos()` | `tests/test_funcionalidade_api.py` | **Aprovado ✅ (Ciclo 1)** |
| **TC-03** (Exibição no mapa) | B-01 | Sistema | Misto (Homologação + E2E) | Pintura coroplética das 27 UFs por faixa de IDHM e valores oficiais (1991, 2010 e 2024); suíte E2E `mapa.spec.js` e `valores-oficiais.spec.js`. Evidências em `docs/assets/testes/sistema/TC-03_*.png`. | `src/frontend/js/map.js`<br>`tests/test_front/mapa.spec.js`<br>`tests/test_front/valores-oficiais.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-04** (Acessibilidade) | B-03 | Sistema | Misto (Homologação + E2E) | Escala tipográfica (`A+`/`A-`), modo noturno, alto contraste, navegação por Tab e auditoria `axe-core` sem violações críticas (`acessibilidade.spec.js`). Evidências em `docs/assets/testes/sistema/TC-04_*.png`. | `src/frontend/js/theme.js`<br>`tests/test_front/acessibilidade.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-05** (Upload de CSV) | B-04 | Sistema / Integração | Misto (API + Homologação + E2E) | **API:** `test_upload_sem_autenticacao_retorna_401()`, `test_upload_valido_retorna_sucesso()`, `test_linha_invalida_nao_grava_linhas_validas()`<br>**UI/E2E:** Fluxo completo em `painel-adm.html` e `area-adm.spec.js`. Evidências em `TC-05_*.png`. | `tests/test_upload_indicadores.py`<br>`tests/test_front/area-adm.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-06** (Desempenho ≤ 3s) | B-05 | Integração | Automatizado | `test_b05_dados_corretos_e_desempenho()` (mediana `0,0055s` e máximo `0,0058s` para 50.000 registros). | `tests/test_funcionalidade_api.py` | **Aprovado ✅ (Ciclo 1)** |
| **TC-07** (Dispositivos/Telas) | B-08 | Sistema | Misto (Homologação + E2E) | **Ciclo 1 (Reprovado):** cabeçalho fixo sobrepunha conteúdo em `360px` (`TC-07_chrome_360px.png`, `TC-07_edge_360px.png`).<br>**Ciclo 2 (Aprovado pós-PR #99 e #105):** validado em `360×800`, `375px` e `1280px` no Chromium, Firefox e WebKit (`TC-07_ciclo2_360px.png`). | `src/frontend/css/style.css`<br>`tests/test_front/acessibilidade.spec.js` | **Aprovado ✅ (Ciclo 2)** |
| **TC-08** (Senha com hash) | B-09 | Unitário / Integração | Automatizado | **Ciclo 1 (Reprovado — Issue #82):** pendente leitura direta SQL.<br>**Ciclo 2 (Aprovado — 16/16):** `test_autenticacao_sucesso()`, `test_login_com_credenciais_validas()`, `test_senha_administrativa_nao_fica_legivel_no_banco()`. | `tests/test_auth_service.py`<br>`tests/test_funcionalidade_api.py` | **Aprovado ✅ (Ciclo 2)** |
| **TC-09** (Comparar UFs) | B-06 | Sistema / Integração | Misto (API + Homologação + E2E) | **API/Service:** `test_comparacao_com_sucesso_anos_diferentes()`, `test_integracao_comparar_estados_iguais_mesmo_ano()`<br>**UI/E2E:** DF × BA em 2021 (`TC-09_chrome_DF-BA_2021.png`) e `CT-FE-05` em `mapa.spec.js`. | `tests/test_indicador_service.py`<br>`tests/test_front/mapa.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-10** (Gráficos/Tabelas) | B-10 | Sistema / Integração | Misto (API + Homologação + E2E) | **API/Service:** `test_consultar_organizacao_dos_indicadores()`, `test_integracao_contrato_dados_para_tabela_e_grafico()`<br>**UI/E2E:** Coerência com nulos (`TC-10_*.png`) e `CT-FE-02` em `mapa.spec.js`. | `tests/test_indicador_service.py`<br>`tests/test_front/mapa.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-11** (Linha do tempo) | B-07 | Sistema / Unitário | Misto (API + Homologação + E2E) | **API/Service:** `test_consultar_historico_ordena_periodos_e_preserva_nulos()`<br>**UI/E2E:** Série `AM` (`longevidade`, 1991–2024, 16 períodos) em `mapa.spec.js` e `erros.spec.js`. Evidência: `TC-11_linha_tempo_AM_longevidade.png`. | `tests/test_indicador_service.py`<br>`tests/test_front/mapa.spec.js` | **Aprovado ✅ (Ciclo 1)** |
| **TC-12** (Exportação CSV) | B-11 | Sistema | Manual / Automatizado (Playwright) | Download real de `brasil-hub_df_2024.csv` via modal `#dialogo-exportar` (DF / 2024, 4 dimensões) conferido com os valores exibidos na tela. Evidência: `TC-12_painel_exportar_csv.png`. | `src/frontend/js/export.js`<br>`src/frontend/js/export_panel.js` | **Aprovado ✅ (Ciclo 1)** |

---

## 4. Evidências Visuais de Execução (Testes de Integração e Sistema)

Abaixo estão registradas as evidências visuais da integração entre o Mapa Interativo (Leaflet), os Filtros Dinâmicos e a API de Indicadores (**TC-01, TC-02 e TC-03 — Issue S4-03**):

| Cenário Validado | Evidência Capturada |
| :--- | :---: |
| **TI-01 — Carregamento inicial do Mapa Interativo e pintura das 27 UFs** | ![Evidência TI-01](../assets/testes/S4-03/TI-01.png) |
| **TI-02 — Filtragem dinâmica por Unidade Federativa e destaque territorial** | ![Evidência TI-02](../assets/testes/S4-03/TI-02.png) |
| **TI-03 — Filtragem por Dimensão do IDHM e atualização da legenda** | ![Evidência TI-03](../assets/testes/S4-03/TI-03.png) |
| **TI-04 — Tratamento visual de estado da API e resposta integrada** | ![Evidência TI-04](../assets/testes/S4-03/TI-04.png) |

### Evidências dos Testes de Sistema (TC-03 a TC-12)

| Caso / Cenário Validado | Evidência Capturada |
| :--- | :---: |
| **TC-03 — Mapa Interativo (IDHM Geral 2024 e Filtro Renda)** | ![TC-03 Mapa 2024](../assets/testes/sistema/TC-03_mapa_geral_2024.png)<br>![TC-03 Filtro Renda](../assets/testes/sistema/TC-03_mapa_renda.png) |
| **TC-04 — Acessibilidade (Modo Noturno e Alto Contraste)** | ![TC-04 Modo Noturno](../assets/testes/sistema/TC-04_modo_noturno.png)<br>![TC-04 Alto Contraste](../assets/testes/sistema/TC-04_contraste.png) |
| **TC-05 — Upload CSV Administrativo (Válido e Inválido)** | ![TC-05 Upload Válido](../assets/testes/sistema/TC-05_upload_valido.png)<br>![TC-05 Upload Inválido](../assets/testes/sistema/TC-05_upload_invalido.png) |
| **TC-07 — Responsividade `360px` (Ciclo 1 Reprovado → Ciclo 2 Aprovado)** | ![TC-07 Ciclo 1 Chrome](../assets/testes/sistema/TC-07_chrome_360px.png)<br>![TC-07 Ciclo 2 Aprovado](../assets/testes/sistema/TC-07_ciclo2_360px.png) |
| **TC-09 — Comparação Lado a Lado (DF × BA em 2021)** | ![TC-09 DF vs BA](../assets/testes/sistema/TC-09_chrome_DF-BA_2021.png) |
| **TC-10 — Coerência Gráfico/Tabela e Preservação de Nulos (DF 2021 e RR 1991)** | ![TC-10 DF 2021](../assets/testes/sistema/TC-10_chrome_DF_2021.png)<br>![TC-10 RR 1991 Sem Dados](../assets/testes/sistema/TC-10_chrome_RR_1991_sem-dados.png) |
| **TC-11 — Linha do Tempo Cronológica (AM Longevidade 1991–2024)** | ![TC-11 Linha do Tempo AM](../assets/testes/sistema/TC-11_linha_tempo_AM_longevidade.png) |
| **TC-12 — Exportação CSV Filtrada (DF 2024)** | ![TC-12 Exportação CSV](../assets/testes/sistema/TC-12_painel_exportar_csv.png) |

> **Registro completo dos ciclos (TC-01 a TC-12):** Os resultados realizados, reparos, histórico de ciclos (incluindo os Ciclos 1 e 2 de **TC-07** e **TC-08**), dados utilizados, commits, ambientes e responsáveis de todos os 12 casos estão documentados na Seção 6.2 de [Testes de Software (Documento de Visão)](../documentos/visao/testes.md), com todas as 23 capturas disponíveis em `docs/assets/testes/sistema/`.

---

## 5. Como Executar a Suíte de Testes Localmente

1. Suba o serviço da aplicação e popule a base inicial com Docker Compose:
   ```bash
   docker compose up -d --build
   docker compose exec backend python -m src.data.importar_csv
   ```

2. Execute a suíte completa de Back-end e API (Pytest — 159 testes):
   ```bash
   python -m pytest -v
   ```

3. Execute a suíte completa de Front-end / Sistema E2E (Playwright — Chromium, Firefox e WebKit):
   ```bash
   npm ci
   npx playwright install
   npx playwright test
   ```

   Para rodar apenas em um navegador (ex.: Chromium) ou em Linux via container oficial do Playwright:
   ```bash
   npx playwright test --project=chromium

   # Alternativa em Linux (Ubuntu/Debian) usando Docker:
   sudo docker run --rm --network host -v $(pwd):/work -w /work mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test
   ```
