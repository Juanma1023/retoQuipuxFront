# Quipux Front — Angular SPA

Angular 14 SPA that consumes a Spring Boot REST API for person registration and nationality prediction via [nationalize.io](https://nationalize.io).

---

## Prerequisites

- Node.js >= 16
- Spring Boot backend running at `http://localhost:8080`

---

## Getting started

```bash
# Install dependencies
npm install

# Start development server (with proxy to backend)
npm run start
```

Navigate to `http://localhost:4200`. The proxy automatically forwards `/api/*` requests to `http://localhost:8080`.

---

## Available scripts

| Command | Description |
|---|---|
| `npm run start` | Dev server with proxy (`proxy.conf.json`) |
| `npm run build` | Production build to `dist/` |
| `npm run test` | Unit tests via Karma/Jasmine |
| `npm run e2e` | End-to-end tests via Cypress (headless) |
| `npm run e2e:open` | Cypress interactive mode |
| `npm run lint` | ESLint check |
| `npm run format` | Prettier format |

---

## Changing the API base URL

**Development** — edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: '/api',      
  nationalizeUrl: 'https://api.nationalize.io',
};
```

**Production** — edit `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'http://your-backend-host:8080', 
  nationalizeUrl: 'https://api.nationalize.io',
};
```

The proxy configuration is in `proxy.conf.json`. It rewrites `/api/...` to `http://localhost:8080/...`.

---

## Architecture

```
src/app/
  models/
    person.ts                   # Person interface
    nationality-response.ts     # { name, country } from backend
    nationalize-response.ts     # Raw nationalize.io response shape
  services/
    person.service.ts           # CRUD: GET /list, GET /list/:id, POST /registerName, DELETE /list/:id
    nationality.service.ts      # GET /findNacionalityByPerson/:name + nationalize.io raw call
  shared/
    notification.service.ts     # MatSnackBar toast wrapper (success/error)
    loading.service.ts          # BehaviorSubject-based loading state
  interceptors/
    loading.interceptor.ts      # Shows global progress bar during HTTP calls
    http-error.interceptor.ts   # Centralized HTTP error toasts
  components/
    navbar/                     # Top navigation bar
    person-list/      /persons  # Paginated/sortable table with view+delete actions
    person-form/  /persons/new  # Reactive form to create a person
    person-detail/ /persons/:id # Display person detail
    nationality-lookup/ /nationality  # Predict nationality + show raw JSON
```

---

## Nationality Lookup feature

Calls two endpoints in parallel:

1. `GET /api/findNacionalityByPerson/{name}` → returns `{ name, country }` from backend.
2. `GET https://api.nationalize.io/?name={name}` → raw prediction data.

The raw JSON is displayed in a collapsible **Angular Material Expansion Panel** and is also logged to the browser console as:

```js
console.log("nationalize.io raw response:", <json>)
```

---

## Running tests

```bash
# Unit tests with coverage report
npm run test -- --code-coverage

# E2E — start the app first, then run Cypress
npm run start        # terminal 1
npm run e2e          # terminal 2 (headless)
npm run e2e:open     # terminal 2 (interactive UI)
```


Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
