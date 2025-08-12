describe("Bienvenido al curso de Cypress sección 1", () => {

    it("Mi primer Test -> Hola mundo", () => {
        cy.log("Hola mundo")
        cy.wait(4000)
    })

    it("Segundo test -> campo name", () => {
        cy.visit("https://demoqa.com/text-box")
        cy.get("#userName").type("Diana")
        cy.wait(4000)
    })

})
