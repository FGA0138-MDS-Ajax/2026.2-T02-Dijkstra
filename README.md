# Brasil Hub

### Plataforma de visualização de indicadores socioeconômicos do Brasil

O **Brasil Hub** é uma aplicação web desenvolvida para facilitar a consulta, a visualização e a análise de indicadores socioeconômicos das unidades da Federação brasileiras.

A plataforma busca tornar esses dados mais acessíveis por meio de uma interface intuitiva, recursos de visualização geográfica e filtros que permitem explorar diferentes dimensões do desenvolvimento humano, como **renda, educação e longevidade**.

---

## Acesso rápido: como testar a aplicação

| Forma de acesso | Como testar | Link / Atalho |
| :--- | :--- | :--- |
| **Online (Vercel — sem instalação)** | Acesse a aplicação hospedada em nuvem (Front-end + API FastAPI + PostgreSQL no Supabase) diretamente pelo navegador. | **[Abrir Brasil Hub Online ↗](https://brasil-hub-mu.vercel.app)** |
| **Localmente (Docker Compose)** | Execute o ambiente completo na sua máquina (PostgreSQL + Back-end + Front-end) seguindo o passo a passo abaixo. | **[Ir para o guia de execução local ↓](#como-executar-o-projeto-em-qualquer-computador)** |
| **Documentação (GitHub Pages)** | Consulte Documento de Visão, Arquitetura, Sprints e Casos de Teste. | **[Abrir Documentação ↗](https://fga0138-mds-ajax.github.io/2026.2-T02-Dijkstra/)** |

---

## Sobre o projeto

O acesso a informações socioeconômicas é importante para compreender as diferenças entre as regiões brasileiras e apoiar análises sobre as condições de vida da população.

O Brasil Hub propõe reunir esses indicadores em uma plataforma que facilite sua exploração e comparação entre estados, contribuindo para uma compreensão mais clara das desigualdades regionais.

O projeto é desenvolvido na disciplina de **Métodos de Desenvolvimento de Software (MDS)** da **Universidade de Brasília (UnB)**, sob orientação do **Prof. Ricardo Ajax**, no semestre **2026.2**, pela **Equipe Dijkstra**.

### Objetivos

- Facilitar o acesso a indicadores socioeconômicos das unidades da Federação.
- Permitir a exploração dos dados por meio de mapas interativos e filtros dinâmicos.
- Favorecer a comparação de indicadores entre estados e períodos.
- Apresentar informações de forma organizada, responsiva e acessível.
- Permitir a atualização dos dados por meio de upload de arquivos CSV por administradores autenticados.

---

## Funcionalidades do sistema

### Visitantes (Acesso público)

- **Mapa interativo do Brasil:** exploração visual dos indicadores por unidade da Federação via Leaflet com zoom automático no estado filtrado.
- **Filtros dinâmicos:** seleção por Estado e Dimensão do IDH (Renda, Educação, Longevidade e Geral).
- **Painel informativo:** consulta dos valores detalhados, período de referência e fonte do dado ao selecionar uma UF.
- **Evolução histórica e gráficos (`B-07` e `B-10`):** linha do tempo da série histórica (1991–2024), gráfico de barras e tabela acessível por ano de referência.
- **Comparação entre estados (`B-06`):** comparação lado a lado entre duas UFs em anos comuns com destaque para o maior valor de cada dimensão.
- **Exportação de dados (`B-11`):** painel para exportar os indicadores filtrados em arquivo CSV.
- **Acessibilidade completa:** controles de ajuste de tamanho de fonte (`A+`/`A-`), modo escuro e alto contraste integrados à barra de navegação.
- **Responsividade:** interface adaptada para navegação em computadores, tablets e smartphones.

### Administradores (Área restrita)

- **Autenticação segura:** controle de acesso mediante usuário e senha criptografada com algoritmo de hash `bcrypt`.
- **Upload de dados:** envio de novos arquivos CSV para atualização transacional da base de dados via *upsert*.
- **Validação e sanitização:** verificação de formato, colunas e consistência com Pandas antes da persistência no banco.

---

## Arquitetura e tecnologias

A aplicação utiliza arquitetura em camadas desacopladas para separar interface, regras de negócio e persistência.

| Camada / Componente | Tecnologia | Responsabilidade no projeto |
| :--- | :--- | :--- |
| **Front-end** | HTML5, CSS3 e JavaScript modular | Interface do usuário, controles de acessibilidade e filtros |
| **Visualização geográfica** | Leaflet | Renderização vetorial e interação com o mapa coroplético |
| **Back-end / API** | Python 3.12 e FastAPI | Endpoints RESTful, validação de contratos e regras de negócio |
| **Tratamento de dados** | Pandas | Leitura, padronização, limpeza e ingestão de planilhas CSV |
| **Banco de dados** | PostgreSQL 17 (local e Supabase) | Persistência relacional de indicadores e credenciais |
| **Deploy em nuvem** | Vercel | Hospedagem do front-end estático e da API FastAPI em modo serverless |
| **Conteinerização** | Docker e Docker Compose | Padronização e isolamento do ambiente de execução local e de CI |
| **Testes automatizados** | Pytest e Playwright | Testes unitários, de integração e de desempenho da API (Pytest) e testes de front-end no navegador (Playwright) |
| **Documentação** | MkDocs Material | Centralização dos documentos de visão, arquitetura e acompanhamento |

---

## Como executar o projeto em qualquer computador

Você pode testar o **Brasil Hub** de duas maneiras: **diretamente pelo link em nuvem (sem instalar nada)** ou **localmente na sua máquina com Docker Compose**.

### Opção 1: Testar online pelo link (Vercel)

A versão em produção está disponível com a base oficial já populada (1.728 registros):

| Interface / Serviço | Endereço online | Descrição |
| :--- | :--- | :--- |
| **Página Inicial** | [https://brasil-hub-mu.vercel.app](https://brasil-hub-mu.vercel.app) | Visão geral da plataforma |
| **Mapa Interativo** | [https://brasil-hub-mu.vercel.app/mapa.html](https://brasil-hub-mu.vercel.app/mapa.html) | Mapa coroplético com filtros por UF e dimensão do IDHM |
| **Sobre o Projeto** | [https://brasil-hub-mu.vercel.app/sobre.html](https://brasil-hub-mu.vercel.app/sobre.html) | Metodologia, dimensões do IDHM e equipe |
| **Área do Administrador** | [https://brasil-hub-mu.vercel.app/area-adm.html](https://brasil-hub-mu.vercel.app/area-adm.html) | Tela de login restrito para upload de novos CSVs |
| **Status da API (Health)** | [https://brasil-hub-mu.vercel.app/health](https://brasil-hub-mu.vercel.app/health) | Verificação de saúde da API FastAPI em produção |

---

### Opção 2: Testar localmente via Docker Compose

O projeto foi totalmente configurado para rodar de forma padronizada via **Docker Compose**, tanto no **Linux/macOS** quanto no **Windows**, sem necessidade de instalar Python ou PostgreSQL diretamente no sistema operacional do host.

### Pré-requisitos

- **Git**
- **Docker** e **Docker Compose** instalados e em execução (Docker Engine ou Docker Desktop)

---

### Passo 1: Obter o repositório

```bash
git clone https://github.com/FGA0138-MDS-Ajax/2026.2-T02-Dijkstra.git
cd 2026.2-T02-Dijkstra
```

Se desejar executar a versão de produção estável:
```bash
git checkout main
```

---

### Passo 2: Configurar variáveis de ambiente

Crie o arquivo `.env` a partir do modelo de exemplo:

- **Linux / macOS:**
  ```bash
  cp .env.example .env
  ```

- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```

> Caso queira personalizar credenciais administrativas ou portas, edite os campos `ADMIN_USUARIO`, `ADMIN_SENHA` e `POSTGRES_PASSWORD` dentro do `.env`.

---

### Passo 3: Iniciar a aplicação

Execute o comando a seguir na raiz do projeto para construir as imagens e subir os três containers (**Banco PostgreSQL + Back-end FastAPI + Front-end Nginx**):

```bash
docker compose up -d --build
```

---

### Passo 4: Carregar a base de dados e criar o administrador

Com os containers em execução, popule os dados iniciais do IBGE/IPEA e crie a conta administrativa inicial:

```bash
# 1. Importa os 1.728 registros dos CSVs oficiais para o banco de dados
docker compose exec backend python -m src.data.importar_csv

# 2. Cria o usuário administrador com senha em hash bcrypt no PostgreSQL
docker compose exec backend python -m scripts.seed_admin
```

---

### Passo 5: Acessar a aplicação no navegador

| Interface / Serviço | Endereço | Descrição |
| :--- | :--- | :--- |
| **Página Inicial** | [http://localhost:3000/index.html](http://localhost:3000/index.html) | Visão geral da plataforma |
| **Mapa Interativo** | [http://localhost:3000/mapa.html](http://localhost:3000/mapa.html) | Mapa com filtros e dados socioeconômicos |
| **Sobre o Projeto** | [http://localhost:3000/sobre.html](http://localhost:3000/sobre.html) | Metodologia, dimensões do IDHM e equipe |
| **Área do Administrador** | [http://localhost:3000/area-adm.html](http://localhost:3000/area-adm.html) | Tela de login restrito |
| **Painel de Upload** | [http://localhost:3000/painel-adm.html](http://localhost:3000/painel-adm.html) | Envio de novas planilhas CSV pelo admin |
| **Documentação da API (Swagger)** | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) | Especificação interativa OpenAPI/Swagger |

> **Credenciais padrão do administrador:**
> - **Usuário:** `admin`
> - **Senha:** `troque-esta-senha` *(ou a senha customizada no seu arquivo `.env`)*

---

### Comandos úteis de gerenciamento

```bash
# Opcional
# Verificar status dos containers
docker compose ps

# Visualizar logs em tempo real
docker compose logs -f

# Parar os serviços sem remover os dados salvos no banco
docker compose stop

# Encerrar e remover containers
docker compose down
```

---

## Testes e qualidade de software

A suíte conta com **159 testes automatizados** no Pytest, cobrindo processamento de CSV, integridade relacional, autenticação segura, validações da API, comparação de estados, série histórica e verificação de tempo de resposta.

Os testes de integração são executados automaticamente a cada Pull Request no **GitHub Actions**, subindo uma instância isolada de PostgreSQL 17 em ambiente de CI.

### Execução local dos testes

Para rodar a suíte no terminal da sua máquina (com o container do banco ativo via `docker compose up -d db` e a `.venv` ativada):

```bash
# Linux / macOS
python -m pytest -q

# Windows (PowerShell)
.\.venv\Scripts\python.exe -m pytest -q
```

### Testes de front-end (Playwright)

A suíte de front-end conta com **142 execuções aprovadas** (além de 5 casos condicionais pulados por padrão) nos navegadores **Chromium**, **Firefox** e **WebKit**, validando filtros, mapa interativo, comparação entre estados, linha do tempo, valores oficiais, área administrativa, acessibilidade e responsividade em `tests/test_front/`.

| Caso | O que valida | Arquivo |
| :--- | :--- | :--- |
| CT-FE-01 | Carregamento das páginas sem erros de console | `index.spec.js`, `mapa.spec.js` |
| CT-FE-02 e 03 | Filtros por estado e por dimensão do IDH | `mapa.spec.js` |
| CT-FE-04 | Valores exibidos iguais aos CSVs oficiais de `data/raw` | `valores-oficiais.spec.js` |
| CT-FE-05 e 06 | Comparação entre estados e mapa interativo (Leaflet) | `mapa.spec.js` |
| CT-FE-07 | Mensagens de erro e de estado vazio (API simulada) | `erros.spec.js` |
| CT-FE-08 e 09 | Login e upload de CSV da área administrativa | `area-adm.spec.js` |
| CT-FE-10 e 11 | Acessibilidade (axe-core e teclado) e responsividade | `acessibilidade.spec.js` |

> Os testes de erro e de upload simulam a API com `route.fulfill`, então **nenhum teste altera o banco de dados**.

**Pré-requisitos:** Node.js (versão LTS) e a aplicação rodando com os dados oficiais (Passos 3 e 4 acima).

```bash
# 1. Instalar as dependências e os navegadores (apenas na primeira vez)
npm install
npx playwright install

# 2. Rodar todos os testes
npx playwright test

# 3. Abrir o relatório no navegador
npx playwright show-report
```

**Comandos úteis:**

```bash
# Rodar só em um navegador (mais rápido)
npx playwright test --project=chromium

# Rodar um arquivo específico
npx playwright test mapa.spec.js

# Modo visual, com o navegador abrindo e clicando
npx playwright test --ui

# Incluir o teste de login com sucesso (usa as credenciais do seu .env)
ADMIN_USUARIO=admin ADMIN_SENHA=sua-senha npx playwright test area-adm

# Alternativa em Linux (Ubuntu/Debian) usando a imagem oficial Docker do Playwright
sudo docker run --rm --network host -v $(pwd):/work -w /work mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test
```

> Sem `ADMIN_USUARIO` e `ADMIN_SENHA`, o teste de login com sucesso aparece como **pulado** no relatório. Os testes de teclado também são pulados no WebKit, porque o Safari não navega por formulários com Tab por padrão.

---

## Organização do repositório

```text
brasil-hub/
├── api/                # Entrypoint serverless da API FastAPI na Vercel
├── src/
│   ├── frontend/       # Interface web (HTML5, CSS3, JavaScript modular)
│   ├── api/            # Endpoints FastAPI e schemas de validação
│   ├── services/       # Regras de negócio e casos de uso
│   ├── auth/           # Autenticação e hash de senhas (bcrypt)
│   ├── data/           # Scripts de tratamento e ingestão de CSV (Pandas)
│   └── database/       # Conexão e repositórios relacionais (PostgreSQL)
├── tests/              # Testes automatizados (Pytest)
│   └── test_front/     # Testes de front-end (Playwright) e page objects
├── data/raw/           # Planilhas CSV brutas de indicadores socioeconômicos
├── docs/               # Documentação técnica e acompanhamento (MkDocs)
├── scripts/            # Scripts utilitários de suporte e carga
├── compose.yaml        # Orquestração de containers com Docker Compose
├── Dockerfile          # Imagem de produção do serviço de back-end
├── vercel.json         # Roteamento do front-end estático e API na Vercel
├── requirements.txt    # Dependências de bibliotecas Python
├── mkdocs.yml          # Configuração do gerador de documentação
├── playwright.config.js # Configuração dos testes de front-end
├── package.json        # Dependências de testes de front-end (Node.js)
└── README.md           # Apresentação do projeto
```

---

## Equipe

O Brasil Hub é desenvolvido pela equipe Dijkstra da disciplina Métodos de Desenvolvimento de Software (UnB/FGA):

<div align="center">
  <table>
    <tr>
      <td align="center">
        <a href="https://github.com/Nataxshaa">
          <img src="https://github.com/Nataxshaa.png" width="115px;" style="border-radius: 50%;" alt="Foto de Ágatha Natasha"/><br>
          <sub><b>Ágatha Natasha</b></sub>
        </a><br>
        <sub><code>251034885</code></sub><br>
        <sub>Back-end & Infra</sub>
      </td>
      <td align="center">
        <a href="https://github.com/CesarL3gal">
          <img src="https://github.com/CesarL3gal.png" width="115px;" style="border-radius: 50%;" alt="Foto de César Augusto"/><br>
          <sub><b>César Augusto</b></sub>
        </a><br>
        <sub><code>251035031</code></sub><br>
        <sub>Front-end</sub>
      </td>
      <td align="center">
        <a href="https://github.com/EduardoSauber">
          <img src="https://github.com/EduardoSauber.png" width="115px;" style="border-radius: 50%;" alt="Foto de Eduardo Brito"/><br>
          <sub><b>Eduardo Brito</b></sub>
        </a><br>
        <sub><code>251020226</code></sub><br>
        <sub>Back-end & Infra</sub>
      </td>
      <td align="center">
        <a href="https://github.com/fabysoouza">
          <img src="https://github.com/fabysoouza.png" width="115px;" style="border-radius: 50%;" alt="Foto de Fabiana Reis"/><br>
          <sub><b>Fabiana Reis</b></sub>
        </a><br>
        <sub><code>251008526</code></sub><br>
        <sub>PO / Front-end</sub>
      </td>
    </tr>
    <tr>
      <td align="center">
        <a href="https://github.com/fgeorge07">
          <img src="https://github.com/fgeorge07.png" width="115px;" style="border-radius: 50%;" alt="Foto de Felipe George"/><br>
          <sub><b>Felipe George</b></sub>
        </a><br>
        <sub><code>251008535</code></sub><br>
        <sub>Front-end</sub>
      </td>
      <td align="center">
        <a href="https://github.com/JosefWojtyla">
          <img src="https://github.com/JosefWojtyla.png" width="115px;" style="border-radius: 50%;" alt="Foto de Josef Wojtyla"/><br>
          <sub><b>Josef Wojtyla</b></sub>
        </a><br>
        <sub><code>251023282</code></sub><br>
        <sub>SM / Back-end & Infra</sub>
      </td>
      <td align="center">
        <a href="https://github.com/nerylucas">
          <img src="https://github.com/nerylucas.png" width="115px;" style="border-radius: 50%;" alt="Foto de Lucas Abdalla"/><br>
          <sub><b>Lucas Abdalla</b></sub>
        </a><br>
        <sub><code>251012304</code></sub><br>
        <sub>Front-end</sub>
      </td>
      <td align="center">
        <a href="https://github.com/pefidelis">
          <img src="https://github.com/pefidelis.png" width="115px;" style="border-radius: 50%;" alt="Foto de Paulo Eduardo"/><br>
          <sub><b>Paulo Eduardo</b></sub>
        </a><br>
        <sub><code>242015325</code></sub><br>
        <sub>Back-end & Infra</sub>
      </td>
    </tr>
  </table>
</div>

---

## Documentação do projeto

A documentação completa com Documento de Visão, Documento de Arquitetura, Casos de Teste, atas de reunião e acompanhamento semanal de cada Sprint está disponível no GitHub Pages:

🔗 **[Acessar a documentação no GitHub Pages](https://fga0138-mds-ajax.github.io/2026.2-T02-Dijkstra/)**
