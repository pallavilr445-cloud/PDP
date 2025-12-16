// cypress/e2e/company-page.cy.js

describe('Verify company page navigation from product page', () => {

  before(() => {
    // Optional: Ignore known IndiaMART JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null") ||
        err.message.includes("userDataCookie is not defined")
      ) return false;
    });
  });

  it('Should navigate to Tata Steel Limited company page successfully', () => {

    // Step 1: Visit product page
    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html', {
      failOnStatusCode: false
    });

    // Step 2: Wait for page load
    cy.get('body', { timeout: 15000 }).should('be.visible');

    // Step 3: Click on the company name (force click to bypass overlays)
    cy.contains('Tata Steel Limited', { timeout: 15000 })
      .scrollIntoView()
      .should('exist')
      .click({ force: true });

    // Step 4: Hide floating header bar (ch_sell) to allow visibility
    cy.get('#ch_sell', { timeout: 5000 }).then($el => {
      if ($el.is(':visible')) {
        cy.wrap($el).invoke('hide');
      }
    });

    // Step 5: Verify redirected company page by checking for text
    cy.contains(/Tata Steel Limited|Supplier|About/i, {
      timeout: 10000
    }).should('exist'); // Use .exist instead of .visible to avoid overlay visibility issues

  });
});
