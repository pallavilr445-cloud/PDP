describe('Indiamart export Page Test', () => {
  beforeEach(() => {
    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html/');
  })

  it('Verify landing on Indiamart export page', () => {
     it('should navigate to export.indiamart.com when clicking Exporters', () => {
    // Step 1: Click the "Exporters" link from the header
   cy.wait(15000)
    cy.get('a.vepticn') // Uses class from <a> tag
      .should('have.attr', 'href')
      .and('include', 'export.indiamart.com')
      .click();

    // Step 2: Switch to new origin to test export.indiamart.com
    cy.origin('https://export.indiamart.com', () => {
      // Step 3: Validate we are on the Exporters site
      cy.url().should('include', 'export.indiamart.com');
      cy.get('body').should('be.visible'); // Optional: basic page load check
    })
  })


  });
});