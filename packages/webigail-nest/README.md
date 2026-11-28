# Webigail Nest

Register Webigail’s HTTP service in a NestJS application and inject it into your
providers.

[![CircleCI](https://dl.circleci.com/status-badge/img/gh/zthun/webigail/tree/latest.svg?style=shield)](https://dl.circleci.com/status-badge/redirect/gh/zthun/webigail/tree/latest)

## Installation

```sh
# npm
npm install @zthun/webigail-nest @zthun/webigail-http

# Yarn
yarn add @zthun/webigail-nest @zthun/webigail-http
```

Use this package in an existing NestJS application. It requires version 11 or 12
of both `@nestjs/common` and `@nestjs/core`, `reflect-metadata` ^0.2.1, and
`rxjs` ^7.8.1.

## Usage

```ts
import { Inject, Injectable, Module } from "@nestjs/common";
import { type IZHttpService, ZHttpMethod } from "@zthun/webigail-http";
import { ZHttpModule, ZHttpServiceToken } from "@zthun/webigail-nest";

@Injectable()
export class ProductService {
  constructor(
    @Inject(ZHttpServiceToken) private readonly http: IZHttpService,
  ) {}

  list() {
    return this.http.request({
      method: ZHttpMethod.Get,
      url: "https://api.example.com/products",
    });
  }
}

@Module({
  imports: [ZHttpModule],
  providers: [ProductService],
  exports: [ProductService],
})
export class ProductModule {}
```

## Features

| Feature                                  | Description                                      |
| ---------------------------------------- | ------------------------------------------------ |
| [HTTP integration](./src/http/README.md) | Import the module and choose the provider token. |
