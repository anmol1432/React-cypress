describe('forms test', () => {
  
  beforeEach(()=>{
      // Run every time before executing any test
      cy.visit('/forms');
  })
  
  it('form passes', () => {

    cy.contains('Testing Forms')

    cy.get('[data-test="email-input"]').as('email-input')
      
   cy.get('@email-input').type('anmol@gmail.com')

    cy.contains('Successfully subbed: anmol@gmail.com!').should('not.exist')

    cy.get('[data-test="subscribe-button"]').as('submit-btn')
      
   cy.get('@submit-btn').click();

    cy.contains('Successfully subbed: anmol@gmail.com!')
    cy.wait(3000)
    cy.contains('Successfully subbed: anmol@gmail.com!').should('not.exist')


    // check negative
     cy.get('@email-input').type(' ')
     cy.get('@submit-btn').click();
     cy.contains('Invalid email: ')
  })
})