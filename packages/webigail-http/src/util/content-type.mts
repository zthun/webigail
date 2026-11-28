/**
 * Reads a Fetch response body using its Content-Type header.
 *
 * JSON and +json responses use json(), multipart/form-data uses formData(),
 * and text and +xml responses use text(). Other responses use blob().
 *
 * @param res -
 *        The response whose body will be consumed.
 *
 * @returns
 *        A promise that resolves to the decoded data or rejects if reading
 *        or decoding the body fails.
 */
export function fromContentType(res: Response): Promise<any> {
  const contentType = res.headers.get("content-type");

  if (
    contentType?.startsWith("application/json") ||
    contentType?.endsWith("+json")
  ) {
    return res.json();
  }

  if (contentType?.startsWith("multipart/form-data")) {
    return res.formData();
  }

  if (contentType?.startsWith("text") || contentType?.endsWith("+xml")) {
    return res.text();
  }

  return res.blob();
}
