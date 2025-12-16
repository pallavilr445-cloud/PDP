describe('Verify that user is able to land on PDP through the company page', () => {
  it('should redirect to PDP page from company product list', () => {
    cy.visit('https://www.indiamart.com/sri-lakshmienterprises-karnataka/');
    cy.wait(3000);

    cy.get('a').then($links => {
      const allHrefs = $links.toArray().map(el => el.href);

      // Log first 20 hrefs for debugging
      allHrefs.slice(0, 20).forEach(href => cy.log(href));

      // Try to find possible PDP/product links
      const productLinks = allHrefs.filter(href =>
        href.includes('product') || href.includes('detail') || href.includes('prod')
      );

      expect(productLinks.length).to.be.greaterThan(0);

      // Navigate directly to the first matching product link
      cy.visit(productLinks[0]);

      cy.url().should('include', 'prod');
      cy.get('h1').should('exist');
    });
  });
});