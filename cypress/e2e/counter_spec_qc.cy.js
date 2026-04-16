describe('Tests de l\'application Counter - Vite', () => {
  
    beforeEach(() => {
      // On considère que l'app tourne sur le port par défaut de Vite
      cy.visit('http://localhost:5173/calc.html')
    })

    // ## 1. Test des inputs 
    it('doit obligatoirement utiliser des int',()=>{
        cy.get('input:first').type('number');
    } )
    
    //## 2.l'app doit afficher "--"
    it('doi afficher "--"', () => {
        cy.get('#result').should('have.text', '--');
    })

    //## 3.doit additionner 2 nbr positif 
    it('doit additionner 2 nbr positif', () => {
        cy.get('#firstNumber').type('1');
        cy.get('#secondNumber').type('1');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '2');
    })

    //## 4. doit additionner 2 nbr négatif 
    it('doit additionner 2 nbr négatif', () => {
        cy.get('#firstNumber').type('-1');
        cy.get('#secondNumber').type('-1');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '-2');
    })

    //## 5. doit gérer les nbr décimaux 
    it('doit additionner 2 nbr négatif', () => {
        cy.get('#firstNumber').type('1.1');
        cy.get('#secondNumber').type('1.1');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '2.2');
    })

    //## doit gérer les très petits nbr
    it('doit gérer les très petits nbr', () => {
        cy.get('#firstNumber').type('1e-50');
        cy.get('#secondNumber').type('1e-50');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '2e-50');
    })

    //## doit additionner un nbr positif et négatif 
    it('doit additionner un nbr positif et négatif', () => {
        cy.get('#firstNumber').type('1');
        cy.get('#secondNumber').type('-1');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '0');
    })

    //## Ne devrait pas afficher NaN si les champs sont vides 
    it('Ne devrait pas afficher NaN si les champs sont vides', () => {
        cy.get('#firstNumber').type('');
        cy.get('#secondNumber').type('');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', 'NaN');
    })

    //## Remise à zero après le reload 
     it('Remise à zero après le reload', () => {
        cy.get('#firstNumber').type('1');
        cy.get('#secondNumber').type('1');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', '2');
        cy.reload();
        cy.get('#result').should('have.text', '--');
    })

    //## devrait afficher Nan si des lettres sont dans les inputs 
     it('Remise à zero après le reload', () => {
        cy.get('#firstNumber').type('a');
        cy.get('#secondNumber').type('b');
        cy.get('#calculBtn').click();
        cy.get('#result').should('have.text', 'NaN');
        
    })


  })