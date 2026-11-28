# Webigail URL

Build and parse URLs and text-based data URLs. Use the builders to set URL
components, add query parameters, and generate links to common services.

[![CircleCI](https://dl.circleci.com/status-badge/img/gh/zthun/webigail/tree/latest.svg?style=shield)](https://dl.circleci.com/status-badge/redirect/gh/zthun/webigail/tree/latest)

## Installation

```sh
# npm
npm install @zthun/webigail-url

# Yarn
yarn add @zthun/webigail-url
```

The package includes ES modules, CommonJS modules, and TypeScript declarations.
The data URL builder uses `TextEncoder`, `TextDecoder`, `atob`, and `btoa`. The
`location()` and `api()` helpers take a browser `Location`.

## Usage

```ts
import { ZUrlBuilder } from "@zthun/webigail-url";

const url = new ZUrlBuilder()
  .protocol("https")
  .hostname("example.com")
  .subdomain("api")
  .path("products")
  .param("search", "lined notebook")
  .build();
// https://api.example.com/products/?search=lined%20notebook

const project = new ZUrlBuilder().github("zthun", "webigail").build();
// https://github.com/zthun/webigail

const info = new ZUrlBuilder().parse(url).info();
console.log(info.hostname); // "api.example.com"
```

### Data URLs

```ts
import { ZDataUrlBuilder, ZMimeTypeApplication } from "@zthun/webigail-url";

const dataUrl = new ZDataUrlBuilder()
  .mimeType(ZMimeTypeApplication.JSON)
  .buffer(JSON.stringify({ message: "Hello" }))
  .encode("base64")
  .build();

const { buffer } = new ZDataUrlBuilder().parse(dataUrl).info();
console.log(new TextDecoder().decode(buffer)); // {"message":"Hello"}
```

## Features

| Feature                            | Description                                             |
| ---------------------------------- | ------------------------------------------------------- |
| [URLs](./src/url/README.md)        | Build and parse URLs or generate common service links.  |
| [Data URLs](./src/data/README.md)  | Encode text and parse data URLs.                        |
| [MIME types](./src/mime/README.md) | Use media type constants and the supported type lookup. |
