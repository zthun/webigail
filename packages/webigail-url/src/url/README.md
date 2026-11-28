# URLs

Build a URL from its components or parse an existing URL and modify it. Query
keys are sorted and query values are percent-encoded in the output. The builder
also supports GitHub, YouTube, and Gravatar links.

## Exports

| Export                     | Kind      | Description                                                |
| -------------------------- | --------- | ---------------------------------------------------------- |
| [`IZUrlInfo`](./url.mts)   | Interface | Describes the URL components returned by the builder.      |
| [`ZUrlBuilder`](./url.mts) | Class     | Builds and parses URLs and exposes their component values. |
| [`ZYouTubeApi`](./url.mts) | Enum      | Selects the YouTube watch or embed URL format.             |
