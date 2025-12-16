Cypress.on('uncaught:exception', (err) => {
  // Ignore known IndiaMART JS errors
  if (
    err.message.includes('Cannot read properties of null') ||
    err.message.includes('userDataCookie')
  ) return false;
});

describe('IndiaMART Product Page - Home button', () => {
  it('should open product page and click Home CTA under sign in menu', () => {
    // Step 1: Visit PDP
    cy.visit(
      'https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html',
      { failOnStatusCode: false }
    );

    // Step 2: Wait for page load
    cy.get('body', { timeout: 20000 }).should('be.visible');

    // Step 3: Close or hide any potential overlays/popups
    cy.get('body').then(($body) => {
      // Close cookie banner if present
      if ($body.find('#co_popup, .popup, .btn-close, .close').length) {
        cy.get('#co_popup, .popup, .btn-close, .close')
          .click({ multiple: true, force: true });
      }

      // Hide header overlay (ads / fixed nav)
      cy.window().then((win) => {
        win.document.querySelectorAll('*').forEach((el) => {
          if (getComputedStyle(el).position === 'fixed' && el.offsetHeight > 100) {
            el.style.display = 'none';
          }
        });
      });
    });

    // Step 4: Force display of Sign In (bypass overflow)
    cy.get('#user_sign_in', { timeout: 20000 })
      .scrollIntoView({ offset: { top: -100, left: 0 } })
      .should('exist')
      .then(($el) => {
        // If Cypress still marks it invisible, override via JS
        $el[0].style.zIndex = '9999';
        $el[0].style.display = 'block';
        $el[0].style.visibility = 'visible';
      });

    // Step 5: Hover and click Home link
    cy.get('#user_sign_in')
      .trigger('mouseover', { force: true });

    cy.wait(1000); // give dropdown a moment to appear

    cy.get('.ch_my_dash.h_ic1', { timeout: 10000 })
      .should('exist')
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Step 6: Verify redirect
    cy.url({ timeout: 20000 }).should('include', 'buyer.indiamart.com/login');
  });
});
