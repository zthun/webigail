import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import type { IZHttpService } from "@zthun/webigail-http";
import { ZHttpRequestBuilder } from "@zthun/webigail-http";
import { ZUrlBuilder } from "@zthun/webigail-url";

import { ZRestfulUrlBuilder } from "../url/restful-url.mjs";
import type { IZRestfulCreate } from "./restful-create.mjs";
import type { IZRestfulDelete } from "./restful-delete.mjs";
import type { IZRestfulGet } from "./restful-get.mjs";
import type { IZRestfulUpdate } from "./restful-update.mjs";
import type { IZRestfulUpsert } from "./restful-upsert.mjs";

/**
 * A resource client that combines CRUD, upsert, and collection queries.
 *
 * @typeParam T -
 *        The type of resource being retrieved or mutated.
 */
export interface IZRestfulService<T>
  extends
    IZRestfulCreate<T>,
    IZRestfulDelete,
    IZRestfulGet<T>,
    IZRestfulUpdate<T>,
    IZRestfulUpdate<T>,
    IZRestfulUpsert<T>,
    IZDataSource<T> {}

/**
 * An HTTP-backed client for a collection and its individual resources.
 *
 * Call the methods supported by the server at the configured collection URL.
 *
 * @typeParam T -
 *        The type of resource being retrieved or mutated.
 */
export class ZRestfulService<T> implements IZRestfulService<T> {
  /**
   * Initializes a new instance of this object.
   *
   * @param _http -
   *        The HTTP service that sends the requests.
   * @param _endpointUrl -
   *        The collection URL, including any shared query parameters.
   *        Collection queries replace page, size, search, filter, and sort.
   * @param _request -
   *        The optional base request. Use its headers for shared metadata
   *        such as authorization.
   */
  public constructor(
    private readonly _http: IZHttpService,
    private readonly _endpointUrl: string,
    private readonly _request = new ZHttpRequestBuilder<T>().build(),
  ) {}

  /**
   * Builds the collection or individual resource URL.
   *
   * @param identification -
   *        The resource identifier. A falsy value selects the collection URL.
   *
   * @returns
   *        A URL builder for the selected endpoint.
   */
  public endpoint(identification?: number | string) {
    const url = new ZUrlBuilder().parse(this._endpointUrl);
    return identification ? url.append(`${identification}`) : url;
  }

  /**
   * Requests the matching resource count with page and size both set to 1.
   *
   * @param req -
   *        The collection query, including search and filters.
   *
   * @returns
   *        A promise that resolves to the response's count field or rejects
   *        if the request fails.
   */
  public async count(req: IZDataRequest): Promise<number> {
    const r = new ZHttpRequestBuilder()
      .copy(this._request)
      .get()
      .url(
        new ZRestfulUrlBuilder(this.endpoint().build())
          .from(req)
          .count()
          .build(),
      )
      .build();
    const { data: page } = await this._http.request<any>(r);
    return page.count;
  }

  /**
   * Retrieves a page of matching resources.
   *
   * @param req -
   *        The pagination, search, filter, and sort options.
   *
   * @returns
   *        A promise that resolves to the response's data or result array,
   *        or rejects if the request fails.
   */
  public async retrieve(req: IZDataRequest): Promise<T[]> {
    const r = new ZHttpRequestBuilder()
      .copy(this._request)
      .get()
      .url(new ZRestfulUrlBuilder(this.endpoint().build()).from(req).build())
      .build();
    const { data: page } = await this._http.request<any>(r);
    return page.data ?? page.result;
  }

  /** {@inheritDoc IZRestfulGet.get} */
  public async get(identification: number | string): Promise<T> {
    const url = this.endpoint(identification).build();
    const r = new ZHttpRequestBuilder()
      .copy(this._request)
      .get()
      .url(url)
      .build();
    const { data } = await this._http.request<T>(r);
    return data;
  }

  /** {@inheritDoc IZRestfulCreate.create} */
  public async create(body: T): Promise<T> {
    const url = this.endpoint().build();
    const r = new ZHttpRequestBuilder<T>()
      .copy(this._request)
      .post(body)
      .url(url)
      .build();
    const { data } = await this._http.request<T>(r);
    return data;
  }

  /** {@inheritDoc IZRestfulUpsert.upsert} */
  public async upsert(body: T): Promise<T> {
    const url = this.endpoint().build();
    const r = new ZHttpRequestBuilder<T>()
      .copy(this._request)
      .put(body)
      .url(url)
      .build();
    const { data } = await this._http.request<T>(r);
    return data;
  }

  /**
   * Applies a partial update by sending PATCH to the resource URL.
   *
   * @param identification -
   *        The string or numeric resource identifier.
   * @param fields -
   *        The fields to update.
   *
   * @returns
   *        A promise that resolves to the updated resource or rejects if the request fails.
   */
  public async update(
    identification: number | string,
    fields: Partial<T>,
  ): Promise<T> {
    const url = this.endpoint(identification).build();
    const r = new ZHttpRequestBuilder<Partial<T>>()
      .copy(this._request)
      .patch(fields)
      .url(url)
      .build();
    const { data } = await this._http.request<T>(r);
    return data;
  }

  /**
   * Deletes a resource by sending DELETE to its URL.
   *
   * @param identification -
   *        The string or numeric resource identifier.
   *
   * @returns
   *        A promise that resolves after deletion or rejects if the request fails.
   */
  public async delete(identification: number | string): Promise<void> {
    const url = this.endpoint(identification).build();
    const r = new ZHttpRequestBuilder<undefined>()
      .copy(this._request)
      .delete()
      .url(url)
      .build();
    await this._http.request(r);
  }
}
