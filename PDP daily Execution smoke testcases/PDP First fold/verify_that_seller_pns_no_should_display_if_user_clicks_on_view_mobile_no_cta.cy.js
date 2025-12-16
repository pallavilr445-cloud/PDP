// cypress/e2e/view-mobile-number.cy.js

describe('Verify View Mobile Number CTA under Company Details', () => {

  before(() => {
    // Ignore known IndiaMART JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null") ||
        err.message.includes("userDataCookie is not defined")
      ) return false;
    });
  });

  it('User can search for TMT bar and click View Mobile Number CTA', () => {

    // Step 1: Visit IndiaMART directory
    cy.visit('https://dir.indiamart.com/', { failOnStatusCode: false });

    // Step 2: Type 'TMT Bar' in search bar
    cy.get('#search_string', { timeout: 20000 })
      .should('be.visible')
      .clear()
      .type('TMT Bar', { delay: 100 });

    // Step 3: Handle search suggestion or fallback
    cy.get('body').then($body => {
      if ($body.find('.srch_suggstn ul li').length > 0) {
        cy.get('.srch_suggstn ul li', { timeout: 15000 }).first().click({ force: true });
      } else {
        cy.get('#search_string').type('{enter}');
      }
    });

    // Step 4: Click the first product link
    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .first()
      .scrollIntoView()
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Step 5: Wait for product page to load
    cy.url({ timeout: 20000 }).should('include', 'proddetail');
    cy.get('h1', { timeout: 10000 }).should('exist');

    // Step 6: Hide sticky headers/overlays if any
    cy.get('header, .sticky-banner, .overlay').then($el => {
      if ($el.is(':visible')) {
        cy.wrap($el).invoke('hide');
      }
    });

    // Step 7: Click "View Mobile Number" CTA
    cy.contains(/View Mobile Number/i, { timeout: 20000 })
      .scrollIntoView({ block: 'center' })
      .click({ force: true });

    // Step 8: Close login popup if exists
    cy.get('body', { timeout: 5000 }).then($body => {
      if ($body.find('.modal, .popup, #loginBox, .overlay').length > 0) {
        cy.get('.close, .popupClose, .modal-close, #clsBtn')
          .click({ multiple: true, force: true });
      }
    });
  });

});
