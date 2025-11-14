describe('Examples spec', () => {
  
  beforeEach(()=>{
      // Run every time before executing any test
      cy.visit('/examples');
  })

  it('multi-page test', () => {
    cy.getDataTest('nav-why-cypress').click()
    cy.location('pathname').should("equal", '/')
    cy.wait(3000)
    cy.getDataTest('nav-examples').click()
    cy.location('pathname').should("equal", '/examples')
  })

  it('intercepts',() => {
    cy.intercept('POST','/examples',{
    fixture:'example.json '
    })

    cy.getDataTest("post-btn").click()
  })

  it.only("grudges",()=>{
    cy.contains('Add Grudge')
    cy.getDataTest('grudge-form').within(()=>{
     
      cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length',0)
      })
      

      cy.get('input').type('communication skills')
      cy.getDataTest('grudge-button').click()

       cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length',1)
      })

      cy.get("input").type('Atleast give two minute introduction')
      cy.getDataTest('grudge-button').click()

      cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').its(1).should('contain.text', 'Atleast give two minute introduction')
      })

      cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').its(1).within(()=>{
          cy.get("button").click()
        })
        cy.get('li').should('have.length',1)

        cy.wait(1500)

        cy.get('li').its(0).within(()=>{
          cy.get("button").click()
        })
        cy.get('li').should('have.length',0)
      })
    })
  })
})