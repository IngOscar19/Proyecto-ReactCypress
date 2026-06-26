describe('Pruebas de la Lista de Series', () => {
    beforeEach(() => {
        cy.intercept('GET', 'https://peticiones.online/api/series', {
            fixture: 'series.json'
        }).as('getSeries')

        cy.visit('http://localhost:5173/')
    })

    it('Deberia de cargar todas las imágenes de las series', () => {
        cy.wait('@getSeries').then((interception) => {
            expect(interception.response.body).to.have.length(15)
        })
        cy.get('img').should('have.length', 15)
    })

    it('Debe mostrar un total de 15 títulos', () => {
        cy.wait('@getSeries').then((interception) => {
            expect(interception.response.body).to.have.length(15)
        })
        cy.get('h2').should('have.length', 16)
    })

    it('Debe encontrar el título "Stranger Things"', () => {
        cy.wait('@getSeries').then((interception) => {
            const serie = interception.response.body.find(s => s.title === 'Stranger Things')
            expect(serie).to.not.be.undefined
        })
        cy.contains('h2', 'Stranger Things').should('be.visible')
    })

    it('Debe encontrar el creador "Frank Darabont, Angela Kang"', () => {
        cy.wait('@getSeries').then((interception) => {
            const serie = interception.response.body.find(s => s.creator === 'Frank Darabont, Angela Kang')
            expect(serie).to.not.be.undefined
        })
        cy.contains('Frank Darabont, Angela Kang').should('be.visible')
    })

    it('Debe encontrar la puntuación "9.2"', () => {
        cy.wait('@getSeries').then((interception) => {
            const serie = interception.response.body.find(s => s.rating === 9.2)
            expect(serie).to.not.be.undefined
        })
        cy.contains('9.2').should('be.visible')
    })

    it('Debe encontrar el canal "Prime Video"', () => {
        cy.wait('@getSeries').then((interception) => {
            const serie = interception.response.body.find(s => s.channel === 'Prime Video')
            expect(serie).to.not.be.undefined
        })
        cy.contains('Prime Video').should('be.visible')
    })

    //captura final
    after(() => {
        cy.screenshot('resumen-final-lista-series')
    })
})