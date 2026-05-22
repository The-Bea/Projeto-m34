describe('Testes E2E para a Agenda de Contatos', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/');
    });

    it('Deve incluir um novo contato na lista', () => {
        cy.get('input[type="text"]').type('Bea Teste Cypress');
        cy.get('input[type="email"]').type('bea@teste.com');
        cy.get('input[type="tel"]').type('11988888888');
        cy.get('.adicionar').click();
        cy.contains('Bea Teste Cypress').should('be.visible');
    });

    it('Deve alterar um contato existente', () => {
        cy.get('.edit').first().click();
        cy.get('input[type="text"]').clear().type('Bea Nome Alterado');
        cy.get('.alterar').click();
        cy.contains('Bea Nome Alterado').should('be.visible');
    });

    it('Deve remover um contato da lista', () => {
        cy.get('.delete').first().click();
    });
});