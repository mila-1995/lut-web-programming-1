# OMA VERSTAS UI

Responsive Angular frontend for OMA VERSTAS, with English and Russian interfaces.
The original course files remain at the repository root. This application lives in
`oma-verstas-ui/`; it does not include the application's backend or deployment environment.

## Local development

Use Node.js 24 and npm 11, matching the package lock and the project's Angular 22 toolchain.

```sh
cd oma-verstas-ui
npm ci
SMC_LOCALIZED_HOST=127.0.0.1 npm start
```

The start example sets the host through a POSIX shell; set the same environment variable
in PowerShell when using Windows. Open `http://localhost:4200/en/` or `http://localhost:4200/ru/`. The development
server builds both locales and proxies `/api/` to `http://localhost:8000` by default.
Set `SMC_BACKEND_PROXY_TARGET` to a compatible, authorized local API when needed.
No API credentials or server database are bundled. Catalogue and account features
show their normal unavailable states if no API is running. `/demo` uses the project's
existing synthetic collection fixtures; it does not create an account or simulate
production authentication.

For a static build and the frontend checks:

```sh
npm run build
npm test
npm run lint
npm run i18n:check
```

The localized output is under `dist/scale-model-collection/browser/`. It is generated
locally and is not committed. `npm run test:e2e` is a separate Playwright integration
suite: it requires the documented isolated API/test environment and browser binaries.
It is not an API-free smoke check. Native packaging and deployment infrastructure
are outside this UI snapshot.

## Integration

See [API integration](docs/API-INTEGRATION.md). Browser requests use a same-origin
`/api/v1` API, explicit locale headers and server-managed authentication. The local
`config/security-headers.conf` contains the public HTTP security headers used by the
development server; this is not a backend or production server configuration.

Public contributions should contain UI source, assets and tests. Do not commit
`node_modules`, builds, environment files, private backend material or credentials.

## Contributions

Mila Shaltaeva created the [Figma interface designs](https://www.figma.com/design/cgS6fD0GW6z9ld7Rc9auFH/OMA-VERSTAS)
and reviewed the UI work, including the existing frontend snapshot. Oleg Shaltaev handles
application architecture, API integration and assisted implementation. The model information
page follows Mila's design; its commit records the design and integration contributions.
Published commits retain their original authorship.

This is the working Angular frontend, including TypeScript. HTML templates and SCSS describe
the layout and appearance; TypeScript connects those views to data, routing and interactions.
Removing it would require a separate static version with reduced functionality.
