# MIME Types

Use MIME type constants when setting data URL media types or HTTP content types.
The lookup lists the media types recognized by the data URL parser.

## Exports

| Export                                                | Kind       | Description                                                   |
| ----------------------------------------------------- | ---------- | ------------------------------------------------------------- |
| [`ZMimeType`](./mime-type.mts)                        | Type alias | Combines the application, image, and text MIME types.         |
| [`ZSupportedMimeTypes`](./mime-type.mts)              | Constant   | Looks up known MIME strings and the default for an empty key. |
| [`ZMimeTypeApplication`](./mime-type-application.mts) | Enum       | Defines JSON, ZIP, and raw byte MIME types.                   |
| [`ZMimeTypeImage`](./mime-type-image.mts)             | Enum       | Defines MIME types for supported image formats.               |
| [`ZMimeTypeText`](./mime-type-text.mts)               | Enum       | Defines MIME types for supported text formats.                |
