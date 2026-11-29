# Rumbo | Agencia de viajes

Proyecto correspondiente a la **Semana 6** de la asignatura **Desarrollo Frontend II**.

Rumbo es una aplicación web de una agencia de viajes que permite explorar destinos turísticos de Latinoamérica, conocer sus países y actividades, y consultar ofertas de vuelos y hoteles asociadas a cada destino.

En esta etapa se incorporaron pruebas automatizadas para verificar el funcionamiento de la aplicación, las consultas a las API REST y GraphQL, el manejo de errores y los datos de respaldo.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **Create React App:** configuración y ejecución del proyecto.
- **React Router:** navegación entre las distintas páginas mediante `HashRouter`.
- **JSON Server:** simulación de una API REST para consultar los destinos.
- **GraphQL:** consultas de vuelos y hoteles asociados a cada destino.
- **CSS:** estilos y diseño responsivo.
- **Jest:** ejecución de pruebas automatizadas.
- **React Testing Library:** pruebas de componentes y funcionalidades.
- **MSW (Mock Service Worker):** simulación de respuestas de las API REST y GraphQL durante las pruebas.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js 18 o posterior.
- npm.
- Git (opcional, para clonar el repositorio).

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/fmorice/Frontend-2.git
```

2. Ingresar a la carpeta del proyecto:

```bash
cd Frontend-2/Exp3_S6_Florencia_Morice
```

3. Instalar las dependencias:

```bash
npm install
```

## Ejecución local

Para ejecutar la aplicación con sus servidores locales se deben iniciar tres procesos en terminales independientes, todos desde la carpeta `Exp3_S6_Florencia_Morice`.

### 1. Iniciar la API REST

```bash
npm run server:rest
```

El servidor JSON Server se ejecuta en:

`http://localhost:3001`

Los destinos se consultan mediante:

`http://localhost:3001/destinos`

Los datos de los destinos se encuentran almacenados en el archivo `db.json`.

### 2. Iniciar el servidor GraphQL

```bash
npm run server:graphql
```

El servidor GraphQL se ejecuta en:

`http://localhost:4000/graphql`

El servidor permite consultar vuelos y hoteles asociados a un destino mediante su identificador.

### 3. Iniciar la aplicación React

```bash
npm start
```

La aplicación estará disponible en:

`http://localhost:3000/Frontend-2`

## Funcionalidades principales

- Visualización de destinos turísticos destacados.
- Catálogo de destinos consultado mediante una API REST.
- Información de cada destino, incluyendo país, descripción y actividades.
- Consulta de vuelos asociados a cada destino mediante GraphQL.
- Consulta de hoteles, precios, categorías y disponibilidad.
- Navegación entre páginas utilizando React Router.
- Diseño adaptable a distintos tamaños de pantalla.
- Indicadores de carga y mensajes de error.
- Opción para reintentar las consultas cuando ocurre un problema de conexión.
- Datos locales de respaldo cuando los servicios no están disponibles.

## Rutas de navegación

La aplicación utiliza `HashRouter` para mantener la compatibilidad con GitHub Pages.

| Ruta | Descripción |
|---|---|
| `#/` | Página de inicio |
| `#/destinos` | Catálogo de destinos turísticos |
| `#/destinos/:id` | Detalle de un destino, actividades, vuelos y hoteles |
| Otras rutas | Página de error 404 |

## Pruebas automatizadas

Se implementaron pruebas utilizando Jest y React Testing Library para verificar el comportamiento de la aplicación.

MSW permite interceptar las solicitudes HTTP y GraphQL y entregar respuestas simuladas, incluyendo escenarios exitosos y situaciones de error.

Las pruebas consideran:

- Carga de destinos desde la API REST.
- Visualización de destinos destacados y catálogo.
- Manejo de errores de conexión.
- Respuestas HTTP no exitosas.
- Reintento de solicitudes.
- Consulta de vuelos y hoteles mediante GraphQL.
- Visualización de datos de respaldo cuando GraphQL no está disponible.
- Cambio de destino y control de respuestas tardías.
- Navegación y página de error 404.
- Prueba de integración del servicio `travelApi.js` con el servidor GraphQL.

### Ejecutar las pruebas

Para ejecutar todas las pruebas:

```bash
npm test -- --watchAll=false
```

### Ejecutar las pruebas con cobertura

```bash
npm test -- --watchAll=false --coverage
```

### Resultados obtenidos

En la ejecución de las pruebas se obtuvieron los siguientes resultados:

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 2 de 2 |
| Pruebas aprobadas | 11 de 11 |
| Statements | 84,21% |
| Branches | 60,6% |
| Functions | 91,3% |
| Lines | 83,45% |

Los resultados superan el mínimo de cobertura del 50% establecido para las métricas evaluadas.

## Compilación de producción

Para generar la versión de producción:

```bash
npm run build
```

El comando genera la carpeta `build/`, que contiene los archivos estáticos necesarios para publicar la aplicación.

## Publicación en GitHub Pages

La aplicación se encuentra publicada en GitHub Pages:

**URL:** https://fmorice.github.io/Frontend-2/

**Repositorio:** https://github.com/fmorice/Frontend-2

Para publicar una nueva versión del frontend:

1. Ejecutar las pruebas automatizadas.
2. Generar la compilación de producción.
3. Publicar el contenido de la carpeta `build/`.

Comandos:

```bash
npm test -- --watchAll=false
npm run build
npx gh-pages -d build
```

La publicación se realiza en la rama `gh-pages` del repositorio.

## Consideraciones sobre las API en producción

GitHub Pages permite alojar archivos estáticos, pero no ejecutar servidores Node.js.

Por este motivo, JSON Server y el servidor GraphQL funcionan localmente durante el desarrollo y requieren un servicio de hosting externo para estar disponibles desde Internet.

Para que las consultas REST y GraphQL funcionen desde la versión publicada, se deben configurar las direcciones públicas de ambas API.

Los servicios externos deben permitir las solicitudes desde el dominio de GitHub Pages mediante una configuración CORS adecuada.

## Estructura del proyecto

```text
Exp3_S6_Florencia_Morice/
│
├── db.json
├── server/
│   └── graphql-server.js
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── SiteHeader.js
│   │   ├── SiteFooter.js
│   │   ├── DestinationCard.js
│   │   └── Feedback.js
│   │
│   ├── data/
│   │   └── destinations.js
│   │
│   ├── mocks/
│   │   ├── handlers.js
│   │   └── server.js
│   │
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── DestinationsPage.js
│   │   ├── DestinationDetailPage.js
│   │   └── NotFoundPage.js
│   │
│   ├── services/
│   │   ├── travelApi.js
│   │   └── travelApi.integration.test.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── App.test.js
│   └── setupTests.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md

Proyecto académico desarrollado para la asignatura Desarrollo Frontend II, Semana 6.