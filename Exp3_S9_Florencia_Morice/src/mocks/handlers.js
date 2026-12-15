import { rest, graphql } from 'msw';
import database from '../../db.json';

const graphqlApi = graphql.link('http://localhost:4000/graphql');

const handlers = [
  rest.get('http://localhost:3001/libros', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(database.libros));
  }),

  rest.get('http://localhost:3001/usuarios', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(database.usuarios));
  }),

  rest.get('http://localhost:3001/prestamos', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(database.prestamos));
  }),

  graphqlApi.query('LibroDetails', (req, res, ctx) => {
    const libroId = String(req.variables.libroId);

    const libro = database.libros.find(
      (item) => String(item.id) === libroId
    );

    if (!libro) {
      return res(ctx.data({ libroDetails: null }));
    }

    const prestamosActivos = database.prestamos.filter(
      (prestamo) =>
        String(prestamo.libroId) === libroId &&
        prestamo.estado === 'prestado'
    );

    const usuariosConPrestamo = prestamosActivos.map((prestamo) => {
      const usuario = database.usuarios.find(
        (item) => String(item.id) === String(prestamo.usuarioId)
      );

      return { usuario, prestamo };
    }).filter((item) => item.usuario);

    return res(
      ctx.data({
        libroDetails: {
          ...libro,
          copiasPrestadas: prestamosActivos.length,
          copiasDisponibles: Math.max(
            0,
            Number(libro.totalCopias) - prestamosActivos.length
          ),
          usuariosConPrestamo,
        },
      })
    );
  }),
];

export { handlers };
