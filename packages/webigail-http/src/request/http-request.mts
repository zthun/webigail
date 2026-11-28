import { ZMimeTypeApplication } from "@zthun/webigail-url";

/**
 * HTTP methods accepted by a Webigail request.
 */
export enum ZHttpMethod {
  /**
   * Retrieves a representation of a resource.
   */
  Get = "GET",

  /**
   * Creates or replaces a resource.
   */
  Put = "PUT",

  /**
   * Submits data for the server to process.
   */
  Post = "POST",

  /**
   * Deletes a resource.
   */
  Delete = "DELETE",

  /**
   * Applies a partial update to a resource.
   */
  Patch = "PATCH",

  /**
   * Requests the communication options for a resource.
   */
  Options = "OPTIONS",

  /**
   * Requests the headers that a GET would return.
   */
  Head = "HEAD",
}

/**
 * Describes an HTTP request for an {@link IZHttpService}.
 */
export interface IZHttpRequest<TBody = any> {
  /**
   * The method, or verb, to invoke the request with.
   */
  method: ZHttpMethod;

  /**
   * The URL to request.
   */
  url: string;

  /**
   * The optional payload for a method that accepts a request body.
   */
  body?: TBody;

  /**
   * Request headers.
   */
  headers?: Record<string, string>;

  /**
   * The requested timeout in milliseconds. The built-in services ignore this field.
   */
  timeout?: number;
}

/**
 * Builds HTTP requests by setting the method, URL, body, and headers.
 */
export class ZHttpRequestBuilder<TBody = any> {
  private _request: IZHttpRequest<TBody>;

  /**
   * Copies a request and clones its headers.
   *
   * The underlying headers will be duplicated, but everything
   * else will be a shallow copy to preserve the body in the
   * case that it is a blob or other binary structure.
   *
   * @param other -
   *        The request to duplicate.
   *
   * @returns
   *        The duplicated object.
   */
  public static duplicate<TBody>(
    other: IZHttpRequest<TBody>,
  ): IZHttpRequest<TBody> {
    return { ...other, headers: structuredClone(other.headers) };
  }

  /**
   * Initializes a new instance of this object.
   *
   * The initial request uses GET and an empty URL.
   */
  public constructor() {
    this._request = {
      method: ZHttpMethod.Get,
      url: "",
    };
  }

  /**
   * Sets the method.
   *
   * @param method -
   *        The method to set.
   * @param body -
   *        The post, put, or patch body.
   *
   * @returns
   *        This object.
   */
  private _method(method: ZHttpMethod, body?: TBody): this {
    this._request.method = method;

    this._request.body = body;

    if (this._request.body === undefined) {
      delete this._request.body;
    }
    return this;
  }

  /**
   * Sets the method to GET and clears the body.
   *
   * @returns
   *        This object.
   */
  public get() {
    return this._method(ZHttpMethod.Get);
  }

  /**
   * Sets the method to POST and the content type to JSON.
   *
   * @param body -
   *        The optional request payload.
   *
   * @returns
   *        This object.
   */
  public post(body?: TBody) {
    return this._method(ZHttpMethod.Post, body).json();
  }

  /**
   * Sets the method to PUT and the content type to JSON.
   *
   * @param body -
   *        The optional request payload.
   *
   * @returns
   *        This object.
   */
  public put(body?: TBody) {
    return this._method(ZHttpMethod.Put, body).json();
  }

  /**
   * Sets the method to DELETE and clears the body.
   *
   * @returns
   *        This object.
   */
  public delete() {
    return this._method(ZHttpMethod.Delete);
  }

  /**
   * Sets the method to PATCH and the content type to JSON.
   *
   * @param body -
   *        The optional request payload.
   *
   * @returns
   *        This object.
   */
  public patch(body?: TBody) {
    return this._method(ZHttpMethod.Patch, body).json();
  }

  /**
   * Sets the method to OPTIONS and clears the body.
   *
   * @returns
   *        This object.
   */
  public options() {
    return this._method(ZHttpMethod.Options);
  }

  /**
   * Sets the method to HEAD and clears the body.
   *
   * @returns
   *        This object.
   */
  public head() {
    return this._method(ZHttpMethod.Head);
  }

  /**
   * Sets the target URL.
   *
   * @param url -
   *        The target URL.
   *
   * @returns
   *        This object.
   */
  public url(url: string): this {
    this._request.url = url;
    return this;
  }

  /**
   * Stores a timeout on the request for service implementations that support it.
   *
   * @param ms -
   *        The total number of milliseconds to wait.
   *
   * @returns
   *        The object.
   */
  public timeout(ms: number): this {
    this._request.timeout = ms;
    return this;
  }

  /**
   * Replaces the request headers.
   *
   * @param headers -
   *        The headers to set.
   *
   * @returns
   *        This object.
   */
  public headers(headers: Record<string, string>): this {
    this._request.headers = headers;
    return this;
  }

  /**
   * Sets an individual header.
   *
   * @param key -
   *        The header key to set.
   * @param value -
   *        The value to convert to a string, or null to remove the header.
   *
   * @returns
   *        This object.
   */
  public header(key: string, value: string | number | boolean | null): this {
    this._request.headers = this._request.headers || {};

    if (value == null) {
      delete this._request.headers[key];
    } else {
      this._request.headers[key] = `${value}`;
    }

    return this;
  }

  /**
   * Sets the content type header.
   *
   * @param type -
   *        The content MIME type.
   *
   * @returns
   *        This object.
   */
  public content(type: string) {
    return this.header("Content-Type", type);
  }

  /**
   * Sets the content type to JSON.
   *
   * @returns
   *        This object.
   */
  public json = this.content.bind(this, ZMimeTypeApplication.JSON);

  /**
   * Copies other to this object.
   *
   * @param other -
   *        The request to copy.
   *
   * @returns
   *        This object.
   */
  public copy(other: IZHttpRequest): this {
    this._request = ZHttpRequestBuilder.duplicate(other);
    return this;
  }

  /**
   * Returns a snapshot with cloned headers and the original body reference.
   *
   * @returns
   *        The constructed request.
   */
  public build(): IZHttpRequest {
    return ZHttpRequestBuilder.duplicate(this._request);
  }
}
