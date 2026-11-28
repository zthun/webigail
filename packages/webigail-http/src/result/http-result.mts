import type { ZHttpCode } from "./http-code.mjs";
import { ZHttpCodeSuccess } from "./http-code-success.mjs";

/**
 * The status, headers, and decoded data from an HTTP request.
 */
export interface IZHttpResult<TResult = any> {
  /**
   * The status code.
   */
  status: ZHttpCode;

  /**
   * The response headers, supplied as a Fetch Headers object by ZHttpService.
   */
  headers: Record<string, any>;

  /**
   * The response body after decoding.
   */
  data: TResult;
}

/**
 * Builds an HTTP result with a default status of 200 and empty headers.
 */
export class ZHttpResultBuilder<TData = any> {
  private _result: IZHttpResult<TData>;

  /**
   * Initializes a new instance of this object.
   *
   * @param data -
   *        The data result.
   */
  public constructor(data: TData) {
    this._result = {
      status: ZHttpCodeSuccess.OK,
      headers: {},
      data,
    };
  }

  /**
   * Sets the data.
   *
   * @param data -
   *        The data to set.
   *
   * @returns
   *        This object.
   */
  public data(data: TData): this {
    this._result.data = data;
    return this;
  }

  /**
   * Sets the HTTP status code.
   *
   * @param code -
   *        The code to set.
   *
   * @returns
   *        This object.
   */
  public status(code: ZHttpCode): this {
    this._result.status = code;
    return this;
  }

  /**
   * Sets the return headers.
   *
   * @param headers -
   *        The response headers. Defaults to an empty object.
   *
   * @returns
   *        This object.
   */
  public headers(headers: Record<string, any> = {}): this {
    this._result.headers = headers;
    return this;
  }

  /**
   * Returns the built up result.
   *
   * @returns
   *        A shallow copy of the built up result.
   */
  public build(): IZHttpResult {
    return { ...this._result };
  }
}
