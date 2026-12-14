describe('typing trainer', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('unlocks the next lesson only after a successful attempt', () => {
    cy.get('[aria-label^="Lesson 2:"]').should('be.disabled');
    cy.get('#prompt').invoke('text').then((text) => {
      cy.get('#typing-input').type(text, { delay: 0 });
    });
    cy.get('#feedback').should('contain', 'passed');
    cy.get('[aria-label^="Lesson 2:"]').should('not.be.disabled');
    cy.reload();
    cy.get('[aria-label^="Lesson 2:"]').should('not.be.disabled').click();
    cy.get('#lesson-number').should('contain', 'LESSON 2');
  });

  it('counts errors and keeps the next lesson locked on failure', () => {
    cy.get('#typing-input').type('xxxxxxxxxx', { delay: 0 });
    cy.get('#prompt').invoke('text').then((text) => {
      cy.get('#typing-input').type(text, { delay: 0 });
    });
    cy.get('#feedback').should('contain', 'Not quite');
    cy.get('[aria-label^="Lesson 2:"]').should('be.disabled');
    cy.get('#restart').click();
    cy.get('#completion').should('have.text', '0%');
  });

  it('accepts the US-International apostrophe dead key', () => {
    cy.window().then((window) => window.localStorage.setItem('typetrainer-unlocked', '6'));
    cy.reload();
    cy.get('[aria-label^="Lesson 6:"]').click();
    cy.get('#typing-input').trigger('keydown', { key: 'Dead', code: 'Quote' });
    cy.get('#prompt .typed').should('have.text', "'");
  });

  it('switches to Dutch and remembers the language', () => {
    cy.get('#language').select('nl');
    cy.get('html').should('have.attr', 'lang', 'nl');
    cy.get('#lesson-number').should('contain', 'LES 1');
    cy.get('#restart').should('have.text', 'Opnieuw beginnen');
    cy.reload();
    cy.get('#language').should('have.value', 'nl');
    cy.get('#feedback').should('contain', 'minder dan 5%');
    cy.get('#language').select('en');
    cy.get('#restart').should('have.text', 'Restart');
  });
});
