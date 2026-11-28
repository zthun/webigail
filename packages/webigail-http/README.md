# Webigail HTTP

Send HTTP requests through an injectable service. Use the Fetch implementation
in your application and the in-memory implementation in tests.

[![CircleCI](https://dl.circleci.com/status-badge/img/gh/zthun/webigail/tree/latest.svg?style=shield)](https://dl.circleci.com/status-badge/redirect/gh/zthun/webigail/tree/latest)

## Installation

```sh
# npm
npm install @zthun/webigail-http

# Yarn
yarn add @zthun/webigail-http
```

The package includes ES modules, CommonJS modules, and TypeScript declarations.
The request builder uses `structuredClone` to copy headers. The HTTP service
uses web body APIs such as `Blob`, `FormData`, and `ReadableStream`.

## Usage

```ts
import {
  type IZHttpService,
  ZHttpRequestBuilder,
  ZHttpService,
} from "@zthun/webigail-http";

interface Product {
  id: string;
  name: string;
}

const endpoint = "https://api.example.com/products";

async function listProducts(http: IZHttpService): Promise<Product[]> {
  const request = new ZHttpRequestBuilder().get().url(endpoint).build();
  const { data } = await http.request<Product[]>(request);
  return data;
}

const products = await listProducts(new ZHttpService());
```

### Mocking requests

Pass a `ZHttpServiceMock` into the same function. Register a fixed result or a
handler against the exact URL and method the application sends.

```ts
import {
  ZHttpMethod,
  ZHttpResultBuilder,
  ZHttpServiceMock,
} from "@zthun/webigail-http";

const http = new ZHttpServiceMock();
http.set(
  endpoint,
  ZHttpMethod.Get,
  new ZHttpResultBuilder([{ id: "p1", name: "Notebook" }]).build(),
);

const mockProducts = await listProducts(http); // [{ id: "p1", name: "Notebook" }]
```

## Features

| Feature                                | Description                                          |
| -------------------------------------- | ---------------------------------------------------- |
| [Requests](./src/request/README.md)    | Build requests and set methods, bodies, and headers. |
| [Results](./src/result/README.md)      | Read response data and look up status codes.         |
| [Services](./src/service/README.md)    | Send requests and register mock responses.           |
| [Body utilities](./src/util/README.md) | Serialize requests and decode responses.             |
