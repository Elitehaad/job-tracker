/**
 * Custom Cypress commands shared across all test files.
 * Add reusable actions here to avoid repeating code in tests.
 */

/**
 * Logs in by calling the API directly instead of going through the UI.
 * This is faster and keeps non-auth tests focused on their own feature.
 * The token is stored in localStorage to simulate a logged-in session.
 */
Cypress.Commands.add('loginByApi', (email = 'demo@example.com', password = 'password123') => {
  cy.request('POST', '/api/auth/login', { email, password }).then(({ body }) => {
    window.localStorage.setItem(
      'auth-storage',
      JSON.stringify({ state: { token: body.token, user: body.user }, version: 0 })
    );
  });
});

/**
 * Fills and submits the application form modal.
 * Only fills fields that are provided — skips undefined ones.
 */
Cypress.Commands.add('fillApplicationForm', (data) => {
  if (data.company)  cy.get('[data-cy=input-company]').clear().type(data.company);
  if (data.role)     cy.get('[data-cy=input-role]').clear().type(data.role);
  if (data.status)   cy.get('[data-cy=select-status]').select(data.status);
  if (data.location) cy.get('[data-cy=input-location]').clear().type(data.location);
  if (data.salary)   cy.get('[data-cy=input-salary]').clear().type(data.salary);
  cy.get('[data-cy=submit-application]').click();
});
