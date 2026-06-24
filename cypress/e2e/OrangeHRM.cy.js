describe ('Test Suite Orange-HRM', () => {
    beforeEach( () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    });
    it('Deberian aparecer visibles', () => {
        cy.get('.orangehrm-login-branding > img').should('be.visible');
        cy.get('.oxd-text--h5').should('be.visible');
        cy.get('.oxd-sheet > :nth-child(1)').should('be.visible');
        //cy.get('.oxd-button').should('be-visible');
    })
    it('Deberia iniciar sesion' , () => {
        cy.get('[name="username"]').type('Admin');
        cy.get('[name="password"]').type('admin123');
         cy.get('.oxd-button').click;


    })
})