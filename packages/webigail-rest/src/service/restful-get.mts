/**
 * A service that can be used to get resources.
 *
 * @typeParam T -
 *        The type of resource being retrieved.
 */
export interface IZRestfulGet<T> {
  /**
   * Retrieves a resource by sending GET to its URL.
   *
   * @param identification -
   *        The resource identifier.
   *
   * @returns
   *        A promise that resolves to the requested resource
   *        or rejects if the request fails.
   */
  get(identification: number | string): Promise<T>;
}
