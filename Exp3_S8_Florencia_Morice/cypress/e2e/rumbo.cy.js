describe('Aplicación Fitness', () => {
  it('muestra el título, el mensaje principal y el enlace de la página de inicio', () => {
    cy.visit('/');

    cy.get('.hero h1').should('have.text', 'Entrena a tu ritmo');
    cy.get('.hero-copy').should(
      'have.text',
      'Explora entrenamientos y descubre los ejercicios, repeticiones y calorías estimadas de cada sesión.'
    );
    cy.contains('a', 'Explorar entrenamientos').should('be.visible');
  });

  it('muestra exactamente seis tarjetas en el catálogo', () => {
    cy.visit('/#/entrenamientos');

    cy.get('#catalog-title').should('contain.text', 'Entrenamientos para cada día');
    cy.get('.catalog-grid .destination-card').should('have.length', 6);
  });

  it('abre el detalle de Cardio inicial y muestra sus datos principales', () => {
    cy.visit('/#/entrenamientos');

    cy.get('.catalog-grid .destination-card').first().within(() => {
      cy.contains('a', 'Cardio inicial').click();
    });

    cy.url().should('include', '#/entrenamientos/1');
    cy.get('.workout-detail-heading h1').should('have.text', 'Cardio inicial');
    cy.get('.workout-meta')
      .should('contain.text', 'Duración')
      .and('contain.text', '30 min')
      .and('contain.text', 'Categoría')
      .and('contain.text', 'Cardio')
      .and('contain.text', 'Nivel')
      .and('contain.text', 'Principiante');
  });

  it('muestra los tres ejercicios de Cardio inicial y el total de calorías', () => {
    cy.visit('/#/entrenamientos/1');

    cy.get('.exercise-list').within(() => {
      cy.contains('.exercise-row', 'Marcha rápida')
        .should('be.visible')
        .and('contain.text', '35')
        .and('contain.text', 'kcal estimadas');
      cy.contains('.exercise-row', 'Saltos de tijera')
        .should('be.visible')
        .and('contain.text', '45')
        .and('contain.text', 'kcal estimadas');
      cy.contains('.exercise-row', 'Rodillas altas')
        .should('be.visible')
        .and('contain.text', '30')
        .and('contain.text', 'kcal estimadas');
    });

    cy.get('.exercise-total').should('contain.text', '110 kcal');
  });
});
