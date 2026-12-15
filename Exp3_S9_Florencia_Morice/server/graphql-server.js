const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/node');

const databasePath = path.join(__dirname, '..', 'db.json');
const database = JSON.parse(readFileSync(databasePath, 'utf8'));

const schema = buildSchema(`
  type Libro {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    descripcion: String!
    totalCopias: Int!
  }
  type Usuario {
    id: ID!
    nombre: String!
    correo: String!
  }
  type Prestamo {
    id: ID!
    fechaPrestamo: String!
    fechaDevolucion: String!
    estado: String!
  }
  type UsuarioPrestamo {
    usuario: Usuario!
    prestamo: Prestamo!
  }
  type LibroDetails {
    id: ID!
    titulo: String!
    autor: String!
    isbn: String!
    genero: String!
    descripcion: String!
    totalCopias: Int!
    copiasPrestadas: Int!
    copiasDisponibles: Int!
    usuariosConPrestamo: [UsuarioPrestamo!]!
  }
  type Query {
    libroDetails(libroId: ID!): LibroDetails
  }
`);

const handler = createHandler({
  schema,
  rootValue: {
    libroDetails: ({ libroId }) => {
      const libro = database.libros.find((item) => String(item.id) === String(libroId));
      if (!libro) return null;

      const prestamosActivos = database.prestamos.filter(
        (prestamo) => String(prestamo.libroId) === String(libroId)
          && prestamo.estado === 'prestado',
      );
      const usuariosConPrestamo = prestamosActivos.flatMap((prestamo) => {
        const usuario = database.usuarios.find(
          (item) => String(item.id) === String(prestamo.usuarioId),
        );
        return usuario ? [{ usuario, prestamo }] : [];
      });
      const copiasPrestadas = prestamosActivos.length;

      return {
        ...libro,
        copiasPrestadas,
        copiasDisponibles: Math.max(0, libro.totalCopias - copiasPrestadas),
        usuariosConPrestamo,
      };
    },
  },
});

const port = process.env.PORT || process.env.GRAPHQL_PORT || 4000;
const server = createServer((request, response) => {
  response.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (request.method === 'OPTIONS') {
    response.writeHead(204).end();
    return;
  }
  if (request.url === '/graphql' || request.url.startsWith('/graphql?')) {
    handler(request, response);
    return;
  }
  response.writeHead(404).end('Usa el endpoint /graphql');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`GraphQL disponible en http://localhost:${port}/graphql`);
});