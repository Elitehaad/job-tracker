describe('Dashboard', () => {
  beforeEach(() => {
    cy.loginByApi();
    cy.visit('/');
  });

  it('shows stat cards', () => {
    cy.get('[data-cy=stat-total]').should('be.visible');
    cy.get('[data-cy=stat-APPLIED]').should('be.visible');
    cy.get('[data-cy=stat-INTERVIEW]').should('be.visible');
  });

  it('navigates to applications from nav', () => {
    cy.contains('nav a', 'Applications').click();
    cy.get('[data-cy=applications-page]').should('be.visible');
  });
});
