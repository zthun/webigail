# HTTP Requests

Build the request objects accepted by Webigail HTTP services. The builder starts
with GET and an empty URL. POST, PUT, and PATCH set the JSON content type.

## Exports

| Export                                      | Kind      | Description                                                     |
| ------------------------------------------- | --------- | --------------------------------------------------------------- |
| [`IZHttpRequest`](./http-request.mts)       | Interface | Describes the method, URL, body, headers, and optional timeout. |
| [`ZHttpMethod`](./http-request.mts)         | Enum      | Lists the HTTP methods available to the builder.                |
| [`ZHttpRequestBuilder`](./http-request.mts) | Class     | Assembles requests and snapshots the headers when built.        |
