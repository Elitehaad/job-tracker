describe('Applications', () => {
  beforeEach(() => {
    cy.loginByApi();
    cy.visit('/applications');
  });

  it('shows the applications page', () => {
    cy.get('[data-cy=applications-page]').should('be.visible');
    cy.get('[data-cy=btn-add-application]').should('be.visible');
  });

  it('creates a new application', () => {
    cy.get('[data-cy=btn-add-application]').click();
    cy.get('[data-cy=modal]').should('be.visible');

    cy.fillApplicationForm({
      company: 'Cypress Inc',
      role: 'QA Engineer',
      status: 'APPLIED',
      location: 'Remote',
    });

    cy.get('[data-cy=modal]').should('not.exist');
    cy.contains('[data-cy=application-card]', 'Cypress Inc').should('be.visible');
  });

  it('filters applications by status', () => {
    cy.get('[data-cy=filter-status]').select('INTERVIEW');
    cy.get('[data-cy=application-card]').each(($card) => {
      cy.wrap($card).contains('Interview');
    });
  });

  it('searches applications by company name', () => {
    cy.get('[data-cy=search-input]').type('Google');
    cy.get('[data-cy=application-card]').each(($card) => {
      cy.wrap($card).find('[data-cy=app-company]').invoke('text')
        .should('match', /google/i);
    });
  });

  it('edits an existing application', () => {
    cy.get('[data-cy=application-card]').first().find('[data-cy=btn-edit]').click();
    cy.get('[data-cy=modal]').should('be.visible');
    cy.get('[data-cy=select-status]').select('INTERVIEW');
    cy.get('[data-cy=submit-application]').click();
    cy.get('[data-cy=modal]').should('not.exist');
  });

  it('deletes an application', () => {
    cy.get('[data-cy=application-card]').then(($cards) => {
      const initialCount = $cards.length;
      cy.get('[data-cy=application-card]').first().find('[data-cy=btn-delete]').click();
      cy.on('window:confirm', () => true);
      cy.get('[data-cy=application-card]').should('have.length', initialCount - 1);
    });
  });
});
