# Data URLs

Build and parse data URLs containing UTF-8 text. The builder supports
percent-encoded text and Base64 for text within Latin-1. It decodes input
buffers as UTF-8 when building a URL, so arbitrary binary data can change during
a round trip.

## Exports

| Export                              | Kind      | Description                                                   |
| ----------------------------------- | --------- | ------------------------------------------------------------- |
| [`IZDataUrlInfo`](./data-url.mts)   | Interface | Holds a MIME type, encoding, and byte buffer.                 |
| [`ZDataUrlBuilder`](./data-url.mts) | Class     | Builds and parses data URLs and returns a copy of their data. |
