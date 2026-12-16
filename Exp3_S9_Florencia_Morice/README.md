
# Lecturas para Todos | Sistema de consulta de biblioteca

Proyecto correspondiente a la evaluación de la **Semana 9** de la asignatura **Desarrollo Frontend II**.

**Lecturas para Todos** es una aplicación web que permite consultar el catálogo de libros de una biblioteca, revisar sus características, conocer la disponibilidad de copias y consultar los usuarios que mantienen préstamos registrados.

La aplicación fue desarrollada con React e integra servicios REST y GraphQL simulados mediante MSW, administración del estado global con Redux Toolkit y navegación mediante React Router. También incorpora pruebas unitarias, pruebas End-to-End y revisión de código con ESLint.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **Create React App:** configuración y ejecución del proyecto.
- **React Router:** navegación entre las páginas mediante HashRouter.
- **React Redux y Redux Toolkit:** administración del estado global.
- **Bootstrap 5 y CSS:** estilos y diseño responsivo.
- **MSW 1.3.5:** simulación de servicios REST y GraphQL.
- **Jest:** ejecución de pruebas automatizadas.
- **React Testing Library:** pruebas de componentes y funcionalidades.
- **Cypress:** automatización de pruebas End-to-End.
- **ESLint:** revisión de código y detección de errores.

## Requisitos

Para ejecutar el proyecto se necesita:

- Node.js.
- npm.
- Git (opcional, para clonar el repositorio).

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/fmorice/Frontend-2.git
```

Ingresar a la carpeta del proyecto:

```bash
cd Frontend-2/Exp3_S9_Florencia_Morice
```

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npm start
```

La aplicación estará disponible en la dirección local que indique React.

**Importante:** no es necesario iniciar JSON Server ni un servidor GraphQL independiente. MSW intercepta las solicitudes REST y GraphQL directamente desde el frontend y entrega las respuestas utilizando los datos de `db.json`.

## API simulada con MSW

Se utiliza Mock Service Worker (MSW) para simular las respuestas de los servicios REST y GraphQL.

La implementación contempla:

- `src/mocks/handlers.js`: contiene los handlers de las solicitudes simuladas.
- `src/mocks/browser.js`: configura el worker para el navegador.
- `src/mocks/server.js`: configura el servidor de MSW utilizado durante las pruebas.
- `public/mockServiceWorker.js`: archivo del Service Worker.
- `db.json`: contiene los datos de libros, usuarios y préstamos.

### Servicios REST

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/libros` | Consulta el catálogo de libros. |
| GET | `/api/usuarios` | Consulta los usuarios registrados. |
| GET | `/api/prestamos` | Consulta los préstamos registrados. |

### Servicio GraphQL

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/graphql` | Consulta los detalles de un libro mediante `LibroDetails`. |

La consulta GraphQL permite obtener:

- Información general del libro.
- Total de copias.
- Copias prestadas.
- Copias disponibles.
- Usuarios con préstamos activos.
- Fechas de préstamo y devolución.

Las solicitudes utilizan las rutas correspondientes a `PUBLIC_URL`, lo que permite mantener el funcionamiento de MSW cuando la aplicación se publica dentro de una subcarpeta de GitHub Pages.

Durante las pruebas unitarias se utiliza `setupServer` de `msw/node`, por lo que las pruebas no necesitan iniciar el worker del navegador.

## Funcionalidades principales

- Página de inicio de Lecturas para Todos.
- Catálogo de libros de la biblioteca.
- Filtrado de libros por género.
- Visualización de un máximo de diez libros por género.
- Consulta de título, autor, ISBN, género y descripción.
- Visualización del total de copias de cada libro.
- Consulta de copias prestadas y disponibles.
- Consulta de usuarios que mantienen préstamos activos.
- Visualización de fechas de préstamo y devolución.
- Página de consulta de usuarios y préstamos.
- Navegación entre páginas mediante React Router.
- Administración del estado global mediante Redux Toolkit.
- Diseño adaptable a distintos tamaños de pantalla.
- Indicadores de carga y mensajes de error.
- Opción para reintentar las consultas cuando ocurre un problema.

La aplicación es de consulta y no requiere autenticación ni permite modificar registros.

## Libros disponibles

| Libro | Autor | Género |
|---|---|---|
| El jardín de las lunas | Clara Montes | Fantasía |
| La torre de cristal verde | Nicolás Arce | Fantasía |
| El mapa de los susurros | Irene Valdés | Fantasía |
| Órbita de papel | Mateo Ríos | Ciencia ficción |
| El archivo de las estrellas | Lucía Beltrán | Ciencia ficción |
| Mañana en Europa | Tomás Neri | Ciencia ficción |
| La última llave del puerto | Elena Prado | Misterio |
| Sombras en la estación | Bruno Salvatierra | Misterio |
| El reloj de la plaza | Marina Soler | Misterio |

## Rutas de navegación

La aplicación utiliza HashRouter para gestionar la navegación.

| Ruta | Descripción |
|---|---|
| `#/` | Página de inicio. |
| `#/libros` | Catálogo de libros. |
| `#/libros/:id` | Detalle de un libro. |
| `#/prestamos` | Usuarios y préstamos. |
| Otras rutas | Página de error 404. |

## Pruebas unitarias y de integración

Se implementaron pruebas utilizando Jest, React Testing Library y MSW.

Las pruebas consideran:

- Carga de libros desde la API REST.
- Visualización del catálogo.
- Visualización de autor, ISBN y disponibilidad.
- Filtrado por género.
- Consulta de detalles mediante GraphQL.
- Visualización de usuarios con préstamos activos.
- Consulta de préstamos y datos de usuarios.
- Manejo de errores de conexión.
- Reintento de solicitudes.
- Navegación y página de error 404.

### Ejecutar las pruebas

```bash
npm test -- --watchAll=false
```

Para ejecutar las pruebas con cobertura:

```bash
CI=true npm test -- --coverage --watchAll=false --runInBand
```

### Resultados de cobertura obtenidos

En una ejecución anterior se obtuvieron los siguientes resultados:

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 1 de 1 |
| Pruebas aprobadas | 16 de 16 |
| Statements | 81,37 % |
| Branches | 55,92 % |
| Functions | 89,28 % |
| Lines | 82,79 % |

La cobertura de instrucciones, funciones y líneas superó el mínimo del 70 % solicitado para la evaluación. Para la entrega se debe considerar el resultado de la última ejecución.

## Pruebas End-to-End con Cypress

Las pruebas End-to-End permiten verificar el funcionamiento de la aplicación desde la perspectiva del usuario.

Con la aplicación iniciada mediante `npm start`, se puede abrir Cypress en modo interactivo:

```bash
npx cypress open
```

Para ejecutar las pruebas desde la terminal:

```bash
npm run cypress:run
```

Los escenarios implementados consideran:

1. Página de inicio y acceso al catálogo.
2. Visualización de los libros disponibles.
3. Filtrado de libros por género.
4. Consulta del detalle de un libro y sus préstamos activos.
5. Visualización de usuarios, libros, fechas y estados de los préstamos.

En la última ejecución reportada, los cinco escenarios finalizaron correctamente.

## Revisión de código y compilación

Se utiliza ESLint para revisar el código fuente y detectar posibles errores o problemas de consistencia.

Para ejecutar la revisión:

```bash
npm run lint
```

Para generar la versión de producción:

```bash
npm run build
```

La compilación genera la carpeta `build/`, que contiene los archivos estáticos necesarios para publicar el frontend.

La ruta de publicación configurada para este proyecto es:

`/Frontend-2/Exp3_S9_Florencia_Morice/`

## Estructura del proyecto

```text
Exp3_S9_Florencia_Morice/
│
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   └── support/
│
├── evidencias/
│   ├── cobertura-unitarias.txt
│   ├── cypress-ejecucion.txt
│   └── reporte-cobertura.zip
│
├── public/
│   └── mockServiceWorker.js
│
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   └── biblioteca/
│   ├── mocks/
│   │   ├── browser.js
│   │   ├── database.json
│   │   ├── handlers.js
│   │   └── server.js
│   ├── pages/
│   ├── App.js
│   ├── App.test.js
│   ├── index.js
│   └── setupTests.js
│
├── db.json
├── cypress.config.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Repositorio

El proyecto forma parte del repositorio de la asignatura Desarrollo Frontend II:

https://github.com/fmorice/Frontend-2

Carpeta correspondiente a Semana 9:

https://github.com/fmorice/Frontend-2/tree/main/Exp3_S9_Florencia_Morice

---

Proyecto académico desarrollado para la asignatura Desarrollo Frontend II, correspondiente a la evaluación Semana 9.
