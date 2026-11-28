import fetch from "cross-fetch";

import type { IZHttpRequest } from "../request/http-request.mjs";
import { ZHttpCodeClient } from "../result/http-code-client.mjs";
import { ZHttpCodeServer } from "../result/http-code-server.mjs";
import type { IZHttpResult } from "../result/http-result.mjs";
import { ZHttpResultBuilder } from "../result/http-result.mjs";
import { isBodyInit } from "../util/body-init.mjs";
import { fromContentType } from "../util/content-type.mjs";
import { ZHttpResultError } from "./http-result-error.mjs";

/**
 * Sends HTTP requests and returns their results.
 */
export interface IZHttpService {
  /**
   * Makes the request.
   *
   * @param req -
   *        The request object to make.
   *
   * @returns
   *        A promise that resolves to the status, headers, and response data.
   *        The implementation determines which results reject the promise.
   */
  request<TResult = any, TBody = any>(
    req: IZHttpRequest<TBody>,
  ): Promise<IZHttpResult<TResult>>;
}

/**
 * Sends HTTP requests using Fetch and follows redirects.
 */
export class ZHttpService implements IZHttpService {
  /**
   * Sends a request and decodes the response according to its content type.
   *
   * Fetch-compatible bodies pass through and other bodies are serialized as
   * JSON. The request timeout field is ignored.
   *
   * @param req -
   *        The request to send.
   *
   * @returns
   *        A promise that resolves on a 2xx response. Other response statuses
   *        reject with an error carrying the status, headers, and decoded data.
   *        Request or decoding failures reject with status 500, or 404 when
   *        the underlying error code is `ENOTFOUND`.
   */
  public async request<TResult = any, TBody = any>(
    req: IZHttpRequest<TBody>,
  ): Promise<IZHttpResult<TResult>> {
    try {
      const res = await fetch(req.url, {
        method: req.method,
        body: isBodyInit(req.body) ? req.body : JSON.stringify(req.body),
        headers: req.headers,
        redirect: "follow",
      });

      const data = await fromContentType(res);
      const result = new ZHttpResultBuilder(data)
        .headers(res.headers)
        .status(res.status)
        .build();
      return res.ok
        ? Promise.resolve(result)
        : Promise.reject(new ZHttpResultError(result));
    } catch (e) {
      let result = new ZHttpResultBuilder(e.message)
        .headers()
        .status(ZHttpCodeServer.InternalServerError);

      if (e.code === "ENOTFOUND") {
        // The request was made, but some DNS lookup failed.
        result = result.status(ZHttpCodeClient.NotFound);
      }

      return Promise.reject(new ZHttpResultError(result.build()));
    }
  }
}
