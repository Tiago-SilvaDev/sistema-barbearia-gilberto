# ✂️ Barbearia do Gilberto — Front-end

**Aplicação web para agendamento e gerenciamento de serviços de barbearia.**

Interface desenvolvida com Angular e TypeScript, integrada a uma API REST construída com Java e Spring Boot.

O sistema permite que clientes realizem agendamentos de forma prática, consultem serviços e profissionais e acompanhem seus horários. Também oferece uma área administrativa com funcionalidades de gestão.

<p align="center">
  <a href="https://sistema-barbearia-gilberto.vercel.app/">
    <strong>🌐 Acessar aplicação publicada</strong>
  </a>
</p>

---

## 📸 Demonstração

> Imagens da aplicação serão adicionadas nesta seção.

Sugestão de capturas:
- Página inicial.
- Listagem de serviços.
- Tela de agendamento.
- Meus agendamentos.
- Painel administrativo.

---

## 🚀 Funcionalidades

### Área do cliente

- Cadastro de usuários.
- Login e autenticação.
- Consulta de serviços e preços.
- Visualização de profissionais.
- Consulta de horários disponíveis.
- Agendamento de serviços.
- Visualização dos próprios agendamentos.
- Cancelamento de agendamentos.
- Reagendamento.
- Consulta e atualização do perfil.

### Área administrativa

- Painel administrativo.
- Visualização da agenda do dia.
- Consulta de agendamentos.
- Consulta de clientes.
- Indicadores de novos clientes.
- Acompanhamento de faturamento.

### Experiência do usuário

- Interface responsiva.
- Navegação adaptada ao perfil do usuário.
- Componentes do Angular Material.
- Identidade visual com tema escuro e detalhes dourados.
- Integração com API REST.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Angular | Desenvolvimento da aplicação |
| TypeScript | Linguagem principal |
| Angular Material | Componentes de interface |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| RxJS | Programação reativa |
| Git | Controle de versão |

---

## 🏗️ Arquitetura

O front-end utiliza uma arquitetura baseada em componentes e serviços do Angular.

As responsabilidades são organizadas da seguinte maneira:

- **Components:** responsáveis pela interface e interação com o usuário.
- **Services:** centralizam a comunicação com a API.
- **Routes:** organizam a navegação entre páginas.
- **Guards:** controlam o acesso às rotas protegidas.
- **Interfaces e Models:** definem a estrutura dos dados utilizados pela aplicação.

### Integração

A aplicação realiza requisições HTTP para consumir os recursos disponibilizados pelo back-end.

```mermaid
flowchart LR
    A[Usuário] --> B[Angular]
    B --> C[Components]
    C --> D[Services]
    D -->|HTTP| E[API REST]
    E --> D
    D --> C
```

---

## ⚙️ Executando localmente

### Pré-requisitos

- Node.js
- npm
- Angular CLI
- Git

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar a pasta

```bash
cd NOME_DA_PASTA
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Configurar a URL da API

Configure o endereço do back-end no ambiente utilizado pela aplicação.

Para execução local, normalmente será:

```text
http://localhost:8080
```

### 5. Executar a aplicação

```bash
ng serve
```

A aplicação estará disponível em:

```text
http://localhost:4200
```

---

## 🌐 Deploy

O front-end está hospedado na Vercel.

**Aplicação publicada:**

https://sistema-barbearia-gilberto.vercel.app/

---

## 🔗 Projetos relacionados

- **Back-end:** [barbearia-gilberto-backend](https://github.com/Tiago-SilvaDev/barbearia-gilberto-backend)

---

## 👨‍💻 Desenvolvedor

**Tiago da Silva Andrade**

Estudante de Ciência da Computação, interessado em desenvolvimento Full Stack, construção de aplicações web e soluções utilizando Java, Spring Boot e Angular.

[GitHub](https://github.com/Tiago-SilvaDev)

---

<p align="center">
  Desenvolvido com dedicação e aprendizado contínuo.
</p>

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
