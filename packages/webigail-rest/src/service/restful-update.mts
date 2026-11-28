/**
 * A restful service that can update resources.
 *
 * @typeParam T -
 *        The type of resource being updated.
 */
export interface IZRestfulUpdate<T> {
  /**
   * Applies a partial update by sending PATCH to the resource URL.
   *
   * @param identification -
   *        The resource identifier.
   * @param fields -
   *        The fields to update.
   *
   * @returns
   *        A promise that resolves to the updated resource
   *        or rejects if the request fails.
   */
  update(identification: string, fields: Partial<T>): Promise<T>;
}
