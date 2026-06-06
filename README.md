# Projeto Individual: Currículo Online DS881

Este repositório é um **template** para a atividade prática individual da disciplina DS881. O objetivo é aplicar conceitos de conteinerização, automação de pipeline CI/CD e governança de código em um cenário de projeto real (seu currículo ou portfólio profissional).

## Instruções para Início

Para iniciar o seu trabalho, siga estes passos:

1. Clique no botão verde **"Use this template"** e selecione **"Create a new repository"**.
2. Nomeie o repositório como `ds881-curriculo-GRR99999999`.
3. Certifique-se de que a visibilidade seja **Public**.
4. Configure a proteção da branch `main` imediatamente (instruções na seção 2.2).

---

## 1. Objetivo
Desenvolver e publicar um currículo profissional ou portfólio pessoal utilizando o GitHub Pages. O projeto deve demonstrar o domínio de ferramentas de conteinerização, automação de pipeline CI/CD e governança de código via fluxos de trabalho estruturados, mesmo em um ambiente de desenvolvimento individual.

## 2. Requisitos Técnicos

### 2.1. Tecnologia e Stack
* **Aplicação:** O site deve ser estático. É livre a escolha entre HTML/CSS puro ou o uso de geradores de site estático (SSG) como Astro, Hugo ou Jekyll.
* **Hospedagem:** O deploy final deve ser realizado obrigatoriamente no GitHub Pages.

### 2.2. Conteinerização do Ambiente de Desenvolvimento (Docker)
O repositório deve fornecer a infraestrutura necessária para que o projeto possa ser editado e testado localmente sem a exigência de instalar as linguagens ou dependências base (como Node.js ou Ruby) no sistema operacional do hospedeiro.
* **Dockerfile:** Deve especificar uma imagem base adequada (ex: `node:alpine` ou `ruby:alpine`) e preparar o ambiente com as ferramentas necessárias para executar o gerador de site estático escolhido.
* **Docker Compose (`docker-compose.yml`):** Deve ser configurado para iniciar o servidor de desenvolvimento nativo da ferramenta (ex: `vite dev`, `jekyll serve` ou `hugo server`).
* **Mapeamento de Volumes (Bind Mounts):** A configuração do Compose deve mapear o diretório local do código-fonte para o diretório de trabalho dentro do contêiner. Isso é obrigatório para garantir o funcionamento do *hot reload* (atualização automática no navegador ao salvar um arquivo).
* **Portas:** O servidor de desenvolvimento dentro do contêiner deve ser mapeado para responder na porta `8080` do localhost da máquina hospedeira.

### 2.3. Workflow de Git e Governança
Apesar de ser um projeto individual, o projeto deve seguir as boas prática do desenvolvimento com git:
* **Proteção de Branch:** A branch `main` deve estar configurada como protegida nas configurações do repositório.
* **Fluxo de Trabalho:** É proibido realizar *push* direto na `main`. Toda alteração deve ser feita em uma branch secundária (ex: `feat/nome-da-feature`) e integrada via **Pull Request (PR)**.
* **Critérios de Merge:** O merge para a `main` só deve ser permitido se o pipeline de CI estiver com status "verde" (sucesso).
* **Mensagens de Commit:** Devem seguir o padrão *Conventional Commits* (ex: `feat:`, `fix:`, `ci:`, `docs:`).

### 2.4. CI/CD (GitHub Actions)
Implementação de um workflow automatizado (`.github/workflows/main.yml`) contendo:
1.  **Linter/Static Analysis:** Verificação de sintaxe e padrões de código.
2.  **Build:** Validação de que a aplicação compila corretamente dentro do ambiente de CI.
3.  **Deploy:** Publicação automatizada no GitHub Pages disparada após o merge na branch `main`.

## 3. Documentação
O arquivo `README.md` deve conter:
1.  Link público do currículo em produção.
2.  Instruções detalhadas para execução do ambiente local via Docker.
3.  Prints ou descrição da configuração de proteção da branch `main` aplicada no GitHub.

## 4. Critérios de Avaliação

| Item | Peso |
| :--- | :--- |
| Configuração correta de Docker (Dockerfile e Compose) | 30% |
| Pipeline de CI/CD funcional (Lint, Build e Deploy) | 30% |
| Evidência de uso de Pull Requests e Branch Protection | 20% |
| Qualidade da documentação e histórico de commits | 10% |
| Funcionamento da aplicação no GitHub Pages | 10% |


---

## 5. Entrega e Avaliação

A entrega deve ser realizada através do formulário disponibilizado pelo professor, contendo o link do seu repositório público.

---

> **Atenção:** Não esqueça de anexar no final deste README ou na documentação do projeto um print comprovando que a regra de **Branch Protection** da `main` foi configurada no GitHub.

---

## 6. Documentação da Implementação

### Link em produção

O link do currículo está abaixo:

https://g3er.github.io/ds881-curriculo-GRR20246361/

### Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- Docker
- Docker Compose
- GitHub Actions
- GitHub Pages

### Execução local com Docker

Para executar o projeto localmente:

```bash
docker compose up --build
```

Para acessar no navegador:

```text
http://localhost:8080
```

Encerrando execução do container:

```bash
Ctrl + C
```

O `docker-compose.yml` vai fazer o mapeamento do diretório local e jogar dentro do container usando bind mount. Assim, as alterações que forem feitas localmente vão ser refletidas no ambiente de execução.

### Conteinerização

O ambiente de desenvolvimento foi conteinerizado com Docker.

Arquivos utilizados:

- `Dockerfile`
- `docker-compose.yml`

O `Dockerfile` usa a imagem `node:22-alpine` e instala o `live-server`, servidor responsável que vai executar o projeto localmente. O site pode ser aberto na porta `8080` e as mudanças feitas nos arquivos são atualizadas após save automaticamente.

O `docker-compose.yml` configura:

- build da imagem local;
- execução do serviço `curriculo`;
- porta `8080` do host mapeada para a porta `8080` do contêiner;
- bind mount do diretório do projeto para `/app`;
- servidor de desenvolvimento com recarregamento ao alterar arquivos locais.

### CI/CD

O projeto vai fazer a utilização do GitHub Actions para automatizar a validação, geração de artefato e deploy conforme o requisito.

O workflow está em:

```text
.github/workflows/main.yml
```

Etapas configuradas no pipeline:

1. Validação dos arquivos obrigatórios do projeto
2. Validação de sintaxe do HTML e CSS
3. Geração do artefato estático na pasta `dist`
4. Deploy automático no GitHub Pages após merge na branch `main`

O deploy executado somente depois das alterações integradas na branch `main`.

### Governança de código

A branch `main` foi configurada como protegida.

Regras aplicadas:

- Push direto na `main` não é permitido
- Alterações devem ser feitas em branches secundárias
- Integração deve ocorrer por Pull Request
- Pull Requests precisam passar pelo pipeline antes do merge
- A branch precisa estar atualizada antes do merge
- Force push e exclusão da branch `main` não são permitidos

### Fluxo de trabalho utilizado

O desenvolvimento foi organizado por issues, branches e Pull Requests.

Issues criadas:

- Issue #1: implementação inicial do currículo online
- Issue #2: configuração do ambiente Docker
- Issue #3: implementação do pipeline CI/CD
- Issue #4: atualização da documentação

Branches utilizadas:

- `feat/portfolio`
- `docker/ambiente-desenvolvimento`
- `ci/pipelineValidacaoDeploy`
- `docs/atualizarDocumentacao`

Pull Requests utilizados:

- PR #5: implementação inicial do currículo.
- PR #6: configuração do ambiente Docker.
- PR #7: implementação do pipeline CI/CD.
- PR #8: atualização da documentação.

### Evidências

Registradas evidências:

- Proteção da branch `main`.
- Pull Requests utilizados para integração.
- Pipeline CI/CD executado com sucesso.
- Deploy publicado no GitHub Pages.

#### Proteção da branch `main`

![Proteção da branch main](docs/evidencias/ProtecaoBranch.png)

#### Integração por Pull Request

![Pull Request utilizado para integração](docs/evidencias/TratamentoComPR.png)

#### Issue fechada automaticamente

![Issue fechada automaticamente](docs/evidencias/IssueFechada.png)

#### Pipeline CI/CD com sucesso

![Pipeline CI/CD executado com sucesso](docs/evidencias/PipelineSucesso.png)

### Estrutura principal do projeto

```text
.
├── .github/
│   └── workflows/
│       └── main.yml
├── assets/
├── docs/
│   └── evidencias/
│       ├── IssueFechada.png
│       ├── PipelineSucesso.png
│       ├── ProtecaoBranch.png
│       └── TratamentoComPR.png
├── Dockerfile
├── docker-compose.yml
├── index.html
├── script.js
├── MATHEUS_KRUGER_Curriculo.pdf
└── README.md

### Histórico de commits

As mensagens de commit seguem o padrão Conventional Commits:

- `feat: adiciona o meu portfolio profissional`
- `docker: configura ambiente de desenvolvimento`
- `ci: implementa pipeline para validação e deploy`
- `docs: atualiza documentação do projeto`