// cypress/e2e/search-product.cy.js

describe('IndiaMART Search and Product Navigation under sign in menu bar', () => {

  before(() => {
    // Optional: Ignore known IndiaMART JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null") ||
        err.message.includes("userDataCookie is not defined")
      ) return false;
    });
  });

  it('should search for TMT Bar and open the first product successfully', () => {

    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/', { failOnStatusCode: false });

    // Step 2: Type 'TMT Bar' in search bar and handle suggestions
    cy.get('#search_string', { timeout: 20000 })
      .should('be.visible')
      .clear()
      .type('TMT Bar', { delay: 100 });

    cy.get('body').then($body => {
      if ($body.find('.srch_suggstn ul li').length > 0) {
        cy.get('.srch_suggstn ul li', { timeout: 10000 })
          .first()
          .click({ force: true });
      } else {
        cy.get('#search_string').type('{enter}');
      }
    });

    // Step 3: Wait for search results page to load (handle .mp or .html)
    cy.location('pathname', { timeout: 20000 }).should(pathname => {
      expect(pathname).to.match(/\/search\.(html|mp|md|php)?$/, `Unexpected search path: ${pathname}`);
    });

    // Step 4: Wait for first product link to appear and click it
    cy.get('a[href*="proddetail"]', { timeout: 30000 })
      .should('have.length.greaterThan', 0)
      .first()
      .scrollIntoView()
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Step 5: Verify product detail page loaded
    cy.url({ timeout: 15000 }).should('include', 'proddetail');
    cy.get('h1', { timeout: 10000 }).should('exist');

  });

});
