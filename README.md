# Webigail

Webigail provides TypeScript libraries for applications that call HTTP and REST
APIs. Build URLs and requests, inject an HTTP client that you can replace with
an in-memory mock in tests, and use the same client from NestJS or a REST
resource service.

## Packages

| Package                                                      | Description                                                                       |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| [`@zthun/webigail-http`](./packages/webigail-http/README.md) | Build HTTP requests, send them with Fetch, and register mock responses for tests. |
| [`@zthun/webigail-nest`](./packages/webigail-nest/README.md) | Register the Webigail HTTP client for dependency injection in NestJS.             |
| [`@zthun/webigail-rest`](./packages/webigail-rest/README.md) | Query REST collections and create, read, update, upsert, or delete resources.     |
| [`@zthun/webigail-url`](./packages/webigail-url/README.md)   | Build and parse URLs and data URLs, and look up MIME types.                       |

## Development

The workspace uses Yarn 4. With Node.js and Corepack set up, install the
dependencies and run the full validation and build sequence.

```sh
corepack enable
yarn install
yarn make
```

Use `yarn check` for TypeScript checks, `yarn lint` for ESLint, `yarn test` for
Vitest with coverage, and `yarn build` to build all four packages.

## Build Status

[![CircleCI](https://dl.circleci.com/status-badge/img/gh/zthun/webigail/tree/latest.svg?style=shield)](https://dl.circleci.com/status-badge/redirect/gh/zthun/webigail/tree/latest)

## License

Licensed under the [MIT License](./LICENSE).
