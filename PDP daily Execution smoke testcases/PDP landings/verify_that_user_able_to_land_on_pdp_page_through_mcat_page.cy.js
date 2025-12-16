// cypress/e2e/ayurvedic-product.cy.js

describe('IndiaMART Ayurvedic Product Navigation', () => {

  before(() => {
    // ✅ Ignore random IndiaMART JS exceptions
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes('Unexpected end of input') ||
        err.message.includes('Cannot read properties of null') ||
        err.message.includes('jquery2.js') ||
        err.message.includes('userDataCookie')
      ) {
        return false; // Prevent Cypress from failing the test
      }
    });
  });

  it('should open Ayurvedic Medicine category and navigate to first product', () => {

    // Step 1: Visit directory
    cy.visit('https://dir.indiamart.com/', { failOnStatusCode: false });
    cy.get('body', { timeout: 15000 }).should('be.visible');

    // Step 2: Click "Ayurvedic Medicine" link
    cy.contains('Ayurvedic Medicine', { timeout: 20000 })
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });

    // Step 3: Ensure results page loaded
    cy.location('pathname', { timeout: 30000 })
      .should(path => expect(path).to.match(/ayurvedic|search|impcat/i));

    cy.get('body', { timeout: 20000 }).should('be.visible');

    // Step 4: Click first product link inside results section
    cy.get('a[href*="proddetail"], #lst .cl a, .lst a, .product-container a', { timeout: 25000 })
      .first()
      .scrollIntoView()
      .should('be.visible')
      .invoke('removeAttr', 'target') // stay in same tab
      .click({ force: true });

    // Step 5: Verify product detail or supplier page loaded
    cy.location('pathname', { timeout: 20000 }).should(path =>
      expect(path).to.match(/proddetail|impcat|product/i)
    );

    cy.get('body', { timeout: 20000 })
      .contains(/Product|Supplier|About/i)
      .should('exist');

  });

});
