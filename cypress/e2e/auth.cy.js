describe('Authentication', () => {
  it('redirects unauthenticated user to /login', () => {
    cy.visit('/');
    cy.url().should('include', '/login');
  });

  it('shows error on invalid credentials', () => {
    cy.visit('/login');
    cy.get('[data-cy=input-email]').type('wrong@example.com');
    cy.get('[data-cy=input-password]').type('wrongpassword');
    cy.get('[data-cy=submit-login]').click();
    cy.get('[data-cy=auth-error]').should('be.visible');
  });

  it('registers a new user and lands on dashboard', () => {
    const unique = `test_${Date.now()}@example.com`;
    cy.visit('/register');
    cy.get('[data-cy=input-name]').type('Test User');
    cy.get('[data-cy=input-email]').type(unique);
    cy.get('[data-cy=input-password]').type('password123');
    cy.get('[data-cy=submit-register]').click();
    cy.get('[data-cy=dashboard]').should('be.visible');
  });

  it('logs in with valid credentials and lands on dashboard', () => {
    cy.fixture('user').then(({ email, password }) => {
      cy.visit('/login');
      cy.get('[data-cy=input-email]').type(email);
      cy.get('[data-cy=input-password]').type(password);
      cy.get('[data-cy=submit-login]').click();
      cy.get('[data-cy=dashboard]').should('be.visible');
    });
  });
});
