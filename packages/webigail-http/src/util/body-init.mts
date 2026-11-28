/**
 * Checks whether a request payload can pass through without JSON serialization.
 *
 * @param obj -
 *        The object to test.
 *
 * @returns
 *        True for null, undefined, strings, Blob, ArrayBuffer, array buffer
 *        views, FormData, URLSearchParams, and ReadableStream values.
 */
export function isBodyInit(obj: any): obj is BodyInit {
  return (
    obj == null ||
    typeof obj === "string" ||
    obj instanceof Blob ||
    obj instanceof ArrayBuffer ||
    ArrayBuffer.isView(obj) ||
    obj instanceof FormData ||
    obj instanceof URLSearchParams ||
    obj instanceof ReadableStream
  );
}

/**
 * Converts a request payload to a Fetch body.
 *
 * @param obj -
 *        The object to convert.
 *
 * @returns
 *        The original value when {@link isBodyInit} accepts it, or the
 *        result of JSON.stringify otherwise.
 *
 * @throws
 *        A TypeError when JSON serialization fails, for example on a
 *        circular reference.
 */
export function toBodyInit(obj: any): BodyInit {
  return isBodyInit(obj) ? obj : JSON.stringify(obj);
}
