# HTTP Body Utilities

Prepare request bodies for Fetch and read response bodies according to the
content type.

## Exports

| Export                                  | Kind     | Description                                                        |
| --------------------------------------- | -------- | ------------------------------------------------------------------ |
| [`isBodyInit`](./body-init.mts)         | Function | Checks whether a body can pass through without JSON serialization. |
| [`toBodyInit`](./body-init.mts)         | Function | Passes through supported bodies and JSON-serializes other values.  |
| [`fromContentType`](./content-type.mts) | Function | Reads JSON, multipart form data, text, or a fallback Blob.         |
