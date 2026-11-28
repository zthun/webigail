# REST Collection URLs

Build a collection URL from an `IZDataRequest` in `@zthun/helpful-query`. The
builder serializes page, size, search, filter, and sort while preserving
unrelated query parameters on the base URL. For count requests, it sets page and
size to 1 and removes sort.

## Exports

| Export                                    | Kind  | Description                                            |
| ----------------------------------------- | ----- | ------------------------------------------------------ |
| [`ZRestfulUrlBuilder`](./restful-url.mts) | Class | Serializes collection queries and prepares count URLs. |
