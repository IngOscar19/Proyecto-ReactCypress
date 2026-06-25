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
    it('Deberia realizar una prueba en2 desde inicio de sesion hasta el cierre' , () => {
        //ingresa el usuario y lo verifica
        cy.get('[name="username"]').type('Admin');
        cy.get('[name="username"]').should('have.value', 'Admin');
        //ingresa la contraseña y la verifica 
        cy.get('[name="password"]').type('admin123');
        cy.get('[name="password"]').should('have.value', 'admin123');


        cy.get('.oxd-button').click();
        cy.get(':nth-child(6) > .oxd-main-menu-item > .oxd-text').click();

        //cambiar info del empleado
        cy.get('[name="firstName"]').clear();
        cy.get('[name="firstName"]').type('Oscar');

        cy.get('[name="middleName"]').clear();
        cy.get('[name="middleName"]').type('Espinosa');

        cy.get('[name="lastName"]').clear();
        cy.get('[name="lastName"]').type('Romero');

        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input')
        .clear()
        .type('2026-06-24{enter}').click();

        cy.get(':nth-child(5) > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text')
        .click();
        cy.get('.oxd-select-dropdown').contains('Mexican').click();

        //veriificar que los cambios se realizaron correctamente
        cy.get('[name="firstName"]').should('have.value', 'Oscar');
        cy.get('[name="middleName"]').should('have.value', 'Espinosa');
        cy.get('[name="lastName"]').should('have.value', 'Romero');
        cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input')
        .should('have.value', '2026-24-06');
        cy.get(':nth-child(5) > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text')
        .should('have.text', 'Mexican');

        cy.get(':nth-child(1) > .oxd-form > .oxd-form-actions > .oxd-button').click();
        cy.get('.oxd-toast').should('be.visible').contains('Successfully Updated');

        cy.get('.oxd-userdropdown-tab').click();
        cy.get(':nth-child(4) > .oxd-userdropdown-link').click();



    })
     it.only('Deberia hacer una prueba e2n para agregar un nuevo usuario con inicio y cierre de sesion' , () => {
        cy.get('[name="username"]').type('Admin');
        cy.get('[name="username"]').should('have.value', 'Admin');
        //ingresa la contraseña y la verifica 
        cy.get('[name="password"]').type('admin123');
        cy.get('[name="password"]').should('have.value', 'admin123');


        cy.get('.oxd-button').click();
        cy.get(':nth-child(1) > .oxd-main-menu-item').click();

        //agregar un nuevo usuario
          cy.get('.orangehrm-header-container button').click();

            // User Role
            cy.get('.oxd-select-text').first().click();
            cy.get('.oxd-select-dropdown')
            .contains('Admin')
            .click();

            // First Name
            cy.get('input[placeholder="Type for hints..."]').type('O')
            cy.contains('.oxd-autocomplete-option', 'Amelia Brown').click()

            // Status
            cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();
            cy.get('.oxd-select-dropdown')
            .contains('Enabled')
            .click();

            // Username
            cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('Amelia1234');

            // Password
            cy.get('input[type="password"]').first().type('Amelia1234');
            cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('Amelia1234');

            //guardar usuario
            cy.get('.oxd-button--secondary').click();
            cy.get('.oxd-toast').should('be.visible').contains('Successfully Saved');

            //cerrar sesion
            cy.get('.oxd-userdropdown-tab').click();
            cy.get(':nth-child(4) > .oxd-userdropdown-link').click();


    })
})