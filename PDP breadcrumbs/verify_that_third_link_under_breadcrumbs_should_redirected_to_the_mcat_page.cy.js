describe('Breadcrumbs third link redirection', () => {
  before(() => {
    Cypress.on('uncaught:exception', (err) => {
      if (err.message.includes("Cannot read properties of null")) {
        return false;
      }
    });
  });

  it('User can visit PDP and click the third breadcrumb link safely', () => {
    // Visit PDP directly
    cy.visit('https://www.indiamart.com/proddetail/6mm-ms-tmt-bars-13145570355.html?', {
      failOnStatusCode: false,
    });

    cy.url().should('include', 'proddetail');
    cy.get('h1', { timeout: 10000 }).should('exist');

    // ✅ Ensure page is fully stable before interacting
    cy.wait(2000);

    // ✅ Hide fixed headers temporarily before clicking
    cy.get('#header, #cssmenu1').then(($els) => {
      $els.css('display', 'none');
    });

    // ✅ Now safely click breadcrumb link
    cy.get('a.color5[href="https://dir.indiamart.com/impcat/tmt-bars.html"]', { timeout: 10000 })
      .should('exist')
      .click({ force: true });

    cy.url({ timeout: 10000 }).should('include', 'dir.indiamart.com');
  });
});
