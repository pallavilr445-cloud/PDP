describe('verify_that_indiamart_link_is_redirected_to_the_dir.indiamartcom', () => {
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

    // ✅ Fix: ensure element is not hidden behind sticky header
    cy.get('a.color5[href="https://dir.indiamart.com/"]', { timeout: 10000 })
      .scrollIntoView({ offset: { top: -100, left: 0 } }) // scroll a bit above to avoid header overlap
      .should('be.visible')
      .click({ force: true }); // safe override for header overlap

    cy.url().should('include', 'dir.indiamart.com');
  });
});
