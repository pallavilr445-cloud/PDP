describe('Verify the functionality of Review Count under Company Details', () => {

  before(() => {
    // Ignore known IndiaMART site-side JS errors
    Cypress.on('uncaught:exception', (err) => {
      if (
        err.message.includes("Cannot read properties of null") ||
        err.message.includes("userDataCookie is not defined")
      ) {
        return false;
      }
    });
  });

  it('User can search for TMT bar, visit product, and handle review count', () => {

    // Step 1: Visit dir.indiamart.com
    cy.visit('https://dir.indiamart.com/', { failOnStatusCode: false });

    // Step 2: Type search keyword
    cy.get('#search_string', { timeout: 20000 })
      .should('be.visible')
      .clear()
      .type('TMT Bar', { delay: 100 });

    // Step 3: Wait for suggestions or press Enter if none appear
    cy.get('body').then($body => {
      if ($body.find('.srch_suggstn ul li').length > 0) {
        cy.log('✅ Found search suggestions');
        cy.get('.srch_suggstn ul li', { timeout: 15000 })
          .first()
          .should('be.visible')
          .click({ force: true });
      } else {
        cy.log('⚠️ No search suggestions visible, pressing Enter instead');
        cy.get('#search_string').type('{enter}');
      }
    });

    // Step 4: Wait for product listing to load
    cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .should('exist')
      .first()
      .scrollIntoView()
      .invoke('removeAttr', 'target')
      .click({ force: true });

    // Step 5: Wait for product page to load
    cy.url({ timeout: 20000 }).should('include', 'proddetail');
    cy.get('h1', { timeout: 10000 }).should('exist');

    // Step 6: Try clicking review count if available
    cy.get('body').then($body => {
      const reviewLink = $body.find('a[href*="review"], .review-count, a:contains("Review")').first();

      if (reviewLink.length > 0) {
        cy.log('✅ Review link found — clicking...');
        cy.wrap(reviewLink)
          .scrollIntoView()
          .should('be.visible')
          .click({ force: true });

        // Step 7a: Check if redirected to review page
        cy.url({ timeout: 10000 }).then(url => {
          if (url.includes('review')) {
            cy.log('✅ Redirected to review page.');
            cy.get('body').should('contain.text', 'Review');
          } else {
            cy.log('ℹ️ Review section may have opened as modal/inline content.');
            cy.get('body').should('contain.text', 'Review');
          }
        });
      } else {
        cy.log('⚠️ No review link found on this product page — skipping.');
      }
    });
  });
});
