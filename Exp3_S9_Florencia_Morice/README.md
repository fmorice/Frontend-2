# Lecturas para Todos | Sistema de consulta de biblioteca

Proyecto correspondiente a la Semana 9 de la asignatura Desarrollo Frontend II.

**Lecturas para Todos** es una aplicación web que permite consultar el catálogo de libros de una biblioteca, revisar sus características y conocer la información de los préstamos registrados. También permite identificar las copias disponibles y los usuarios que mantienen libros prestados.

En esta etapa se desarrolló una aplicación con React, integrando servicios REST y GraphQL, administración de estado global con Redux Toolkit y navegación mediante React Router. Además, se incorporaron pruebas unitarias, pruebas de integración, pruebas End-to-End, simulación de API mediante MSW y revisión de código con ESLint.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **Create React App:** configuración y ejecución del proyecto.
- **React Router:** navegación entre las páginas mediante HashRouter.
- **React Redux y Redux Toolkit:** administración del estado global de la biblioteca.
- **JSON Server:** simulación de una API REST para consultar libros, usuarios y préstamos.
- **GraphQL:** consulta de detalles de libros, disponibilidad de copias y usuarios con préstamos activos.
- **Bootstrap 5 y CSS:** estilos y diseño responsivo.
- **Jest:** ejecución de pruebas automatizadas.
- **React Testing Library:** pruebas de componentes y funcionalidades.
- **MSW (Mock Service Worker):** simulación de respuestas de las API durante las pruebas.
- **Cypress:** automatización de pruebas End-to-End.
- **ESLint:** revisión de código y detección de errores.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js.
- npm.
- Git (opcional, para clonar el repositorio).

## Instalación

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

## Ejecución local

Para ejecutar la aplicación con sus servicios locales se deben iniciar tres procesos en terminales independientes, todos desde la carpeta `Exp3_S9_Florencia_Morice`.

### 1. Iniciar la API REST

```bash
npm run server:rest
```

El servidor REST se ejecuta en:

`http://localhost:3001`

Los recursos disponibles son:

- `http://localhost:3001/libros`
- `http://localhost:3001/usuarios`
- `http://localhost:3001/prestamos`

Los datos se encuentran almacenados en el archivo `db.json`.

### 2. Iniciar el servidor GraphQL

```bash
npm run server:graphql
```

El servidor GraphQL se ejecuta en:

`http://localhost:4000/graphql`

Permite consultar los detalles de un libro mediante su identificador, incluyendo:

- Información general del libro.
- Total de copias.
- Copias prestadas.
- Copias disponibles.
- Usuarios con préstamos activos.
- Fechas de préstamo y devolución.

### 3. Iniciar la aplicación React

En una tercera terminal:

```bash
PORT=3000 npm start
```

La aplicación estará disponible en:

`http://localhost:3000`

Si el puerto 3000 está ocupado, se puede utilizar otro puerto disponible y abrir la dirección que indique React.

## Funcionalidades principales

- Visualización de la página de inicio de la biblioteca.
- Catálogo de nueve libros.
- Filtrado de libros por género.
- Visualización de un máximo de diez libros por género.
- Consulta de autor, ISBN, género y descripción.
- Visualización del total de copias de cada libro.
- Consulta de copias prestadas y disponibles.
- Consulta de usuarios que mantienen préstamos activos.
- Visualización de fechas de préstamo y devolución.
- Página de consulta de préstamos con información de usuarios y libros.
- Navegación entre páginas mediante React Router.
- Administración del estado global mediante Redux Toolkit.
- Diseño adaptable a distintos tamaños de pantalla.
- Indicadores de carga y mensajes de error.
- Opción para reintentar las consultas cuando ocurre un problema de conexión.
- Página 404 para rutas no encontradas.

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
| `#/` | Página de inicio |
| `#/libros` | Catálogo de libros |
| `#/libros/:id` | Detalle de un libro |
| `#/prestamos` | Consulta de préstamos |
| Otras rutas | Página de error 404 |

## Pruebas automatizadas

Se implementaron pruebas unitarias y de integración utilizando Jest, React Testing Library y MSW.

MSW permite interceptar las solicitudes HTTP y entregar respuestas simuladas, incluyendo escenarios exitosos y situaciones de error.

Las pruebas consideran:

- Carga de libros desde la API REST.
- Visualización del catálogo completo.
- Visualización de autor, ISBN y disponibilidad.
- Filtrado por género.
- Límite de libros por género.
- Consulta de detalles mediante GraphQL.
- Visualización de usuarios con préstamos activos.
- Consulta de préstamos y datos de usuarios.
- Manejo de errores de conexión.
- Reintento de solicitudes.
- Navegación y página de error 404.

### Ejecutar las pruebas unitarias

```bash
npm test -- --watchAll=false
```

### Ejecutar las pruebas con cobertura

```bash
CI=true npm test -- --coverage --watchAll=false --runInBand
```

### Resultados de cobertura obtenidos

En la última ejecución se obtuvieron los siguientes resultados:

| Indicador | Resultado |
|---|---:|
| Suites aprobadas | 1 de 1 |
| Pruebas aprobadas | 16 de 16 |
| Statements | 81,37 % |
| Branches | 55,92 % |
| Functions | 89,28 % |
| Lines | 82,79 % |

La cobertura de instrucciones, funciones y líneas supera el mínimo del 70 % solicitado para la evaluación.

## Pruebas End-to-End con Cypress

Cypress se utiliza para automatizar interacciones desde el navegador y comprobar el funcionamiento de la aplicación.

Para abrir Cypress en modo interactivo:

```bash
npx cypress open
```

Para ejecutar las pruebas desde la terminal:

```bash
npm run cypress:run
```

Las pruebas End-to-End verifican los siguientes escenarios:

1. Página de inicio: comprobar que se visualice el título y el acceso al catálogo.
2. Catálogo: verificar que aparezcan los nueve libros.
3. Filtro: comprobar que se puedan filtrar los libros por género.
4. Detalle: comprobar que se pueda ingresar a un libro y visualizar sus datos y préstamos activos.
5. Préstamos: verificar la información de los usuarios, libros, fechas y estados.

En la última ejecución, los cinco escenarios finalizaron correctamente.

## Revisión de código con ESLint

Se utiliza ESLint para revisar el código fuente y detectar posibles errores o problemas de consistencia.

Para ejecutar la revisión:

```bash
npm run lint
```

La última revisión realizada finalizó sin errores.

## Compilación de producción

Para generar la versión de producción:

```bash
npm run build
```

El comando genera la carpeta `build/`, que contiene los archivos estáticos necesarios para publicar el frontend.

La compilación de producción finalizó correctamente y se configuró la ruta de publicación:

`/Frontend-2/Exp3_S9_Florencia_Morice/`

## Consideraciones sobre las API y el despliegue

La aplicación utiliza dos servicios locales:

- **API REST:** permite consultar el catálogo de libros, usuarios y préstamos.
- **API GraphQL:** permite consultar los detalles de los libros, disponibilidad de copias y usuarios con préstamos activos.

Los servidores se ejecutan localmente durante el desarrollo.

Para que las consultas funcionen desde una aplicación publicada en Internet, es necesario alojar ambos servicios en una infraestructura externa y configurar sus direcciones públicas y permisos CORS.

GitHub Pages permite alojar el frontend estático, pero no ejecutar los servidores Node.js.

Por lo tanto, la publicación del frontend y el alojamiento de las API son procesos independientes.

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
├── server/
│   └── graphql-server.js
│
├── public/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   └── biblioteca/
│   ├── mocks/
│   ├── pages/
│   ├── App.js
│   ├── App.css
│   ├── App.test.js
│   ├── index.css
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

Proyecto académico desarrollado para la asignatura Desarrollo Frontend II, Semana 9.
