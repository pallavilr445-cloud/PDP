describe('IndiaMART Product Page - Enter Quantity', () => {
  it('should click quantity field and enter 1', () => {
    cy.visit(
      'https://www.indiamart.com/proddetail/tata-tiscon-10mm-tmt-rebars-2855886579312.html',
      { failOnStatusCode: false }
    );

    cy.get('body', { timeout: 15000 }).should('be.visible');

    // ✅ Directly target the exact input field
    cy.get('#quantity-input', { timeout: 10000 })
      .scrollIntoView()
      .click({ force: true }) // bypass overlay
      .clear({ force: true }) // bypass overlay
      .type('1', { force: true }) // bypass overlay
      .should('have.value', '1');
  });
});

