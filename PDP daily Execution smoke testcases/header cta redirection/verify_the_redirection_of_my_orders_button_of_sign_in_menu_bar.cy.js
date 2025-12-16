describe('Verify redirection of My Orders under Sign In dropdown', () => {

  before(() => {
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('userDataCookie')
      ) return false;
    });
  });

  it('Should hover Sign In and click My Orders', () => {

    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html', {
      failOnStatusCode: false,
      timeout: 60000
    });

    cy.get('body', { timeout: 20000 }).should('be.visible');
    cy.scrollTo('top');
    cy.wait(2000);

    // 🧩 Smart Sign In detection
    cy.get('body', { timeout: 20000 }).then(($body) => {
      let selector = '#user_sign_in';
      if ($body.find('#user_sign_in').length === 0) {
        if ($body.find('.ico-usr').length > 0) selector = '.ico-usr';
        else if ($body.find('a:contains("Sign In")').length > 0) selector = 'a:contains("Sign In")';
        else throw new Error('❌ Sign In button not found in any variant');
      }

      cy.log(`✅ Found Sign In using selector: ${selector}`);
      cy.get(selector).scrollIntoView().should('exist').trigger('mouseover', { force: true });
    });

    cy.wait(1200);

    cy.contains('a', 'My Orders', { timeout: 20000 })
      .should('exist')
      .invoke('removeAttr', 'target')
      .click({ force: true });

    cy.url({ timeout: 30000 }).should((url) => {
      expect(
        url.includes('buyer.indiamart.com/login') ||
        url.includes('buyer.indiamart.com/buyertools/managebl/')
      ).to.be.true;
    });
  });
});
