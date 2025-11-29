Cypress.on('uncaught:exception', () => false)
describe('Botão de pesquisa Blog Agi.', () => {
  beforeEach(() => {
  cy.intercept('GET', '**/collect**', { statusCode: 204 }).as('ga')
  cy.intercept('POST', '**/collect**', { statusCode: 204 }).as('gaPost')
  cy.intercept('**/amp**', { statusCode: 200 }).as('amp')
  cy.intercept('**clarity**', { statusCode: 204 }).as('clarity')
  cy.intercept('*analytics*', { statusCode: 200 }).as('analytics')
  cy.visit('https://blogdoagi.com.br/', { failOnStatusCode: false })
  cy.wait(5000);
})
  it('Pesquisar artigos não encontrados.', () => {
    cy.get('header', { timeout: 8000 }).should('be.visible')

    cy.tryClickSearch().then(() => {
    cy.pesquisaArtigo('999')
    });
    cy.existeNoResults().then((existe) => {
    expect(existe).to.eq(true); 
    });
    cy.get('.page-content > p').should('have.text', 'Lamentamos, mas nada foi encontrado para sua pesquisa, tente novamente com outras palavras.')
    cy.log('Artigo não encontrado!')
  });

    it('Pesquisar todos os artigos.', () => {
    cy.get('header', { timeout: 8000 }).should('be.visible')

    cy.tryClickSearch().then(() => {
    cy.pesquisaArtigo('')
    });
    cy.existeNoResults().then((existe) => {
    expect(existe).to.eq(false); 
    });
    cy.log('Artigos encontrado!')
  });

  it('Pesquisar artigo especifico.', () => {
    cy.get('header', { timeout: 8000 }).should('be.visible')

    cy.tryClickSearch().then(() => {
    cy.pesquisaArtigo('Agibank tem rating elevado para ‘brAA-’ por agência S&P{enter}')
    });
    cy.existeNoResults().then((existe) => {
    expect(existe).to.eq(false); 
    });
    cy.get('.entry-title').should('have.text', 'Agibank tem rating elevado para ‘brAA-’ por agência S&P')
    cy.log('Artigo especifico encontrado!')
  })
})