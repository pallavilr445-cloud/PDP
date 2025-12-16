describe('Verify Ship With IndiaMART redirection', () => {

  before(() => {
    // Ignore known site JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('userDataCookie')
      ) return false;
    });
  });

  it('Should hover Sign In and click Ship with IndiaMART', () => {
    // Step 1: Visit product page
    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html', {
      failOnStatusCode: false,
      timeout: 60000
    });

    // Step 2: Wait for page to load
    cy.get('body', { timeout: 20000 }).should('be.visible');
    cy.scrollTo('top');
    cy.wait(2000); // give sticky header scripts time to settle

    // Step 3: Ensure Sign In is visible & safe to hover
    cy.get('body').then(($body) => {
      if ($body.find('#user_sign_in').length > 0) {
        cy.get('#user_sign_in', { timeout: 20000 })
          .scrollIntoView()
          .should('exist')
          .then(($el) => {
            // If hidden behind overlay, fix style temporarily
            if ($el.is(':hidden')) {
              cy.log('⚠️ Fixing hidden Sign In element style');
              cy.wrap($el).invoke(
                'attr',
                'style',
                'position: relative; z-index: 99999; display: block; visibility: visible;'
              );
            }
          })
          .trigger('mouseover', { force: true });
      } else {
        throw new Error('❌ Sign In button not found on page');
      }
    });

    // Step 4: Wait for dropdown animation
    cy.wait(1500);

    // Step 5: Click “Ship with IndiaMART”
    cy.get('#ship', { timeout: 10000 })
      .should('exist')
      .invoke('removeAttr', 'target') // open in same tab
      .click({ force: true });

    // Step 6: Verify redirect
    cy.url({ timeout: 20000 }).should('include', 'shipwith.indiamart.com');
  });
});
