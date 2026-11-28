# NestJS HTTP Integration

Import `ZHttpModule` into a NestJS module to make the Webigail HTTP service
available to its providers. Use the symbol token when injecting a dependency
typed as `IZHttpService`, or inject the concrete `ZHttpService` class.

## Exports

| Export                                          | Kind     | Description                                                         |
| ----------------------------------------------- | -------- | ------------------------------------------------------------------- |
| [`ZHttpModule`](./http-module.mts)              | Class    | Registers both the symbol and class providers for the HTTP service. |
| [`ZHttpServiceToken`](./http-service-token.mts) | Constant | Identifies the symbol provider for dependency injection.            |
