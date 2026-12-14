# Fitness | Aplicación de entrenamientos

Proyecto correspondiente a la **Semana 8** de la asignatura **Desarrollo Frontend II**.

Fitness es una aplicación web que permite explorar distintos entrenamientos físicos, consultar su duración, categoría y nivel de dificultad, y conocer los ejercicios que componen cada sesión junto con sus repeticiones y calorías estimadas.

En esta etapa se desarrolló una aplicación orientada al seguimiento de entrenamientos, integrando servicios REST y GraphQL. También se incorporaron pruebas unitarias, pruebas de integración, pruebas End-to-End, simulación de API mediante MSW y revisión de código con ESLint.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **Create React App:** configuración y ejecución del proyecto.
- **React Router:** navegación entre las páginas mediante HashRouter.
- **JSON Server:** simulación de una API REST para consultar los entrenamientos.
- **GraphQL:** consulta de ejercicios, repeticiones y calorías estimadas.
- **CSS:** estilos y diseño responsivo.
- **Jest:** ejecución de pruebas automatizadas.
- **React Testing Library:** pruebas de componentes y funcionalidades.
- **MSW (Mock Service Worker):** simulación de respuestas de las API REST y GraphQL durante las pruebas.
- **Cypress:** automatización de pruebas End-to-End.
- **ESLint:** revisión de código y detección de errores.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js.
- npm.
- Git (opcional, para clonar el repositorio).

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/fmorice/Frontend-2.git
```

2. Ingresar a la carpeta del proyecto:

```bash
cd Frontend-2/Exp3_S8_Florencia_Morice
```

3. Instalar las dependencias:

```bash
npm install
```

## Ejecución local

Para ejecutar la aplicación con sus servicios locales se deben iniciar tres procesos en terminales independientes, todos desde la carpeta `Exp3_S8_Florencia_Morice`.

### 1. Iniciar la API REST

```bash
npm run server:rest
```

El servidor REST se ejecuta en:

`http://localhost:3001`

Los entrenamientos se consultan mediante:

`http://localhost:3001/entrenamientos`

Los datos se encuentran almacenados en el archivo `db.json`.

### 2. Iniciar el servidor GraphQL

```bash
npm run server:graphql
```

El servidor GraphQL se ejecuta en:

`http://localhost:4000/graphql`

Permite consultar los ejercicios asociados a cada entrenamiento mediante su identificador, incluyendo nombre, repeticiones y calorías estimadas.

### 3. Iniciar la aplicación React

En una tercera terminal:

```bash
PORT=3000 npm start
```

La aplicación estará disponible en:

`http://localhost:3000`

Si el puerto 3000 está ocupado, se puede utilizar otro puerto disponible y abrir la dirección que indique React.

## Funcionalidades principales

- Visualización de entrenamientos destacados.
- Catálogo con seis entrenamientos.
- Consulta de duración, categoría, nivel y descripción.
- Consulta de ejercicios mediante GraphQL.
- Visualización de repeticiones y calorías estimadas por ejercicio.
- Cálculo y visualización del total estimado de calorías por entrenamiento.
- Navegación entre páginas mediante React Router.
- Diseño adaptable a distintos tamaños de pantalla.
- Indicadores de carga y mensajes de error.
- Opción para reintentar las consultas cuando ocurre un problema de conexión.
- Datos locales de respaldo cuando los servicios no están disponibles.
- Página 404 para rutas no encontradas.

## Entrenamientos disponibles

| Entrenamiento | Duración | Categoría | Nivel |
|---|---:|---|---|
| Cardio inicial | 30 min | Cardio | Principiante |
| Fuerza total | 45 min | Fuerza | Intermedio |
| Yoga y flexibilidad | 25 min | Flexibilidad | Principiante |
| HIIT intenso | 35 min | Cardio | Avanzado |
| Piernas y glúteos | 40 min | Fuerza | Intermedio |
| Movilidad corporal | 20 min | Flexibilidad | Principiante |

## Rutas de navegación

La aplicación utiliza `HashRouter` para gestionar la navegación.

| Ruta | Descripción |
|---|---|
| `#/` | Página de inicio |
| `#/entrenamientos` | Catálogo de entrenamientos |
| `#/entrenamientos/:id` | Detalle de un entrenamiento |
| Otras rutas | Página de error 404 |

## Pruebas automatizadas

Se implementaron pruebas unitarias y de integración utilizando Jest, React Testing Library y MSW.

MSW permite interceptar las solicitudes HTTP y GraphQL y entregar respuestas simuladas, incluyendo escenarios exitosos y situaciones de error.

Las pruebas consideran:

- Carga de entrenamientos desde la API REST.
- Visualización de entrenamientos destacados.
- Visualización del catálogo completo.
- Consulta de ejercicios mediante GraphQL.
- Visualización de repeticiones y calorías estimadas.
- Cálculo del total de calorías.
- Manejo de errores de conexión.
- Respuestas HTTP no exitosas.
- Respuestas inválidas.
- Datos de respaldo.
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
| Suites aprobadas | 2 de 2 |
| Pruebas aprobadas | 26 de 26 |
| Statements | 90,97% |
| Branches | 84,90% |
| Functions | 94,87% |
| Lines | 90,98% |

Los resultados obtenidos superan el mínimo de cobertura del 70% en Statements, Functions y Lines. La cobertura de Branches también supera ese mínimo, alcanzando un 84,90%.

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

1. **Página de inicio:** comprobar que se visualice el título y el acceso a los entrenamientos.
2. **Catálogo:** verificar que aparezcan los seis entrenamientos.
3. **Detalle:** comprobar que se pueda ingresar a un entrenamiento y visualizar sus ejercicios.
4. **Ejercicios y calorías:** comprobar la visualización de los ejercicios y del total estimado de calorías.

En la última ejecución, los cuatro escenarios finalizaron correctamente.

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

La compilación de producción finalizó correctamente.

## Consideraciones sobre las API y el despliegue

La aplicación utiliza dos servicios locales:

- **API REST:** permite consultar el catálogo de entrenamientos.
- **API GraphQL:** permite consultar los detalles y ejercicios de cada entrenamiento.

Los servidores se ejecutan localmente durante el desarrollo.

Para que las consultas funcionen desde una aplicación publicada en Internet, es necesario alojar ambos servicios en una infraestructura externa y configurar sus direcciones públicas y permisos CORS.

GitHub Pages permite alojar el frontend estático, pero no ejecutar los servidores Node.js.

## Estructura del proyecto

```text
Exp3_S8_Florencia_Morice/
│
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   └── support/
│
├── server/
│   └── graphql-server.js
│
├── public/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── mocks/
│   ├── pages/
│   ├── services/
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


Proyecto académico desarrollado para la asignatura **Desarrollo Frontend II, Semana 8**.