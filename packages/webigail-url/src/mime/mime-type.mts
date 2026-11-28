import { keyBy } from "lodash-es";

import { ZMimeTypeApplication } from "./mime-type-application.mjs";
import { ZMimeTypeImage } from "./mime-type-image.mjs";
import { ZMimeTypeText } from "./mime-type-text.mjs";

/**
 * MIME types for file data.
 */
export type ZMimeType = ZMimeTypeApplication | ZMimeTypeText | ZMimeTypeImage;

/**
 * A frozen lookup keyed by supported MIME type strings. The empty key
 * maps to the default text media type.
 */
export const ZSupportedMimeTypes = Object.freeze({
  ...{ "": "text/plain;charset=ASCII" },
  ...keyBy(Object.values(ZMimeTypeApplication)),
  ...keyBy(Object.values(ZMimeTypeText)),
  ...keyBy(Object.values(ZMimeTypeImage)),
});
