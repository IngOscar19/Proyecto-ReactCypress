describe('Pruebas del formulario de series', () => {
    it('Deberia interceptar la solicitud Post del formulario y mostrar un mensaje', () => {
        cy.intercept('POST', 'https://peticiones.online/api/series', {
            statusCode:200,
            body: {
                id: 123, 
                message: 'Serie agregada correctamente'
            }
        }).as('crearSerie')
        cy.visit(' http://localhost:5173/')
        cy.get('[name="title"]').type('Breaking Bad')
        cy.get('[name="creator"]').type('Vince Gilligan')
        cy.get('[name="rating"]').type('9')
        cy.get('[name="dates"]').type('2008-01-20')
        cy.get('[name="image"]').type('https://upload.wikimedia.org/wikipedia/en/6/61/Breaking_Bad_title_card.png')
        cy.get('[name="channel"]').type('AMC')
        cy.get('.btn').click();

        cy.wait('@crearSerie').then((interception) => {
            expect(interception.request.body.title).to.equal('Breaking Bad')
            expect(interception.request.body.rating).to.equal('9')
        })
        cy.get('.alert').should('be.visible').and('contain.text', 'Se ha creado una nueva serie')
        cy.screenshot();
        

    })
})