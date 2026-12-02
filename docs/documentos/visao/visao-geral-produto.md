# 1. Visão Geral do Produto

## 1.1. Problema

**Contexto:** Os dados socioeconômicos brasileiros, como o Índice de Desenvolvimento Humano (IDH), são calculados e publicados pelo Atlas do Desenvolvimento Humano no Brasil, iniciativa do PNUD, do Ipea e da Fundação João Pinheiro, a partir de pesquisas do IBGE, em formatos estáticos brutos (CSV, planilhas complexas, PDF). (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, s.d.)

**Problema encontrado:** A fragmentação e a ausência de interfaces visuais dinâmicas criam uma barreira técnica, dificultando o cruzamento de dados e a análise comparativa por pesquisadores, jornalistas e gestores.

**Figura 1 — Diagrama de Ishikawa das causas do problema.**

![Diagrama de Ishikawa das causas do problema](assets/diagrama-ishikawa.jpg)

*Fonte: Autoria própria (2026).*

A Figura 1 detalha as causas-raiz desse problema. Observa-se que a dificuldade de acesso e interpretação apresenta-se em quatro frentes principais:

1. **Fontes e Formatos:** o IDHM não é calculado pelo IBGE: ele é produzido pelo PNUD, pelo Ipea e pela FJP no Atlas do Desenvolvimento Humano no Brasil, a partir de dados do Censo Demográfico e da PNAD Contínua do IBGE (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, 2022). Por isso, o Brasil Hub usa o Atlas como única fonte de dados, e o IBGE aparece apenas como origem das pesquisas que alimentam o índice. As tabelas de IDHM por UF baixadas do Atlas têm título antes do cabeçalho, separador ponto e vírgula e decimais com vírgula, o que exige limpeza antes do uso;
2. **Qualidade e Métodos:** o IDHM geral é a média geométrica de três índices: longevidade, educação e renda (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, [s.d.], p. 6). Esse valor único esconde o desempenho em cada dimensão. Em 2024, Mato Grosso do Sul e Tocantins têm o mesmo IDHM geral (0,797), mas o IDHM Renda é de 0,766 no primeiro e de 0,734 no segundo, enquanto longevidade (0,840 contra 0,861) e educação (0,786 contra 0,801) são maiores em Tocantins (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, 2022). O mesmo ocorre ao longo do tempo: no Amazonas, o IDHM geral caiu de 0,739 para 0,700 entre 2019 e 2021, mas a maior parte da queda veio da longevidade, que foi de 0,839 para 0,745;
3. **Tempo e Território:** a série histórica combina duas bases: os anos de 1991, 2000 e 2010 vêm dos Censos, e os de 2012 a 2024 vêm da PNAD Contínua (PNUD BRASIL, 2026). Entre 2010 e 2012, o IDHM de Roraima passou de 0,707 para 0,761 e o do Acre de 0,663 para 0,705, enquanto o do Distrito Federal permanece em 0,824. A troca de base dificulta comparar a evolução entre os dois períodos;
4. **Consulta e Interpretação:** o usuário que busca dados de educação diretamente no IBGE não encontra indicação de quais tabelas compõem o IDHM Educação. Segundo a metodologia do Atlas, esse índice usa apenas cinco indicadores: a escolaridade da população adulta (18 anos ou mais com ensino fundamental completo) e quatro de fluxo escolar de jovens (5 a 6 anos frequentando a escola; 11 a 13 anos nos anos finais do fundamental; 15 a 17 anos com fundamental completo; e 18 a 20 anos com ensino médio completo) (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, [s.d.], p. 9). Indicadores como o de crianças de 0 a 3 anos que não frequentam a escola não entram no cálculo. Sem esse contexto, o usuário pode compará-los como se medissem o índice, o que induz a erros de inferência.

**Decisão de fonte única:** o Brasil Hub utiliza uma única fonte de dados, o Atlas do Desenvolvimento Humano no Brasil, iniciativa do PNUD, do Ipea e da Fundação João Pinheiro. Integrar diversas fontes não é viável neste projeto, e a funcionalidade de buscar dados de outras fontes não será implementada. As evidências a seguir sustentam essa decisão.

- **Evidência 1 — Diferenças metodológicas:** a série histórica do IDHM utiliza dados dos Censos Demográficos para 1991, 2000 e 2010, enquanto os anos de 2012 a 2024 utilizam a PNAD Contínua. A mudança de base dificulta a comparação direta entre períodos (PNUD BRASIL, 2026). Entre 2010 e 2012, o IDHM de Roraima passou de 0,707 para 0,761 e o do Acre de 0,663 para 0,705, enquanto o do Distrito Federal permaneceu em 0,824.
- **Evidência 2 — Complexidade de integração:** o SIDRA possui numerosas tabelas separadas por pesquisa e tema: em 16 de novembro de 2026, o acervo filtrado pelo assunto Educação listava 211 tabelas de dados agregados (IBGE, [s.d.]). Para reproduzir o IDHM a partir delas, seria necessário identificar os componentes, compreender a metodologia e combinar os dados manualmente.
- **Evidência 3 — Padronização:** as planilhas do Atlas possuem características próprias, como título antes do cabeçalho, separador ponto e vírgula e vírgula decimal. O projeto já precisou implementar tratamento específico para esses arquivos, descrito na etapa de limpeza da Seção 1.2.

Para solucionar essas lacunas, a solução de software proposta é a construção de uma plataforma centralizada — dashboard — baseada em ciência de dados. A aplicação extrairá os dados brutos e os converterá em gráficos interativos e mapas, delimitados por estados, reduzindo o trabalho operacional e entregando o dado já tratado visualmente para o usuário.

## 1.2. Declaração de Posição do Produto

O Brasil Hub surge com a proposta de preencher uma lacuna técnica e de usabilidade no acesso a dados socioeconômicos do Brasil. O Brasil Hub utiliza como única fonte de dados o Atlas do Desenvolvimento Humano no Brasil, iniciativa do PNUD, do Ipea e da Fundação João Pinheiro, que calcula o IDHM a partir de dados do Censo Demográfico e da PNAD Contínua do IBGE. Essa fonte é confiável e traz o IDHM e suas dimensões, mas os dados são distribuídos em planilhas com formato próprio, o que dificulta a comparação (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, s.d.).

O diferencial do Brasil Hub é reunir os indicadores que compõem o IDHM (educação, renda e longevidade) em uma única interface, com filtros por estado e por dimensão do IDH e recursos de acessibilidade, além de comparação lado a lado e exportação de dados, se houver tempo (COULD). A posição exclusiva do Brasil Hub é democratizar essa análise, entregando inteligência visual imediata. O Quadro 1 resume o posicionamento estratégico da plataforma em relação ao seu público e às alternativas competitivas.

**Quadro 1 — Declaração de posicionamento do Brasil Hub.**

| Elemento | Descrição |
|---|---|
| **Para** | Pesquisadores acadêmicos, jornalistas, gestores públicos e estudantes. |
| **Necessidade** | Superar a dificuldade técnica de encontrar dados sociais consolidados, atualizados e visualmente interpretáveis em fontes oficiais. |
| **O Brasil Hub** | É uma plataforma WEB interativa de visualização de dados (dashboard). |
| **Que** | Consolida índices sociais em gráficos, mapas de calor e rankings comparativos estaduais de forma rápida. |
| **Ao contrário** | De buscas manuais fragmentadas em portais governamentais que exigem download e tratamento prévio em planilhas. |
| **Nosso produto** | Trata e padroniza os dados e os entrega em uma interface web acessível no navegador. |

*Fonte: Autoria própria (2026).*

Conforme detalhado no Quadro 1, o diferencial competitivo primário da aplicação não é a geração de novos dados, mas sim a excelência na forma como eles são processados e apresentados. Ao automatizar a extração e aplicar tratamento de dados no back-end, o Brasil Hub elimina o retrabalho operacional dos pesquisadores e gestores, garantindo que o foco do usuário seja integralmente direcionado para a análise comparativa das problemáticas sociais.

O tratamento dos dados segue cinco etapas:

1. **Coleta:** download das tabelas de IDHM por unidade da federação no Atlas Brasil (geral, longevidade, educação e renda), com 27 UFs e 16 anos de dados (1991, 2000, 2010 e de 2012 a 2024) (ATLAS DO DESENVOLVIMENTO HUMANO NO BRASIL, 2022);
2. **Limpeza:** remoção da linha de título, tratamento do separador ponto e vírgula, troca da vírgula decimal por ponto e conversão dos tipos de dados;
3. **Transformação:** reorganização dos dados de um ano por coluna para uma linha por UF, ano e indicador, e união das quatro tabelas;
4. **Validação:** conferência das 27 UFs, dos valores entre 0 e 1 e da consistência entre o IDHM geral e as três dimensões;
5. **Armazenamento e disponibilização:** carga no PostgreSQL e consulta por meio de uma API.

## 1.3. Objetivos do Produto

**Objetivo principal:** Centralizar e facilitar a visualização comparativa de fatores sociais do Brasil com enfoque nos dados estaduais.

**Objetivos específicos:**

1. Tratar e padronizar as planilhas de IDHM do Atlas do Desenvolvimento Humano no Brasil (CSV) e disponibilizá-las por meio de uma API;
2. Implementar mapas de calor interativos com a biblioteca Leaflet;
3. Fornecer filtros dinâmicos por estado e por dimensão do IDH (renda, educação e longevidade).

O objetivo principal é atendido pelos requisitos B-01 e B-06 do Quadro 11. O objetivo específico 1 é atendido por B-04 e B-05, o 2 por B-01 e o 3 por B-02.

## 1.4. Tecnologias a Serem Utilizadas

- **Backend:** Python com Pandas para manipulação massiva e limpeza dos dados brutos e FastAPI para expor os dados tratados de forma ágil e com documentação automática.
- **Banco de dados:** PostgreSQL em substituição ao SQLite, que não se adequa bem à hospedagem na Vercel: por ser um banco baseado em arquivo, exigiria armazenar o banco no Vercel Blob, que possui limite de espaço. O PostgreSQL é um sistema de gerenciamento de banco de dados relacional robusto e de código aberto, acessado como serviço externo, sem depender do armazenamento da hospedagem, e com boa integração ao ecossistema Python.
- **Frontend:** JavaScript para garantir a reatividade da interface aliado ao Leaflet para renderização dos mapas geográficos.
- **Deploy e hospedagem:** Vercel e GitHub Pages (documentação).
- **Testes:** Pytest para os testes de unidade e integração no back-end Python e Playwright para testes automatizados ponta a ponta (E2E) da interface em Chromium, Firefox e WebKit (em substituição ao Jest inicialmente previsto).
- **Documentação:** MkDocs com Material Theme hospedado no GitHub Pages conforme infraestrutura padrão da disciplina.
- **Canal de comunicação:** WhatsApp para alinhamentos rápidos diários e GitHub Projects — Kanban — para o rastreamento oficial de Issues e Sprints.
