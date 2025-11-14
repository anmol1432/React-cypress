describe('template spec', () => {
  
  beforeEach(()=>{
    // Run every time before executing any test
    cy.visit('/fundamentals');
  })

  it('Check Headers', () => {
    cy.getDataTest('fundamentals-header').should('contain.text',"Testing Fundamentals")
  })

  it.only('Check Accordiaon', () => {
    cy.contains('Your tests will exist in a describe block.').should('not.be.visible')
    cy.get('[data-test="accordion-item-1"] div[role="button"]')
    .click()
    cy.contains('Your tests will exist in a describe block.').should('be.visible')
    cy.get('[data-test="accordion-item-1"] div[role="button"]').click()
    cy.contains('Your tests will exist in a describe block.').should('not.be.visible')
  })
})