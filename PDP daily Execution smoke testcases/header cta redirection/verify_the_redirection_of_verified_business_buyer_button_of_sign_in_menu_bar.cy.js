describe('Verify the Verified business cta redirection', () => {
  before(() => {
    // Prevent IndiaMART site JS errors from breaking Cypress tests
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('$ is not defined') ||
        err.message.includes("Cannot read properties of null (reading 'postMessage')") ||
        err.message.includes('userDataCookie is not defined')
      ) {
        return false; // Ignore these specific errors
      }
    });
  });

  it('should search and open first product', () => {
    cy.visit('https://www.indiamart.com/');

    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('TMT Bar{enter}');

    cy.wait(3000);

    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .should('have.length.greaterThan', 0)
      .first()
      .should('be.visible')
      .invoke('removeAttr', 'target') // open in same tab
      .click();

    cy.url().should('include', 'proddetail');
    cy.get('h1').should('exist');
  });
});
