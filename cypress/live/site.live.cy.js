describe('Deployed BoxChartBuilder', () => {
  it('loads the page and its assets', () => {
    cy.visit('/');
    cy.contains('h1', 'Box Chart Builder').should('be.visible');
    cy.get('.grid-item').should('exist');

    cy.document().then((doc) => {
      const origin = new URL(Cypress.config('baseUrl')).origin;
      const assets = Array.from(doc.querySelectorAll('script[src], link[rel="stylesheet"]'))
        .map((element) => element.src || element.href)
        .filter((url) => new URL(url).origin === origin);
      assets.forEach((url) => cy.request(url).its('status').should('eq', 200));
    });
  });
});
