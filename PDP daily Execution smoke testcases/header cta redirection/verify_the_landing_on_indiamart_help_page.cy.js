describe('Indiamart Help Test', () => {
  beforeEach(() => {
    cy.visit('https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html/');
  })

  it('Verify landing on help export page', () => {
     it('should navigate to help.indiamart.com when clicking help', () => {
    // Step 1: Click the "Help" link from the header
   cy.wait(15000)
    cy.get('h_ic13') // Uses class from <a> tag
      .should('have.attr', 'href')
      .and('include', 'help.indiamart.com')
      .click();

    // Step 2: Switch to new origin to test help.indiamart.com
    cy.origin('https://help.indiamart.com', () => {
      // Step 3: Validate we are on the help site
      cy.url().should('include', 'help.indiamart.com');
      cy.get('body').should('be.visible'); // Optional: basic page load check
    })
  })


  });
});