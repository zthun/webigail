/**
 * A service that can be used to delete resources.
 */
export interface IZRestfulDelete {
  /**
   * Deletes a resource by sending DELETE to its URL.
   *
   * @param identification -
   *        The resource identifier.
   *
   * @returns
   *        A promise that resolves after deletion or rejects if the request fails.
   */
  delete(identification: string): Promise<void>;
}
