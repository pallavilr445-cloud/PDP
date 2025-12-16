describe('Breadcrumbs second link redirection', () => {
  before(() => {
    Cypress.on('uncaught:exception', (err) => {
      if (err.message.includes("Cannot read properties of null")) {
        return false;
      }
    });
  });

  it('User can search for a product and land on its PDP page', () => {
    cy.visit('https://www.indiamart.com/');

    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('TMT Bar{enter}');

    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .first()
      .invoke('removeAttr', 'target')
      .click();

    cy.url().should('include', 'proddetail');
    cy.get('h1').should('exist');

    // ✅ Safe and stable breadcrumb click
    cy.get('a.color5[href="https://dir.indiamart.com/indianexporters/steel-bars-rods.html"]', { timeout: 10000 })
      .scrollIntoView({ offset: { top: -150, left: 0 } }) // move it away from sticky header
      .should('be.visible')
      .click({ force: true }); // bypass overlap safely

    cy.url().should('include', 'dir.indiamart.com');
  });
});
