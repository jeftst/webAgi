
Cypress.Commands.add('tryClickSearch', (retries = 5) => {

  if (retries === 0) {
    throw new Error('Botão de busca não respondeu as tentativas.');
  }

  cy.log(`Tentativa restante: ${retries}`);

  return cy.get('a.astra-search-icon')
    .click({ force: true })
    .then(() => {

      cy.wait(300);

      return cy.get('input.search-field', { timeout: 1000 })
        .should('be.visible')
        .then(() => {
          cy.log('Campo de busca abriu!');
          return cy.wrap(true);
        }, () => {
          cy.log('Campo não abriu, nova tentativa...');
          cy.wait(500);
          return cy.tryClickSearch(retries - 1);
        });

    });
});

Cypress.Commands.add('pesquisaArtigo',(pesquisa)=>{
    cy.get('input.search-field')
      .should('be.visible')
      .clear()
      .type(pesquisa, "{enter}")
      });


Cypress.Commands.add('validarResultadoPesquisa', () => {
  cy.get('body').then(($body) => {
    
    if ($body.find('section.no-results.not-found').length > 0) {
      cy.log('Nenhum resultado encontrado.');
    } else {
      cy.log('Resultados encontrados!');
    }

  });
});

Cypress.Commands.add('existeNoResults', () => {
  return cy.get('body').then(($body) => {
    const existe = $body.find('section.no-results.not-found').length > 0;
    return existe; 
  });
});

// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })