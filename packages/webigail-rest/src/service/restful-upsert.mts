/**
 * A restful service that can upsert resources.
 *
 * @typeParam T -
 *        The type of resource being created/updated.
 */
export interface IZRestfulUpsert<T> {
  /**
   * Sends PUT to the collection URL to create or update a resource.
   *
   * @param body -
   *        The resource the server should create or update.
   *
   * @returns
   *        A promise that resolves to the created or updated resource
   *        or rejects if the request fails.
   */
  upsert(body: T): Promise<T>;
}
