# Webigail REST

Query and mutate resources through an injected HTTP service. Use this package
when your API accepts Webigail’s collection query parameters and response
shapes.

[![CircleCI](https://dl.circleci.com/status-badge/img/gh/zthun/webigail/tree/latest.svg?style=shield)](https://dl.circleci.com/status-badge/redirect/gh/zthun/webigail/tree/latest)

## Installation

```sh
# npm
npm install @zthun/webigail-rest @zthun/webigail-http

# Yarn
yarn add @zthun/webigail-rest @zthun/webigail-http
```

The package includes ES modules, CommonJS modules, and TypeScript declarations.
The example uses Webigail HTTP as the transport.

## Usage

Construct a service with the collection URL. This example assumes an API that
returns a `count` field for count requests and a `data` or `result` array for
collection pages. Single-resource reads and writes return the resource body.

```ts
import { ZHttpService } from "@zthun/webigail-http";
import { ZRestfulService } from "@zthun/webigail-rest";

interface Product {
  id: string;
  name: string;
}

const products = new ZRestfulService<Product>(
  new ZHttpService(),
  "https://api.example.com/products",
);

const count = await products.count({ search: "notebook" });
const page = await products.retrieve({ page: 1, size: 20 });
const product = await products.get("p1");

await products.create({ id: "p2", name: "Notebook" });
await products.upsert({ id: "p2", name: "Lined notebook" });
await products.update("p2", { name: "Plain notebook" });
await products.delete("p2");
```

`count` sets page and size to 1, clears sort, and keeps the search and filter
criteria. `retrieve` sends the supplied query options and returns the array from
the response. The server decides how to apply those options.

## Features

| Feature                                      | Description                                               |
| -------------------------------------------- | --------------------------------------------------------- |
| [Resource services](./src/service/README.md) | Query collections and perform CRUD and upsert operations. |
| [Collection URLs](./src/url/README.md)       | Serialize pagination, searches, filters, and sorting.     |
