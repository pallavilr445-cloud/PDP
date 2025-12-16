describe('Buyer Message Center', () => {

  before(() => {
    // Ignore known IndiaMART JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('userDataCookie') ||
        err.message.includes('Suggester')
      ) {
        return false; // Prevent test failure
      }
    });
  });

  it('Verifies landing on Buyer message center page', () => {
    // Step 1: Go to PDP page
    cy.visit(
      'https://www.indiamart.com/proddetail/pvc-decorative-3d-wallpaper-26761056288.html?pos=3',
      { failOnStatusCode: false }
    );

    // Step 2: Ensure page loaded
    cy.url().should('include', 'pvc-decorative-3d-wallpaper');

    // Step 3: Click on the Messages CTA in header
    cy.get('#messageWid', { timeout: 8000 })
      .should('be.visible')
      .click({ force: true });

    // Step 4: Verify landing on Buyer Message Center page
    cy.url({ timeout: 15000 })
      .should('include', 'buyer.indiamart.com/enquiry/messagecentre');
  });
});
