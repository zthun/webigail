# HTTP Services

Send requests through Fetch or register responses in memory for tests. Both
implementations return a promise and expose HTTP failure results through the
error’s `status`, `headers`, and `data` properties. The Fetch service resolves
on 2xx responses. The mock resolves for registered results with a status below
400 and rejects unregistered requests with status 404. Both services ignore the
request timeout field.

## Exports

| Export                                        | Kind      | Description                                             |
| --------------------------------------------- | --------- | ------------------------------------------------------- |
| [`IZHttpService`](./http-service.mts)         | Interface | Defines the injectable request contract.                |
| [`ZHttpService`](./http-service.mts)          | Class     | Sends HTTP requests using Fetch and decodes responses.  |
| [`ZHttpServiceMock`](./http-service-mock.mts) | Class     | Matches an exact URL and method to a result or handler. |
