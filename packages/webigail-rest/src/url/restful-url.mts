import type { IZDataRequest } from "@zthun/helpful-query";
import { ZFilterSerialize, ZSortSerialize } from "@zthun/helpful-query";
import { ZUrlBuilder } from "@zthun/webigail-url";

/**
 * Builds a REST collection URL with pagination, search, filter, and sort.
 */
export class ZRestfulUrlBuilder {
  private _url: ZUrlBuilder;

  /**
   * Initializes a new instance of this object.
   *
   * @param baseUrl -
   *        The collection URL, including any existing query parameters.
   */
  public constructor(baseUrl: string) {
    this._url = new ZUrlBuilder().parse(baseUrl);
  }

  /**
   * Replaces the collection query parameters using the supplied request.
   *
   * Missing query options clear the corresponding parameters.
   *
   * @param request -
   *        The collection query options.
   *
   * @returns
   *        This object.
   */
  public from(request: IZDataRequest): this {
    this._url = this._url
      .page(request.page)
      .size(request.size)
      .search(request.search)
      .filter(new ZFilterSerialize().serialize(request.filter))
      .sort(new ZSortSerialize().serialize(request.sort));
    return this;
  }

  /**
   * Prepares a count request by setting size and page to 1 and clearing sort.
   *
   * @returns
   *        This object.
   */
  public count(): this {
    this._url = this._url.size(1).page(1).sort(null);
    return this;
  }

  /**
   * Builds the collection URL.
   *
   * @returns
   *        The collection URL string.
   */
  public build(): string {
    return this._url.build();
  }
}
