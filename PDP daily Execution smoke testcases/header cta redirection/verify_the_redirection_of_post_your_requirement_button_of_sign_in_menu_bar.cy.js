describe('Verify redirection of Post Your Requirement under Sign In dropdown', () => {

  before(() => {
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('userDataCookie')
      ) return false;
    });
  });

  it('Should hover Sign In and click Post Your Requirement', () => {

    // Step 1: Visit PDP
    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html', {
      failOnStatusCode: false,
      timeout: 60000
    });

    // Step 2: Wait for page body to load
    cy.get('body', { timeout: 20000 }).should('be.visible');
    cy.scrollTo('top');
    cy.wait(1500); // Let header fully stabilize

    // Step 3: Identify correct "Sign In" variant and hover
    cy.get('body').then(($body) => {
      let selector = null;

      if ($body.find('#user_sign_in').length > 0) {
        selector = '#user_sign_in';
      } else if ($body.find('.ico-usr').length > 0) {
        selector = '.ico-usr';
      } else if ($body.find('a:contains("Sign In")').length > 0) {
        selector = 'a:contains("Sign In")';
      }

      if (!selector) {
        throw new Error('❌ Sign In button not found in any known header variant');
      }

      cy.log(`✅ Found Sign In using selector: ${selector}`);

      cy.get(selector, { timeout: 20000 })
        .scrollIntoView()
        .should('exist')
        .then(($el) => {
          if ($el.is(':hidden')) {
            cy.log('⚠️ Forcing Sign In to visible');
            cy.wrap($el).invoke(
              'attr',
              'style',
              'position: relative; z-index: 99999; display: block; visibility: visible;'
            );
          }
        })
        .trigger('mouseover', { force: true });
    });

    // Step 4: Wait for dropdown to appear
    cy.wait(1200);

    // Step 5: Click "Post Your Requirement"
    cy.get('.post_buy_req.h_ic2', { timeout: 20000 })
      .should('exist')
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Step 6: Verify redirected URL
    cy.url({ timeout: 30000 }).should('include', 'buyer.indiamart.com/buyertools/postbl');
  });
});
