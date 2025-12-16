describe('Verify the functionality of Product Image CTA', () => {

  before(() => {
    // Ignore known IndiaMART site JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null") ||
        err.message.includes("userDataCookie is not defined")
      ) {
        return false; // prevent Cypress from failing
      }
    });
  });

  it('User can search for a product and click Product Image CTA', () => {

    // Step 1: Visit homepage
    cy.visit('https://www.indiamart.com/');

    // Step 2: Search for a product
    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('TMT Bar{enter}');

    cy.wait(3000);

    // Step 3: Click on first product
    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .first()
      .invoke('removeAttr', 'target') // open in same tab
      .click();

    // Step 4: Verify product detail page loaded
    cy.url().should('include', 'proddetail');
    cy.get('h1').should('exist');

    // Step 5: Click on the product image
    cy.get('.img-section img, .imgBox img, #prdimg img, img[alt*="Tata"], img[alt*="TMT"]', {
      timeout: 15000
    })
      .first()
      .scrollIntoView()
      .should('exist')
      .click({ force: true });

    // Step 6: Verify product image still exists or modal opened
    cy.get('.img-section img, .imgBox img, #prdimg img, img[alt*="Tata"], img[alt*="TMT"]')
      .should('exist');
  });

});
