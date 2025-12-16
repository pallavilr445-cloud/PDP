describe('Verify the functionality of submit requirement cta', () => {
  before(() => {
    // Ignore known IndiaMART site errors so they don't break Cypress
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null (reading 'postMessage')") ||
        err.message.includes("userDataCookie is not defined")
      ) {
        return false; // prevent Cypress from failing the test
      }
    });
  });

  it('User can search for a product and land on its PDP page', () => {
    cy.visit('https://www.indiamart.com/');

    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('TMT Bar{enter}');

    cy.wait(3000);

    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .should('have.length.greaterThan', 0)
      .first()
      .should('be.visible')
      .invoke('removeAttr', 'target') // stay in same tab
      .click();

    cy.url().should('include', 'proddetail');
    cy.get('h1').should('exist');

    // Try clicking on a product image if available
    cy.get('.product-image img, .prdt-img img, img', { timeout: 10000 })
      .first()
      .should('be.visible')
      .click();
  });
});
