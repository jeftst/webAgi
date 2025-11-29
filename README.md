Testes Automatizados – Blog Agi

Automação de testes end-to-end utilizando Cypress, JavaScript, interceptações de rede e geração de relatórios com Mochawesome.

Este projeto valida funcionalidades do Blog Agi, incluindo:

Pesquisa sem resultados

Pesquisa retornando todos os artigos

Pesquisa por artigo específico

🛠 Pré-requisitos

Certifique-se de que as seguintes ferramentas estão instaladas:

✔ Node.js (versão LTS recomendada)

Baixe em:
https://nodejs.org/

Verifique a instalação:

node -v
npm -v

📦 Instalação do Projeto

Clone o repositório e instale as dependências:

git clone <seu-repositorio>
cd <pasta-do-projeto>
npm install

🚀 Instalação do Cypress

Para instalar o Cypress:

npm install cypress --save-dev


Para abrir o Cypress:

npx cypress open


Para rodar em modo headless:

npx cypress run

📊 Instalação do Mochawesome (Relatórios)

Instale as dependências:

npm install mochawesome mochawesome-merge mochawesome-report-generator --save-dev

Configuração no cypress.config.js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,
    json: true
  },
  e2e: {
    setupNodeEvents(on, config) {},
  },
});

Gerar relatório consolidado

1️⃣ Após rodar os testes:

npx cypress run


2️⃣ Mesclar arquivos JSON:

npx mochawesome-merge cypress/reports/*.json > cypress/reports/report.json


3️⃣ Gerar HTML final:

npx mochawesome-report-generator cypress/reports/report.json


O relatório final será criado em:

cypress/reports/mochawesome.html


Gera Screenshots com o Resultado e Evidencia


🧪 Estrutura do Teste

O teste utiliza:

✔ Interceptações de rede para bloquear analytics
cy.intercept('GET', '**/collect**', { statusCode: 204 }).as('ga');
cy.intercept('POST', '**/collect**', { statusCode: 204 }).as('gaPost');

✔ Visita ao Blog Agi
cy.visit('https://blogdoagi.com.br/', { failOnStatusCode: false });

✔ Funções customizadas

cy.tryClickSearch()

cy.pesquisaArtigo()

cy.existeNoResults()

📝 BDD – Cenários em Gherkin

Abaixo está o BDD completo baseado nos três cenários do seu código:

Funcionalidade: Pesquisa no Blog Agi
Contexto:

Dado que o usuário acessa o Blog Agi
E a página inicial é carregada com sucesso
E todos os eventos de analytics são interceptados

Cenário: Pesquisa por artigo inexistente

Dado que o usuário abre o campo de busca
Quando pesquisar pelo termo "999"
Então a mensagem "Lamentamos, mas nada foi encontrado..." deve ser exibida
E nenhum artigo deve ser retornado

Cenário: Pesquisa retornando todos os artigos

Dado que o usuário abre o campo de busca
Quando pesquisar com o campo vazio
Então a busca deve retornar uma lista de artigos
E a mensagem de "nenhum resultado" não deve ser exibida

Cenário: Pesquisa por artigo específico

Dado que o usuário abre o campo de busca
Quando pesquisar pelo artigo
"Agibank tem rating elevado para ‘brAA-’ por agência S&P"
Então o artigo correspondente deve ser exibido
E o título da página deve ser igual ao texto pesquisado

▶ Como Executar os Testes

Em modo interativo:

npx cypress open


Em modo headless:

npx cypress run


Gerar relatório:

npm run report