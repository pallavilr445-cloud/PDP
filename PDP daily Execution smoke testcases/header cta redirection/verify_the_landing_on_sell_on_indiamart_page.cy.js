describe('IndiaMART: Click Sell CTA', () => {
it('clicks Sell in header', () => {
// Step 1: Go to IndiaMART homepage
cy.visit('https://dir.indiamart.com');

// Step 2: Type "shoes" into the search box and submit
cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

// Step 3: Get the current URL of the search results page
cy.url().then((searchPageUrl) => {
cy.log('Search page URL:', searchPageUrl);

//step 5: land on PDP page
cy.get('a[href*="proddetail"]', { timeout: 20000 })
      .should('have.length.greaterThan', 0)
      .first()
      .should('be.visible')
      .invoke('removeAttr', 'target')
      .click();

    cy.url().should('include', 'proddetail');
    cy.get('h1').should('exist');
cy.get('#ch_sell')
  .should('be.visible')
  .click();
});
})
});