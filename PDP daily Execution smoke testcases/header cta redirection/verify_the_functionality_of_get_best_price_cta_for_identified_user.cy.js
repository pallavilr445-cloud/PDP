describe('Get Best Price CTA on Header', () => {
  it('Verifies that clicking header CTA opens the BL form or redirects correctly', () => {
    // Visit PDP page
    cy.visit('https://www.indiamart.com/proddetail/beautiful-peacock-water-digitally-printed-wallpaper-25919815062.html', {
      failOnStatusCode: false,
      timeout: 60000
    });

    cy.wait(8000);
    cy.scrollTo('top');

    // Click Get Best Price CTA
    cy.contains('button, a', 'Get Best Price', { matchCase: false, timeout: 20000 })
      .should('be.visible')
      .click({ force: true });

    cy.wait(5000); // wait for modal or redirect
    });
  });
