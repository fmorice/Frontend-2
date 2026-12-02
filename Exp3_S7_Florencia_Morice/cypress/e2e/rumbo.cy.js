
describe('Aplicación Rumbo', () => {

  // PRUEBA 1: Página de inicio
  it('muestra correctamente la página de inicio', () => {
    cy.visit('/');

    cy.get('h1')
      .should('contain.text', 'Hay lugares')
      .and('contain.text', 'que te encuentran.');

    cy.contains('VIAJAR A TU RITMO').should('be.visible');

    cy.contains('a', 'Explorar destinos').should('be.visible');
  });

  // PRUEBA 2: Catálogo de destinos
  it('muestra el catálogo con seis destinos', () => {
    cy.visit('/#/destinos');

    cy.get('h1')
      .should('contain.text', 'Destinos para');

    cy.contains('Seis maneras distintas de mirar Latinoamérica')
      .should('be.visible');

    cy.get('.catalog-grid .destination-card')
      .should('have.length', 6);
  });

  // PRUEBA 3: Ingresar al detalle de un destino
  it('permite ingresar al detalle de Valle Sagrado', () => {
    cy.visit('/#/destinos');

    cy.get('.destination-card').first().within(() => {
      cy.contains('a', 'Valle Sagrado').click();
    });

    cy.url().should('include', '#/destinos/1');

    cy.get('.detail-cover h1')
      .should('contain.text', 'Valle Sagrado');

    cy.contains('Perú').should('be.visible');
  });

  // PRUEBA 4: Mostrar vuelos y hoteles
  it('muestra los vuelos y hoteles de Valle Sagrado', () => {
    cy.visit('/#/destinos/1');

    cy.get('#flights-heading').should('be.visible');
    cy.get('#hotels-heading').should('be.visible');

    cy.contains('Cóndor Andino').should('be.visible');
    cy.contains('Refugio de los Andes').should('be.visible');

    cy.get('[aria-labelledby="flights-heading"] .offer-row')
      .should('have.length', 2);

    cy.get('[aria-labelledby="hotels-heading"] .offer-row')
      .should('have.length', 2);
  });

});
