# HTTP Results

Work with decoded response data, headers, and status codes. Use the result
builder to construct responses for tests and custom transports.

## Exports

| Export                                                                                 | Kind       | Description                                                   |
| -------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------- |
| [`IZHttpResult`](./http-result.mts)                                                    | Interface  | Holds an HTTP status, headers, and decoded response data.     |
| [`ZHttpResultBuilder`](./http-result.mts)                                              | Class      | Builds a result with status 200 and empty headers by default. |
| [`ZHttpCode`](./http-code.mts)                                                         | Type alias | Combines the status codes defined by the five enums.          |
| [`ZHttpCodeCategory`](./http-code.mts)                                                 | Enum       | Names the five HTTP status categories.                        |
| [`ZHttpCodeSeverity`](./http-code.mts)                                                 | Enum       | Labels statuses as info, success, warning, or error.          |
| [`getHttpCodeName`](./http-code.mts)                                                   | Function   | Looks up a status name.                                       |
| [`getHttpCodeDescription`](./http-code.mts)                                            | Function   | Looks up a status description.                                |
| [`getHttpCodeCategory`](./http-code.mts)                                               | Function   | Classifies a status by HTTP status range.                     |
| [`getHttpCodeSeverity`](./http-code.mts)                                               | Function   | Classifies a status by severity.                              |
| [`ZHttpCodeInformationalResponse`](./http-code-informational-response.mts)             | Enum       | Defines 1xx informational status codes.                       |
| [`ZHttpCodeInformationalResponseNames`](./http-code-informational-response.mts)        | Constant   | Maps 1xx informational status codes to English names.         |
| [`ZHttpCodeInformationalResponseDescriptions`](./http-code-informational-response.mts) | Constant   | Maps 1xx informational status codes to English descriptions.  |
| [`ZHttpCodeSuccess`](./http-code-success.mts)                                          | Enum       | Defines 2xx success status codes.                             |
| [`ZHttpCodeSuccessNames`](./http-code-success.mts)                                     | Constant   | Maps 2xx success status codes to English names.               |
| [`ZHttpCodeSuccessDescriptions`](./http-code-success.mts)                              | Constant   | Maps 2xx success status codes to English descriptions.        |
| [`ZHttpCodeRedirection`](./http-code-redirection.mts)                                  | Enum       | Defines 3xx redirection status codes.                         |
| [`ZHttpCodeRedirectionNames`](./http-code-redirection.mts)                             | Constant   | Maps 3xx redirection status codes to English names.           |
| [`ZHttpCodeRedirectionDescriptions`](./http-code-redirection.mts)                      | Constant   | Maps 3xx redirection status codes to English descriptions.    |
| [`ZHttpCodeClient`](./http-code-client.mts)                                            | Enum       | Defines 4xx client error status codes.                        |
| [`ZHttpCodeClientNames`](./http-code-client.mts)                                       | Constant   | Maps 4xx client error status codes to English names.          |
| [`ZHttpCodeClientDescriptions`](./http-code-client.mts)                                | Constant   | Maps 4xx client error status codes to English descriptions.   |
| [`ZHttpCodeServer`](./http-code-server.mts)                                            | Enum       | Defines 5xx server error status codes.                        |
| [`ZHttpCodeServerNames`](./http-code-server.mts)                                       | Constant   | Maps 5xx server error status codes to English names.          |
| [`ZHttpCodeServerDescriptions`](./http-code-server.mts)                                | Constant   | Maps 5xx server error status codes to English descriptions.   |
