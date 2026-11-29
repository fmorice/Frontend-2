
import { rest, graphql } from 'msw';
import destinations from '../data/destinations';

const graphqlApi = graphql.link('http://localhost:4000/graphql');

const offers = {
  1: ['Valle Sagrado', 'Andes Air', 'Casa Andina'],
  2: ['Cartagena de Indias', 'Caribe Express', 'Casa del Mar Caribe'],
  3: ['San Pedro de Atacama', 'Desierto Connect', 'Lodge del Salar'],
  4: ['Bariloche', 'Patagonia Sur', 'Hostería del Lago'],
  5: ['Monteverde', 'Pura Vida Air', 'Nido del Bosque'],
  6: ['Oaxaca', 'Oaxaca Directo', 'Casa de los Naranjos'],
};

const handlers = [
  rest.get('http://localhost:3001/destinos', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(destinations));
  }),

  graphqlApi.query('DestinationOffers', (req, res, ctx) => {
    const id = String(req.variables.destinoId);
    const [destination, airline, hotel] = offers[id] || [];

    if (!destination) {
      return res(
        ctx.data({
          travelOffers: {
            flights: [],
            hotels: [],
          },
        })
      );
    }

    return res(
      ctx.data({
        travelOffers: {
          flights: [
            {
              id: `flight-${id}-1`,
              destinoId: id,
              destino: destination,
              aerolinea: airline,
              precio: 280,
              fecha: '2026-12-12',
              disponibilidad: true,
            },
            {
              id: `flight-${id}-2`,
              destinoId: id,
              destino: destination,
              aerolinea: `${airline} Express`,
              precio: 320,
              fecha: '2026-12-19',
              disponibilidad: true,
            },
          ],
          hotels: [
            {
              id: `hotel-${id}-1`,
              destinoId: id,
              nombre: hotel,
              destino: destination,
              precioPorNoche: 95,
              categoria: 4,
              disponibilidad: true,
            },
            {
              id: `hotel-${id}-2`,
              destinoId: id,
              nombre: `Estadía ${destination}`,
              destino: destination,
              precioPorNoche: 120,
              categoria: 3,
              disponibilidad: true,
            },
          ],
        },
      })
    );
  }),
];

export { handlers };
