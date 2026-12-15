
describe('Aplicación Lecturas para Todos', () => {
  it('muestra la página de inicio de la biblioteca', () => {
    cy.visit('/');

    cy.get('.hero h1')
      .should('have.text', 'Lecturas para Todos');

    cy.get('.hero-copy')
      .should(
        'have.text',
        'Explora el catálogo de libros y conoce la información sobre los préstamos.'
      );

    cy.contains('a', 'Explorar catálogo').should('be.visible');
    cy.contains('a', 'Consultar préstamos').should('be.visible');
  });

  it('muestra los nueve libros del catálogo', () => {
    cy.visit('/#/libros');

    cy.get('#catalog-title')
      .should('contain.text', 'Catálogo de libros');

    cy.get('.catalog-grid .destination-card')
      .should('have.length', 9);

    cy.contains('.destination-card', 'El jardín de las lunas')
      .should('be.visible')
      .and('contain.text', 'Clara Montes')
      .and('contain.text', 'Fantasía')
      .and('contain.text', 'ISBN: 9780000000019');
  });

  it('permite filtrar los libros por género', () => {
    cy.visit('/#/libros');

    cy.get('#genre-filter').select('Misterio');

    cy.get('.catalog-grid .destination-card')
      .should('have.length', 3);

    cy.get('.catalog-grid .destination-card').each(($card) => {
      cy.wrap($card).should('contain.text', 'Misterio');
    });

    cy.contains('.catalog-grid', 'El jardín de las lunas')
      .should('not.exist');
  });

  it('abre el detalle de un libro y muestra su información', () => {
    cy.visit('/#/libros/1');

    cy.contains('h1', 'El jardín de las lunas')
      .should('be.visible');

    cy.contains('Clara Montes').should('be.visible');
    cy.contains('9780000000019').should('be.visible');
    cy.contains('Fantasía').should('be.visible');

    cy.contains('Ana Rivera').should('be.visible');
    cy.contains('Fecha de préstamo: 2026-12-01')
      .should('be.visible');

    cy.contains('Fecha de devolución: 2026-12-29')
      .should('be.visible');
  });

  it('muestra los usuarios, libros, fechas y estados de los préstamos', () => {
    cy.visit('/#/prestamos');

    cy.get('#loans-title')
      .should('contain.text', 'Usuarios y préstamos');

    cy.contains('h2', 'Préstamos registrados')
      .should('be.visible');

    cy.get('[aria-label="Usuarios y préstamos"] [role="listitem"]')
      .should('have.length', 10);

    cy.contains('.offer-row', 'Ana Rivera')
      .should('be.visible')
      .and('contain.text', 'El jardín de las lunas')
      .and('contain.text', 'Clara Montes')
      .and('contain.text', '9780000000019')
      .and('contain.text', '2026-12-01')
      .and('contain.text', '2026-12-29')
      .and('contain.text', 'Prestado (activo)');

    cy.contains('.offer-row', 'Sofía Campos')
      .should('contain.text', 'Devuelto');
  });
});
