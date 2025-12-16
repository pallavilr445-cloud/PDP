Cypress.on('uncaught:exception', (err, runnable) => {
  return false; // ignore site JS errors
});

describe('IndiaMART Product Page - setting', () => {
  it('should open product page and click setting CTA under sign in menu', () => {
    cy.visit(
      'https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html',
      { failOnStatusCode: false }
    );

    cy.get('body', { timeout: 20000 }).should('be.visible');

    // ✅ Directly force show the dropdown
    cy.get('div.sign-hover-dropdn.Hd_dbn').invoke('show');

    // Now click Settings
    cy.get('a.h_ic6.stngs', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true });

    cy.url({ timeout: 20000 }).should('include', 'buyer.indiamart.com/settings/mysettings/');
  });
});
