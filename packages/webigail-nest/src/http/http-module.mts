import { Module } from "@nestjs/common";
import { ZHttpService } from "@zthun/webigail-http";

import { ZHttpServiceToken } from "./http-service-token.mjs";

const ZHttpServiceProvider = {
  provide: ZHttpServiceToken,
  useValue: new ZHttpService(),
};

/**
 * Registers a Fetch-backed HTTP service for NestJS dependency injection.
 *
 * Import this module to inject the service by {@link ZHttpServiceToken}
 * or by the ZHttpService class.
 */
@Module({
  providers: [ZHttpServiceProvider, ZHttpService],
  exports: [ZHttpServiceProvider, ZHttpService],
})
export class ZHttpModule {}
