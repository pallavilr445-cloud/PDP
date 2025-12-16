describe('Verify redirection of Home under Sign In dropdown', () => {

  before(() => {
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('userDataCookie')
      ) return false;
    });
  });

  it('Should hover on Sign In and click Home', () => {

    cy.visit(
      'https://www.indiamart.com/proddetail/construction-service-2857510644348.html?',
      { failOnStatusCode: false }
    );

    cy.get('body', { timeout: 20000 }).should('be.visible');
    cy.wait(3000);

    const signInSelector = '#user_sign_in, #u_nav_signin, .hm_user, .nav_signin';

    // Wait until Sign In appears in DOM
    cy.get(signInSelector, { timeout: 10000 }).should('exist');

    // ---------- ⭐ FIX: Activate Sticky Header ----------
    cy.scrollTo(0, 200);      // small scroll down triggers sticky header
    cy.wait(800);
    cy.scrollTo('top');       // go back up so Sign In becomes visible
    cy.wait(800);

    // ---------- ⭐ FIX: Force the header element visible ----------
    cy.get(signInSelector)
      .scrollIntoView()
      .should('exist')
      .invoke('attr', 'style', 'position: relative; z-index: 99999; display: block;')
      .trigger('mouseover', { force: true });

    cy.wait(1200);

    // Click Home
    cy.get('.ch_my_dash.h_ic1', { timeout: 8000 })
      .should('exist')
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Verify
    cy.url({ timeout: 20000 }).should('include', 'buyer.indiamart.com/login');
  });
});
