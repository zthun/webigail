# REST Resource Services

Query and mutate resources through an injected HTTP service. Collection queries
use GET. A count reads the response’s `count` field, while retrieval reads
`data` or falls back to `result` when `data` is nullish. Pass a base request to
share headers across calls.

## Exports

| Export                                      | Kind      | Description                                                       |
| ------------------------------------------- | --------- | ----------------------------------------------------------------- |
| [`ZRestfulService`](./restful-service.mts)  | Class     | Implements collection queries and individual resource operations. |
| [`IZRestfulService`](./restful-service.mts) | Interface | Combines the collection query and resource operation contracts.   |
| [`IZRestfulCreate`](./restful-create.mts)   | Interface | Creates a resource with POST to the collection.                   |
| [`IZRestfulGet`](./restful-get.mts)         | Interface | Reads a resource with GET to its URL.                             |
| [`IZRestfulUpdate`](./restful-update.mts)   | Interface | Partially updates a resource with PATCH to its URL.               |
| [`IZRestfulUpsert`](./restful-upsert.mts)   | Interface | Creates or updates a resource with PUT to the collection.         |
| [`IZRestfulDelete`](./restful-delete.mts)   | Interface | Deletes a resource with DELETE to its URL.                        |
