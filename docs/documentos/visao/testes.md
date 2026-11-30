# 6. Testes de Software

## 6.1. Estratégia de testes

O objetivo destes testes é verificar de forma repetível se o software Brasil Hub filtra, processa e apresenta corretamente os dados socioeconômicos definidos no backlog, incluindo valores, localidade, período, fonte e estado de ausência do dado. Também verifica os requisitos de acessibilidade, responsividade, desempenho e segurança previstos para o produto. Os testes serão ligados aos requisitos do backlog e executados antes da entrega de cada incremento.

Serão usados três níveis de teste:

- **Unitário:** verifica uma função isolada, como a limpeza ou validação dos dados. No back-end, pode ser feito com Pytest e dados de teste preparados pela equipe.
- **Integração:** verifica se partes do sistema funcionam juntas, como a API FastAPI e o código que aplica os filtros.
- **Sistema:** verifica o Brasil Hub em funcionamento, pela interface. Inclui testar filtros, mapas, acessibilidade e outros recursos previstos para a versão. (IEEE COMPUTER SOCIETY, 2024).

Os testes funcionais verificam se cada recurso faz o que foi pedido. Os testes não funcionais verificam aspectos como desempenho, segurança e funcionamento em diferentes tamanhos de tela e navegadores.

Os testes unitários e de integração devem ser executados durante o desenvolvimento. Antes de cada entrega, a equipe deve testar a versão completa em um ambiente de homologação, separado da versão usada pelo público. Cada registro deve informar a versão ou commit, o ambiente, a data, quem testou e os dados utilizados.

O resultado será aprovado quando o que aconteceu corresponder ao resultado esperado e houver evidência. Será reprovado quando houver diferença; nesse caso, a equipe registra o defeito, corrige o sistema e executa o teste novamente, anotando cada tentativa. Será bloqueado se não puder ser executado por falta de ambiente ou dado. Se ainda não foi realizado, deve constar como não executado — não como aprovado.

O código segue a política de branches: a branch `develop` guarda a versão estável e só recebe alterações por pull request revisado; o trabalho é feito em branches nomeadas `feature/B-XX-nome`, e os commits seguem o padrão Conventional Commits (`feat`, `fix`, `docs`, `test`). Cada pull request gera um ambiente de homologação para os testes; a branch `main` é atualizada a partir da `develop` ao final de cada Sprint.

## 6.2. Roteiro de teste

Os casos TC-01 a TC-08 cobrem os itens classificados como MUST no backlog atual. Os casos TC-09 a TC-12 correspondem a itens SHOULD/COULD: TC-09 e TC-10 foram executados na S8-04, e TC-11 e TC-12 (B-07 e B-11, implementados na Sprint 8) foram executados na Sprint 10. “Resultado realizado” permanece não executado até que a equipe realize e registre cada teste.

### Regras para preencher “Resultado realizado”, “Reparo” e “Ciclo”

1. Antes de executar: deixe “Resultado realizado” como **Não executado**, “Reparo” como **Nenhum** e “Ciclo” como **0**. Zero significa que o caso ainda não foi testado.
2. Na primeira execução: assim que rodar o teste, registre o que aconteceu em “Resultado realizado” e mude “Ciclo” de 0 para 1 — mesmo que o teste passe. Anote a evidência, como log, captura de tela ou arquivo. Se passou, escreva **Aprovado**; se não passou, escreva **Reprovado** e descreva a diferença em relação ao esperado.
3. Se reprovou: registre o defeito em “Reparo” (ou o número/link da issue) e corrija-o. Não apague o resultado da primeira tentativa: mantenha-o no histórico de execução.
4. A cada nova execução do mesmo teste após uma correção: aumente o ciclo em 1. Por exemplo: primeira execução = ciclo 1 (reprovado); depois do reparo, primeira repetição = ciclo 2 (aprovado). Registre o novo resultado e evidências. Se houver outra falha e outro reteste, continue: ciclo 3, ciclo 4 etc.
5. Se passar de primeira: registre **Aprovado** e ciclo 1; não é preciso fazer outro ciclo, a menos que uma mudança posterior no sistema exija testar novamente.
6. Se não puder executar: marque **Bloqueado**, informe o motivo e mantenha o ciclo em 0, pois nenhuma execução ocorreu. Bloqueado não significa aprovado.

Para garantir o atendimento pleno aos requisitos do Backlog, o Quadro 18 apresenta o roteiro formal de casos de teste, englobando validações de nível unitário, de integração e de sistema. O tipo (funcional ou não funcional) de cada caso é o do requisito associado no Quadro 11.

**Quadro 18 — Roteiro de testes.**  
**Sistema:** Brasil HUB — Roteiro de testes.

### TC-01 — Filtrar dados por indicador e localidade

- **Backlog:** B-02
- **Nível:** Unitário
- **Objetivo:** Verificar se a lógica de filtro retorna somente os registros selecionados.
- **Pré-condição:** Função de filtro implementada; fixture pequena com pelo menos duas UFs, mais de um indicador e resultados esperados definidos.
- **Resultado esperado:** Para cada combinação de localidade/indicador, a função retorna exatamente os registros da fixture que atendem aos filtros; limpar filtros devolve o conjunto previsto. Valores ausentes não são tratados como zero. Rejeitar se houver registro extra, faltante ou valor alterado.
- **Resultado realizado:** 
- - Ciclo 1 – Aprovado. 7 passed (python -m pytest tests/test_indicador_service.py -k consultar -v).
```bash
============================= test session starts ==============================
platform linux -- Python 3.13.18, pytest-9.2.0, pluggy-1.7.0 -- /tmp/claude-0/-home-claude/4c38308b-c92f-5f8c-99ff-0698480414e2/scratchpad/venv/bin/python
rootdir: /home/claude/fga0138-mds-ajax/2026.2-t02-dijkstra
plugins: anyio-4.16.0
collecting ... collected 24 items / 17 deselected / 7 selected
tests/test_indicador_service.py::test_consultar_repassa_filtros_ao_repositorio PASSED [ 14%]
tests/test_indicador_service.py::test_consultar_organizacao_dos_indicadores PASSED [ 28%]
tests/test_indicador_service.py::test_consultar_organizacao_multiplos_periodos_e_estados PASSED [ 42%]
tests/test_indicador_service.py::test_consultar_preservacao_de_valores_e_periodos PASSED [ 57%]
tests/test_indicador_service.py::test_consultar_tratamento_valores_ausentes_e_zero PASSED [ 71%]
tests/test_indicador_service.py::test_consultar_com_dados_conhecidos_de_teste PASSED [ 85%]
tests/test_indicador_service.py::test_consultar_sem_resultados_retorna_lista_vazia PASSED [100%]
======================= 7 passed, 17 deselected in 0.55s =======================

```
- **Reparo:** Nenhum
- **Ciclo:** 1

### TC-02 — Consultar filtros pela API

- **Backlog:** B-02
- **Nível:** Integração
- **Objetivo:** Verificar a integração entre parâmetro enviado e resultado do endpoint FastAPI.
- **Pré-condição:** Endpoint e filtros implementados; fixture carregada; cliente de teste configurado; parâmetros válidos e inválidos definidos.
- **Resultado esperado:** Requisição válida retorna status e estrutura esperados e somente os registros filtrados. Parâmetro inválido gera erro controlado conforme a API, sem retornar resultado enganoso. Rejeitar se resposta, registros ou tratamento de erro divergirem do esperado.
- **Resultado realizado:**
- - Ciclo 1 – Aprovado. 58 passed. (python -m pytest tests/test_funcionalidade_api.py -v -k "integracao_consulta or integracao_preservacao or integracao_contrato or filtros_validos or sem_resultados or parametros_invalidos or validacao_ or filtros_combinados or sucesso_busca or estrutura_exata or parametro_desconhecido or todas_as_dimensoes or periodo_nos_limites or requisicao_sem_parametros")
```bash
============================= test session starts ==============================
platform linux -- Python 3.13.18, pytest-9.2.0, pluggy-1.7.0 -- /tmp/claude-0/-home-claude/4c38308b-c92f-5f8c-99ff-0698480414e2/scratchpad/venv/bin/python
rootdir: /home/claude/fga0138-mds-ajax/2026.2-t02-dijkstra
plugins: anyio-4.16.0
collecting ... collected 96 items / 38 deselected / 58 selected
tests/test_funcionalidade_api.py::test_validacao_estado_vazio PASSED     [  1%]
tests/test_funcionalidade_api.py::test_validacao_dimensao_invalida_ou_vazia PASSED [  3%]
tests/test_funcionalidade_api.py::test_validacao_periodo_nao_inteiro PASSED [  5%]
tests/test_funcionalidade_api.py::test_validacao_periodo_maior PASSED    [  6%]
tests/test_funcionalidade_api.py::test_validacao_multiplos_erros_estado_e_periodo PASSED [  8%]
tests/test_funcionalidade_api.py::test_validacao_estado_minusculo_rejeitado PASSED [ 10%]
tests/test_funcionalidade_api.py::test_requisicao_sem_parametros_retorna_200 PASSED [ 12%]
tests/test_funcionalidade_api.py::test_sucesso_busca_indicadores_via_http PASSED [ 13%]
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=AC-filtros0] PASSED [ 15%]
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=SP&dimensao=idhm_geral-filtros1] PASSED [ 17%]
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=DF&periodo=2010-filtros2] PASSED [ 18%]
tests/test_funcionalidade_api.py::test_b05_filtros_validos[dimensao=educacao&periodo=2000-filtros3] PASSED [ 20%]
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=AC&dimensao=educacao&periodo=1991-filtros4] PASSED [ 22%]
tests/test_funcionalidade_api.py::test_b05_consulta_sem_resultados[estado=AC&dimensao=educacao&periodo=2026] PASSED [ 24%]
tests/test_funcionalidade_api.py::test_b05_consulta_sem_resultados[estado=AC&periodo=1995] PASSED [ 25%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=] PASSED [ 27%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=sp] PASSED [ 29%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=CA] PASSED [ 31%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[dimensao=] PASSED [ 32%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=ab] PASSED [ 34%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=2029] PASSED [ 36%]
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=1850] PASSED [ 37%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[A] PASSED [ 39%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[ACX] PASSED [ 41%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[XX] PASSED [ 43%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[ac] PASSED [ 44%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[Ac] PASSED [ 46%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[ AC] PASSED [ 48%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[AC ] PASSED [ 50%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[12] PASSED [ 51%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[A C] PASSED [ 53%]
tests/test_funcionalidade_api.py::test_validacao_estado_formatos_invalidos[BR] PASSED [ 55%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[1990-greater_than_equal] PASSED [ 56%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[2027-less_than_equal] PASSED [ 58%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[0-greater_than_equal] PASSED [ 60%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[-1991-greater_than_equal] PASSED [ 62%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[1991.5-int_parsing] PASSED [ 63%]
tests/test_funcionalidade_api.py::test_validacao_periodo_limites_e_tipos_invalidos[abc-int_parsing] PASSED [ 65%]
tests/test_funcionalidade_api.py::test_indicadores_parametro_desconhecido_e_ignorado PASSED [ 67%]
tests/test_funcionalidade_api.py::test_indicadores_sem_resultados_retorna_lista_vazia[estado=RR] PASSED [ 68%]
tests/test_funcionalidade_api.py::test_indicadores_sem_resultados_retorna_lista_vazia[estado=AC&dimensao=educacao&periodo=2026] PASSED [ 70%]
tests/test_funcionalidade_api.py::test_estrutura_exata_da_resposta_indicadores PASSED [ 72%]
tests/test_funcionalidade_api.py::test_periodo_nos_limites_e_aceito[1991] PASSED [ 74%]
tests/test_funcionalidade_api.py::test_periodo_nos_limites_e_aceito[2026] PASSED [ 75%]
tests/test_funcionalidade_api.py::test_todas_as_dimensoes_validas_sao_aceitas[idhm_geral] PASSED [ 77%]
tests/test_funcionalidade_api.py::test_todas_as_dimensoes_validas_sao_aceitas[educacao] PASSED [ 79%]
tests/test_funcionalidade_api.py::test_todas_as_dimensoes_validas_sao_aceitas[longevidade] PASSED [ 81%]
tests/test_funcionalidade_api.py::test_todas_as_dimensoes_validas_sao_aceitas[renda] PASSED [ 82%]
tests/test_funcionalidade_api.py::test_filtros_combinados_chegam_ao_servico_com_tipos_corretos PASSED [ 84%]
tests/test_funcionalidade_api.py::test_integracao_consulta_estrutura_tabela_e_grafico PASSED [ 86%]
tests/test_funcionalidade_api.py::test_integracao_consulta_filtros_disponiveis[estado=SP-4-dimensoes_esperadas0] PASSED [ 87%]
tests/test_funcionalidade_api.py::test_integracao_consulta_filtros_disponiveis[dimensao=renda-2-dimensoes_esperadas1] PASSED [ 89%]
tests/test_funcionalidade_api.py::test_integracao_consulta_filtros_disponiveis[periodo=2021-4-dimensoes_esperadas2] PASSED [ 91%]
tests/test_funcionalidade_api.py::test_integracao_consulta_filtros_disponiveis[estado=SP&periodo=2021-4-dimensoes_esperadas3] PASSED [ 93%]
tests/test_funcionalidade_api.py::test_integracao_consulta_filtros_disponiveis[estado=SP&dimensao=renda&periodo=2021-1-dimensoes_esperadas4] PASSED [ 94%]
tests/test_funcionalidade_api.py::test_integracao_preservacao_valores_ausentes_e_zero PASSED [ 96%]
tests/test_funcionalidade_api.py::test_integracao_consulta_sem_resultados_retorna_200_lista_vazia PASSED [ 98%]
tests/test_funcionalidade_api.py::test_integracao_contrato_dados_para_tabela_e_grafico PASSED [100%]
=============================== warnings summary ===============================
../../../../tmp/claude-0/-home-claude/4c38308b-c92f-5f8c-99ff-0698480414e2/scratchpad/venv/lib/python3.13/site-packages/fastapi/testclient.py:1
  /tmp/claude-0/-home-claude/4c38308b-c92f-5f8c-99ff-0698480414e2/scratchpad/venv/lib/python3.13/site-packages/fastapi/testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa
-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
================= 58 passed, 38 deselected, 1 warning in 1.04s =================

```
- **Reparo:** Nenhum
- **Ciclo:** 1

### TC-03 — Exibir corretamente os dados no mapa

- **Backlog:** B-01
- **Nível:** Sistema
- **Objetivo:** Verificar a associação entre indicador, valor e UF, incluindo legenda.
- **Pré-condição:** Mapa Leaflet disponível; camada geográfica e fixture com códigos de UF e valores conhecidos; legenda/escala definidas.
- **Resultado esperado:** Cada valor aparece na UF correta e corresponde à faixa indicada na legenda. A seleção ou tooltip mostra indicador, período e unidade previstos. Rejeitar se valor/UF/legenda estiverem incorretos ou se informação essencial estiver ausente.
- **Resultado realizado:** Aprovado. O mapa exibe cada UF com a cor da faixa correspondente na legenda, e o popup mostra o nome da UF, o ano e os valores das quatro dimensões. Os valores do Distrito Federal conferem com os CSVs: 2024 (geral 0,866; educação 0,851; longevidade 0,913; renda 0,837), 2010 (0,824; 0,742; 0,873; 0,863) e 1991 (0,616; 0,419; 0,731; 0,762). O DF aparece em “Muito alto” em 2024 e 2010 (≥ 0,800) e em “Médio” em 1991 (0,616). Ao trocar o ano, as cores do mapa e os valores do popup mudam de forma coerente: em 1991 o mapa fica quase todo em “Muito baixo”, e em 2024 quase todo em “Alto” e “Muito alto”. O filtro de dimensão “renda” mostra apenas esse indicador no popup (DF 2024 = 0,837).
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 18/11/2026
- **Versão/Commit:** `1846655`
- **Ambiente:** Local (WSL + Docker Compose, nginx em :3000), Chrome e Edge
- **Responsável:** Lucas
- **Dados utilizados:** fixture TESTE (seed 42; IDHM; 27 UFs; 1991, 2010 e 2024)
- **Evidências visuais:**

| Cenário | Captura | Cenário | Captura |
|---|---|---|---|
| **Mapa Geral (1991)** | ![Mapa Geral 1991](../../assets/testes/sistema/TC-03_mapa_geral_1991.png) | **Mapa Geral (2010)** | ![Mapa Geral 2010](../../assets/testes/sistema/TC-03_mapa_geral_2010.png) |
| **Mapa Geral (2024)** | ![Mapa Geral 2024](../../assets/testes/sistema/TC-03_mapa_geral_2024.png) | **Filtro Renda** | ![Filtro Renda](../../assets/testes/sistema/TC-03_mapa_renda.png) |


### TC-04 — Usar as opções de acessibilidade

- **Backlog:** B-03
- **Nível:** Sistema
- **Objetivo:** Verificar tamanho de fonte, modo noturno e alto contraste previstos no requisito.
- **Pré-condição:** Opções implementadas; versão de homologação disponível; checklist simples de verificação aprovado pelo grupo.
- **Resultado esperado:** Cada opção altera a apresentação conforme sua função sem ocultar filtros, mapa, legenda ou valores. Controles essenciais permanecem localizáveis e utilizáveis. Rejeitar se um recurso não funcionar ou tornar informação/controle essencial ilegível ou inacessível.
- **Resultado realizado:** Aprovado. O tamanho da fonte tem três níveis (padrão, grande e extra grande): o botão A− fica desabilitado no padrão e o A+ no nível máximo, e o cabeçalho, o mapa, o popup e a legenda continuam visíveis e legíveis nos três. O modo noturno aplica fundo escuro, e o popup, os seletores e a legenda continuam legíveis. O alto contraste aplica fundo preto com texto amarelo/branco e links sublinhados, e o popup e a legenda permanecem legíveis. Na navegação por teclado, o foco aparece com contorno laranja visível no botão do tema. Em nenhuma opção filtros, mapa, legenda ou valores ficaram ocultos.
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 18/11/2026
- **Versão/Commit:** `1846655`
- **Ambiente:** Local (WSL + Docker Compose, nginx em :3000), Chrome e Edge
- **Responsável:** Lucas
- **Dados utilizados:** fixture TESTE (seed 42; IDHM; 27 UFs; 1991, 2010 e 2024)
- **Evidências visuais:**

| Cenário | Captura | Cenário | Captura |
|---|---|---|---|
| **Fonte Padrão** | ![Fonte Padrão](../../assets/testes/sistema/TC-04_fonte_padrao.png) | **Fonte Grande** | ![Fonte Grande](../../assets/testes/sistema/TC-04_fonte_grande.png) |
| **Fonte Extra Grande** | ![Fonte Extra Grande](../../assets/testes/sistema/TC-04_fonte_extra_grande.png) | **Modo Noturno** | ![Modo Noturno](../../assets/testes/sistema/TC-04_modo_noturno.png) |
| **Alto Contraste** | ![Alto Contraste](../../assets/testes/sistema/TC-04_contraste.png) | **Foco por Teclado** | ![Foco por Teclado](../../assets/testes/sistema/TC-04_foco_teclado.png) |


### TC-05 — Permitir upload de arquivo CSV somente ao administrador

- **Backlog:** B-04
- **Nível:** Sistema
- **Objetivo:** Verificar autenticação, autorização e upload de arquivo válido.
- **Pré-condição:** Arquivos CSV válido e inválido preparados.
- **Resultado esperado:** Administrador autenticado envia CSV válido e a base é atualizada com os registros corretos. Visitante não acessa a função. Arquivo inválido é rejeitado com mensagem clara.
- **Resultado realizado:** Aprovado. O administrador autenticado acessa o painel e envia o idhm_geral_uf.csv modificado (Acre 2024 alterado de 0,754 para 0,999); o painel exibe “Dados atualizados” e “atualização concluída”. Em seguida o mapa passa a mostrar o Acre 2024 com idhm_geral = 0,999, o que confirma a gravação na base. O arquivo inválido (invalido_colunas.csv) é rejeitado com a mensagem definida.
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 18/11/2026
- **Versão/Commit:** `1846655`
- **Ambiente:** Local (WSL + Docker Compose, nginx em :3000), Chrome e Edge
- **Responsável:** Lucas
- **Dados utilizados:** fixture TESTE (seed 42; IDHM; 27 UFs; 1991, 2010 e 2024)
- **Evidências visuais:**

| Cenário | Captura | Cenário | Captura |
|---|---|---|---|
| **Login Administrativo** | ![Login Admin](../../assets/testes/sistema/TC-05_login_admin.png) | **Upload Válido** | ![Upload Válido](../../assets/testes/sistema/TC-05_upload_valido.png) |
| **Base Atualizada** | ![Base Atualizada](../../assets/testes/sistema/TC-05_base_valida.png) | **Upload Inválido Rejeitado** | ![Upload Inválido](../../assets/testes/sistema/TC-05_upload_invalido.png) |


### TC-06 — Responder à consulta de filtro em até 3 segundos

- **Backlog:** B-05
- **Nível:** Integração
- **Objetivo:** Verificar o limite de desempenho declarado no backlog.
- **Pré-condição:** Endpoint de filtro implementado; ambiente, commit, tamanho da base de teste e condições da medição registrados; ponto inicial e final da medição definido.
- **Resultado esperado:** Para uma requisição de filtro com o conjunto de teste definido, o tempo de resposta da API é ≤ 3 segundos. Registrar as medições em condições iguais. Rejeitar se o limite for ultrapassado ou se a resposta rápida contiver dados incorretos.
- **Resultado realizado:**
- - Ciclo 1 – Aprovado. 15/15 casos aprovados (pytest -k "test_b05" -s -v).
```bash
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_b05" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 153 items / 138 deselected / 15 selected

tests/test_funcionalidade_api.py::test_b05_dados_corretos_e_desempenho
[B-05] commit=df2fc41 registros=50000 mediana=0.0055s max=0.0058s limite=3.0s
| Commit | Ambiente | Registros | Operação | Mediana | Máximo | Esperado | Obtido |
|---|---|---|---|---|---|---|---|
| df2fc41 | Linux 7.3.4-arch1-2 / Python 3.14.10 | 50000 | `GET /api/indicadores?estado=AC&dimensao=educacao&periodo=1991` | 0.0055s | 0.0058s | 310 registros, <= 3.0s | 310 registros, 0.0058s |
PASSED
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=AC-filtros0] PASSED
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=SP&dimensao=idhm_geral-filtros1] PASSED
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=DF&periodo=2010-filtros2] PASSED
tests/test_funcionalidade_api.py::test_b05_filtros_validos[dimensao=educacao&periodo=2000-filtros3] PASSED
tests/test_funcionalidade_api.py::test_b05_filtros_validos[estado=AC&dimensao=educacao&periodo=1991-filtros4] PASSED
tests/test_funcionalidade_api.py::test_b05_consulta_sem_resultados[estado=AC&dimensao=educacao&periodo=2026] PASSED
tests/test_funcionalidade_api.py::test_b05_consulta_sem_resultados[estado=AC&periodo=1995] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=sp] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[estado=CA] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[dimensao=] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=ab] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=2029] PASSED
tests/test_funcionalidade_api.py::test_b05_parametros_invalidos_retornam_422_sem_consultar[periodo=1850] PASSED

============================================================= warnings summary ==============================================================
.venv/lib/python3.14/site-packages/fastapi/testclient.py:1
  /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/lib/python3.14/site-packages/fastapi/testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
=============================================== 15 passed, 138 deselected, 1 warning in 0.87s ===============================================

```
- **Reparo:** Nenhum
- **Ciclo:** 1

### TC-07 — Usar o dashboard em navegadores e telas suportadas

- **Backlog:** B-08
- **Nível:** Sistema
- **Objetivo:** Verificar Chrome, Firefox e Edge a partir de 360 px.
- **Pré-condição:** Versão de homologação publicada; Chrome, Firefox e Edge disponíveis; viewport de 360 px e uma largura maior definidos.
- **Resultado esperado:** Em cada navegador e largura, mapa, filtros, textos e controles não ficam sobrepostos ou cortados; funções MUST permanecem utilizáveis. Rejeitar se conteúdo/controle essencial ficar inacessível ou quebrado.
- **Resultado realizado:**
- - Ciclo 1 – Reprovado. Em 360 px, no Chrome e no Edge (nos temas claro, escuro e alto contraste), o cabeçalho fixo ocupa cerca de 38% da altura da tela, cobre o topo do popup do estado, o botão "Limpar Comparação" fica atrás dele e o rótulo "São Paulo" é cortado na borda direita. Esperado: nada sobreposto ou cortado. (`18/11/2026`, commit `1846655`, Local WSL + Docker Compose, responsável: Felipe)
- - Ciclo 2 – Aprovado. Retestado em `360×800` no Chromium e no Firefox (rotas `/mapa.html` e `/sobre.html`), além da suíte automatizada completa em `375px` e `1280px` no Chromium, Firefox e WebKit (`142 passed, 5 skipped, 0 failed` em `npx playwright test`). O cabeçalho passou a se comportar com `position: static` no mobile, eliminando qualquer sobreposição sobre o popup/controles, e todas as medições resultaram em `scrollWidth = 360` (`<= clientWidth = 360`), sem cortes nem rolagem horizontal.
- **Reparo:**
- - Correção aplicada no PR #99 (commit `0df3556` — ajuste do cabeçalho fixo e margem no mobile) e no PR #105 (commit `46304b3` — correção de largura e overflow em `.sobre-container` e `.sobre-hero` para `<= 375px`, com validação via `tests/test_front/acessibilidade.spec.js`).
- **Ciclo:** 2
- **Data:** 29/11/2026
- **Versão/Commit:** `09e0b82` (produção Vercel) / `46304b3` (PR #105)
- **Ambiente:** Produção Vercel (`https://brasil-hub-mu.vercel.app`) em Chromium e Firefox (`360×800`) + suíte Playwright local (`Chromium`, `Firefox`, `WebKit`)
- **Responsável:** Felipe (Ciclo 1) e Josef (Ciclo 2)
- **Evidências visuais:**

| Ciclo / Navegador | Captura |
|---|---|
| **Ciclo 1 — Reprovado (Chrome 360px)** | ![TC-07 Ciclo 1 Chrome 360px](../../assets/testes/sistema/TC-07_chrome_360px.png) |
| **Ciclo 1 — Reprovado (Edge 360px)** | ![TC-07 Ciclo 1 Edge 360px](../../assets/testes/sistema/TC-07_edge_360px.png) |
| **Ciclo 2 — Aprovado (360×800 pós-correção)** | ![TC-07 Ciclo 2 360px Aprovado](../../assets/testes/sistema/TC-07_ciclo2_360px.png) |


### TC-08 — Proteger a senha administrativa armazenada

- **Backlog:** B-09
- **Nível:** Integração
- **Objetivo:** Verificar que a senha não fica legível no armazenamento.
- **Pré-condição:** Autenticação implementada em ambiente de teste; conta fictícia; método de proteção escolhido e acesso de teste ao registro persistido.
- **Resultado esperado:** A senha original não pode ser lida diretamente no banco/armazenamento, e a autenticação continua funcionando. Rejeitar se a senha estiver em texto aberto ou se o login válido falhar.
- **Resultado realizado:**
- - Ciclo 1 – Reprovado (python -m pytest -k "test_login" -s -v)
    (python -m pytest -k "test_rota_protegida" -s -v)
    (python -m pytest -k "test_autenticacao" -s -v).
```bash
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_login" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 153 items / 142 deselected / 11 selected

tests/test_funcionalidade_api.py::test_login_com_credenciais_validas PASSED
tests/test_funcionalidade_api.py::test_login_com_credenciais_invalidas[admin-senha_incorreta] PASSED
tests/test_funcionalidade_api.py::test_login_com_credenciais_invalidas[usuario_inexistente-senha-de-teste] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo0] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo1] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo2] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo3] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo4] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[-senha-de-teste] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[admin-] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[   -   ] PASSED

============================================================= warnings summary ==============================================================
.venv/lib/python3.14/site-packages/fastapi/testclient.py:1
  /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/lib/python3.14/site-packages/fastapi/testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
=============================================== 11 passed, 142 deselected, 1 warning in 3.96s ===============================================
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_rota_protegida" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 153 items / 152 deselected / 1 selected

tests/test_funcionalidade_api.py::test_rota_protegida_sem_autenticacao PASSED

============================================================= warnings summary ==============================================================
.venv/lib/python3.14/site-packages/fastapi/testclient.py:1
  /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/lib/python3.14/site-packages/fastapi/testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
=============================================== 1 passed, 152 deselected, 1 warning in 0.81s ================================================
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_autenticacao" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 153 items / 150 deselected / 3 selected

tests/test_auth_service.py::test_autenticacao_sucesso PASSED
tests/test_auth_service.py::test_autenticacao_senha_incorreta PASSED
tests/test_auth_service.py::test_autenticacao_usuario_inexistente PASSED

============================================================= warnings summary ==============================================================
.venv/lib/python3.14/site-packages/fastapi/testclient.py:1
  /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/lib/python3.14/site-packages/fastapi/testclient.py:1: StarletteDeprecationWarning: Using `httpx` with `starlette.testclient` is deprecated; install `httpx2` instead.
    from starlette.testclient import TestClient as TestClient  # noqa

-- Docs: https://docs.pytest.org/en/stable/how-to/capture-warnings.html
=============================================== 3 passed, 150 deselected, 1 warning in 1.43s ================================================

```
- - Ciclo 2 – Aprovado. A execução automatizada via pytest aprovou 16/16 testes (python -m pytest -k "test_login" -s -v)
    (python -m pytest -k "test_rota_protegida" -s -v)
    (python -m pytest -k "test_autenticacao" -s -v)
    (python -m pytest -k "test_senha_administrativa" -s -v).
```bash
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_login" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 154 items / 143 deselected / 11 selected

tests/test_funcionalidade_api.py::test_login_com_credenciais_validas PASSED
tests/test_funcionalidade_api.py::test_login_com_credenciais_invalidas[admin-senha_incorreta] PASSED
tests/test_funcionalidade_api.py::test_login_com_credenciais_invalidas[usuario_inexistente-senha-de-teste] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo0] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo1] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo2] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo3] PASSED
tests/test_funcionalidade_api.py::test_login_com_corpo_json_malformado_retorna_422[corpo4] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[-senha-de-teste] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[admin-] PASSED
tests/test_funcionalidade_api.py::test_login_com_campos_vazios_retorna_401[   -   ] PASSED

==================================================== 11 passed, 143 deselected in 4.07s =====================================================
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_rota_protegida" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 154 items / 153 deselected / 1 selected

tests/test_funcionalidade_api.py::test_rota_protegida_sem_autenticacao PASSED

===================================================== 1 passed, 153 deselected in 0.81s =====================================================
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_autenticacao" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 154 items / 151 deselected / 3 selected

tests/test_auth_service.py::test_autenticacao_sucesso PASSED
tests/test_auth_service.py::test_autenticacao_senha_incorreta PASSED
tests/test_auth_service.py::test_autenticacao_usuario_inexistente PASSED

===================================================== 3 passed, 151 deselected in 1.43s =====================================================
(.venv) [eduardo@arch 2026.2-T02-Dijkstra]$ python -m pytest -k "test_senha_administrativa" -s -v
============================================================ test session starts ============================================================
platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0 -- /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra/.venv/bin/python
cachedir: .pytest_cache
rootdir: /home/eduardo/Programing/MDS/2026.2-T02-Dijkstra
plugins: anyio-4.16.0
collected 154 items / 153 deselected / 1 selected

tests/test_funcionalidade_api.py::test_senha_administrativa_nao_fica_legivel_no_banco PASSED

===================================================== 1 passed, 153 deselected in 0.81s =====================================================

```
- **Reparo:** 
- - Faltou consulta SQL direta (SELECT) ao registro persistido no schema temporário do PostgreSQL para comprovar que a senha não fica legível em texto aberto no banco, conforme exigido no TC-08. Pendência registrada na Issue #82.
- - - Concluído: teste de leitura direta no PostgreSQL implementado no commit 9e27515.
- **Ciclo:** 2

### TC-09 — Comparar duas UFs

- **Backlog:** B-06
- **Nível:** Sistema
- **Objetivo:** Verificar se os indicadores comparados são referentes à mesma medida e período.
- **Pré-condição:** Recurso implementado; duas UFs com registros conhecidos e compatíveis na fixture.
- **Resultado esperado:** Os valores apresentados para as duas UFs correspondem à fixture. Unidade e período são indicados; combinações incompatíveis são bloqueadas ou claramente sinalizadas. Rejeitar se valores forem trocados ou comparados sem contexto.
- **Resultado realizado:** Aprovado. DF × BA em 2021 exibe unidade (índice) e período (2021) para as duas UFs, e os valores conferem com a fixture no banco: DF 0,813 / 0,789 / 0,773 / 0,902 e BA 0,699 / 0,666 / 0,640 / 0,766 (geral / renda / educação / longevidade).
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 18/11/2026
- **Versão/Commit:** `1846655`
- **Ambiente:** Local (WSL + Docker Compose, nginx em :3000), Chrome
- **Responsável:** Felipe
- **Dados utilizados:** fixture TESTE, DF e BA em 2021, quatro dimensões do IDHM
- **Evidência visual:**

![Comparação DF e BA em 2021](../../assets/testes/sistema/TC-09_chrome_DF-BA_2021.png)


### TC-10 — Manter gráficos e tabela coerentes com os filtros

- **Backlog:** B-10
- **Nível:** Sistema
- **Objetivo:** Verificar a consistência entre as visualizações após a aplicação dos filtros.
- **Pré-condição:** Gráficos e tabela implementados; fixture com valores conhecidos; filtro aplicado.
- **Resultado esperado:** Valores, rótulos e unidades do gráfico e da tabela correspondem à mesma seleção e à fixture. Ausência não aparece como zero. Rejeitar se as visualizações divergirem.
- **Resultado realizado:** Aprovado. Gráfico e tabela mostram os mesmos valores, rótulos e unidades para a mesma seleção: DF 2021 (geral 0,813) e DF 1991 conferem com o banco, a Bahia 2021 também, e RR 1991 renda aparece como "sem dado", e não como zero.
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 18/11/2026
- **Versão/Commit:** `1846655`
- **Ambiente:** Local (WSL + Docker Compose, nginx em :3000), Chrome
- **Responsável:** Felipe
- **Dados utilizados:** fixture TESTE (RR/1991/renda nulo de propósito)
- **Evidências visuais:**

| Cenário | Captura |
|---|---|
| **DF (2021) — Gráfico e Tabela** | ![DF 2021](../../assets/testes/sistema/TC-10_chrome_DF_2021.png) |
| **Bahia (2021) — Valores Corretos** | ![Bahia 2021](../../assets/testes/sistema/TC-10_Bahia_2021_corretos.png) |
| **RR (1991) — Sem Dados Preservado** | ![RR 1991 Sem Dados](../../assets/testes/sistema/TC-10_chrome_RR_1991_sem-dados.png) |


### TC-11 — Apresentar evolução temporal em ordem correta

- **Backlog:** B-07
- **Nível:** Sistema
- **Objetivo:** Verificar a apresentação cronológica dos períodos e seus valores.
- **Pré-condição:** Recurso implementado; fixture com pelo menos três períodos disponíveis para o mesmo indicador e UF.
- **Resultado esperado:** Períodos aparecem em ordem cronológica e os valores coincidem com a fixture. Períodos sem dado não são representados como zero. Rejeitar se período/valor estiver incorreto ou ausência for ocultada.
- **Resultado realizado:** Aprovado. Na seção **Evolução e Indicadores** de `/mapa.html`, ao selecionar Amazonas (`AM`) e `IDHM Longevidade`, a interface exibiu o status `"Exibindo a evolução de IDHM Longevidade em AM, de 1991 a 2024."`, título `"IDHM Longevidade, Amazonas (AM), em índice"` e o gráfico SVG com os 16 períodos históricos ordenados cronologicamente de 1991 a 2024. Complementado pelos testes automatizados E2E (`tests/test_front/mapa.spec.js` e `tests/test_front/erros.spec.js`, aprovados em Chromium, Firefox e WebKit) e pelos testes unitários/API de preservação de nulos (`tests/test_indicador_service.py::test_consultar_historico_*`).
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 29/11/2026
- **Versão/Commit:** `09e0b82` (produção Vercel) / `46304b3` (suíte Playwright)
- **Ambiente:** Produção Vercel (`https://brasil-hub-mu.vercel.app`) com PostgreSQL (Supabase) + Playwright E2E (`Chromium`, `Firefox`, `WebKit`)
- **Responsável:** Josef
- **Dados utilizados:** Base oficial (1.728 registros), seleção `AM` + `longevidade` (1991 a 2024)
- **Evidência visual:**

![Linha do Tempo AM Longevidade 1991 a 2024](../../assets/testes/sistema/TC-11_linha_tempo_AM_longevidade.png)


### TC-12 — Exportar os dados selecionados

- **Backlog:** B-11
- **Nível:** Sistema
- **Objetivo:** Verificar se o arquivo contém o mesmo conjunto filtrado que a tela.
- **Pré-condição:** Exportação implementada; consulta filtrada com valores e metadados conhecidos; formato definido.
- **Resultado esperado:** Arquivo é válido no formato anunciado e contém somente os registros filtrados, com campos definidos pelo produto (indicador, localidade, período, unidade e fonte). Conteúdo coincide com a tela/fixture. Rejeitar se registros ou valores divergirem.
- **Resultado realizado:** Aprovado. Ao abrir o modal **Exportar dados em CSV** (`#btn-exportar-csv`), marcar o estado `DF` e o período `2024` (todas as dimensões), o resumo indicou `"4 registros serão exportados."` e o download gerou o arquivo `brasil-hub_df_2024.csv` em UTF-8 (delimitador `;`). Os 4 registros exportados coincidiram exatamente com a tabela exibida na tela para DF/2024 (`0,866`, `0,851`, `0,913`, `0,837`, unidade `índice` e fonte `IPEA`):
```csv
Estados/UF;Indicador;Dimensão;Período;Valor;Unidade;Fonte
DF;IDHM;idhm_geral;2024;0.866;índice;IPEA
DF;IDHM;educacao;2024;0.851;índice;IPEA
DF;IDHM;longevidade;2024;0.913;índice;IPEA
DF;IDHM;renda;2024;0.837;índice;IPEA
```
- **Reparo:** Nenhum
- **Ciclo:** 1
- **Data:** 29/11/2026
- **Versão/Commit:** `09e0b82` (produção Vercel)
- **Ambiente:** Produção Vercel (`https://brasil-hub-mu.vercel.app`) em Chromium (`1280×800`) com PostgreSQL (Supabase)
- **Responsável:** Josef
- **Dados utilizados:** Base oficial (1.728 registros), recorte `DF` no período `2024` (4 dimensões)
- **Evidência visual:**

![Painel de Exportação CSV DF 2024](../../assets/testes/sistema/TC-12_painel_exportar_csv.png)


*Fonte: Autoria própria (2026).*
