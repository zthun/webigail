/**
 * A service that can be used to create resources.
 *
 * @typeParam T -
 *        The type of resource being created.
 */
export interface IZRestfulCreate<T> {
  /**
   * Creates a resource by sending POST to the collection URL.
   *
   * @param body -
   *        The resource to create.
   *
   * @returns
   *        A promise that resolves to the created resource
   *        or rejects if the request fails.
   */
  create(body: T): Promise<T>;
}
