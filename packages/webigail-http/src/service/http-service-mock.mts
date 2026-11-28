import type { IZHttpRequest, ZHttpMethod } from "../request/http-request.mjs";
import { ZHttpCodeClient } from "../result/http-code-client.mjs";
import type { IZHttpResult } from "../result/http-result.mjs";
import { ZHttpResultBuilder } from "../result/http-result.mjs";
import { ZHttpResultError } from "./http-result-error.mjs";
import type { IZHttpService } from "./http-service.mjs";

/**
 * Provides in-memory HTTP responses for tests and demos.
 */
export class ZHttpServiceMock implements IZHttpService {
  private _mapping: {
    [endpoint: string]: {
      [verb: string]: (
        req: IZHttpRequest,
      ) => IZHttpResult | Promise<IZHttpResult>;
    };
  } = {};

  /**
   * Registers or replaces a response for an exact URL and HTTP method.
   *
   * @param endpoint -
   *        The endpoint to set.
   * @param verb -
   *        The endpoint verb to respond to.
   * @param invoke -
   *        A fixed result or a handler that returns a result or a promise.
   */
  public set<TResult = any>(
    endpoint: string,
    verb: ZHttpMethod,
    invoke:
      | IZHttpResult<TResult>
      | ((
          req: IZHttpRequest,
        ) => IZHttpResult<TResult> | Promise<IZHttpResult<TResult>>),
  ) {
    this._mapping[endpoint] = this._mapping[endpoint] || {};
    this._mapping[endpoint][verb] =
      typeof invoke === "function" ? invoke : () => invoke;
  }

  /**
   * Runs the handler registered for the request URL and method.
   *
   * @param req -
   *        The request that has been made.
   *
   * @returns
   *        A promise that resolves for statuses below 400 and rejects for
   *        statuses of 400 or higher, unregistered requests, or handler errors.
   *        An unregistered request rejects with status 404.
   */
  public async request<TResult = any, TBody = any>(
    req: IZHttpRequest<TBody>,
  ): Promise<IZHttpResult<TResult>> {
    const endpointConfig = this._mapping[req.url];
    const result = endpointConfig?.[req.method];

    if (result == null) {
      const notFound = new ZHttpResultBuilder(null)
        .status(ZHttpCodeClient.NotFound)
        .build();
      return Promise.reject(new ZHttpResultError(notFound));
    }

    const errorThreshold = 400;
    const intermediate = await result(req);
    return +intermediate.status < errorThreshold
      ? Promise.resolve(intermediate)
      : Promise.reject(new ZHttpResultError(intermediate));
  }
}
