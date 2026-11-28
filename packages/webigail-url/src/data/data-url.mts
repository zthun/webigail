import { last } from "lodash-es";

import { ZSupportedMimeTypes } from "../mime/mime-type.mjs";
import { ZMimeTypeApplication } from "../mime/mime-type-application.mjs";

/**
 * The media type, encoding, and decoded data of a data URL.
 */
export interface IZDataUrlInfo {
  /**
   * The MIME type and any media type parameters.
   */
  mimeType: string;

  /**
   * The output encoding.
   */
  encoding: "base64" | "utf8";

  /**
   * The raw data buffer.
   */
  buffer: Uint8Array;
}

/**
 * Builds and parses data URLs using UTF-8 text and optional Base64 encoding.
 */
export class ZDataUrlBuilder {
  /**
   * The representation of the data url object.
   */
  private _data: IZDataUrlInfo;

  /**
   * Initializes a new instance of this object.
   */
  public constructor() {
    this._data = {
      mimeType: "",
      encoding: "utf8",
      buffer: new Uint8Array([]),
    };
  }

  /**
   * Resets the builder and reads a data URL.
   *
   * An unsupported MIME type becomes application/octet-stream. A missing
   * data prefix, missing comma, or invalid Base64 payload leaves the
   * buffer empty.
   *
   * @param url -
   *        The data URL to parse.
   *
   * @returns
   *        This object.
   *
   * @throws
   *        A URIError for an invalid percent-encoded payload.
   */
  public parse(url: string): this {
    this._data = {
      mimeType: "",
      encoding: "utf8",
      buffer: new Uint8Array([]),
    };

    if (!url.startsWith("data:")) {
      return this;
    }

    url = url.substring(5);
    const parts = url.split(",");

    if (parts.length < 2) {
      return this;
    }

    const [mimeType, ...bodyParts] = parts;
    let [type, ...params] = mimeType.split(";");

    const isBase64 = last(params) === "base64";

    this._data.encoding = isBase64 ? "base64" : "utf8";

    if (isBase64) {
      params.pop();
    }

    if (!Object.hasOwnProperty.call(ZSupportedMimeTypes, type)) {
      type = ZMimeTypeApplication.OctetStream;
      params = [];
    }

    type = [type, ...params].join(";");

    this._data.mimeType = type;

    // Commas can be in the body.  Type this into chrome and you can
    // see that chrome actually parses it:  data:text/plain,cat,,,
    // We will support this here, but we're going to properly encode it.
    let body = bodyParts.join("%2C");

    if (isBase64) {
      try {
        body = atob(body);
      } catch {
        body = "";
      }
    } else {
      body = decodeURIComponent(body);
    }
    this._data.buffer = new TextEncoder().encode(body);
    return this;
  }

  /**
   * Sets the MIME type.
   *
   * @param type -
   *        The MIME type.
   *
   * @returns
   *        This object.
   */
  public mimeType(type: string): this {
    this._data.mimeType = type;
    return this;
  }

  /**
   * Sets the data buffer.
   *
   * @param data -
   *        The text to encode as UTF-8 or the byte array to store directly.
   *
   * @returns
   *        This object.
   */
  public buffer(data: string | Uint8Array): this {
    this._data.buffer =
      typeof data === "string" ? new TextEncoder().encode(data) : data;
    return this;
  }

  /**
   * Chooses Base64 or percent-encoded UTF-8 output.
   *
   * @param encoding -
   *        The output encoding.
   *
   * @returns
   *        This object.
   */
  public encode(encoding: "base64" | "utf8"): this {
    this._data.encoding = encoding;
    return this;
  }

  /**
   * Decodes the buffer as UTF-8 and builds the data URL.
   *
   * @returns
   *        The serialized data URL.
   *
   * @throws
   *        An InvalidCharacterError when Base64 output is selected and
   *        the decoded text contains a character outside Latin-1.
   */
  public build(): string {
    const protocol = "data";
    const modifier = this._data.encoding === "base64" ? ";base64" : "";

    let raw = new TextDecoder("utf8").decode(this._data.buffer);

    if (this._data.encoding === "utf8") {
      raw = encodeURIComponent(raw);

      // Note ! should be encoded as %21, but for uri's..it's not because
      // it's actually valid, but some servers don't accept ! as a character
      // and it must be encoded.  Just fix it here.
      raw = raw.split("!").join("%21");
    }

    if (this._data.encoding === "base64") {
      raw = btoa(raw);
    }

    return `${protocol}:${this._data.mimeType}${modifier},${raw}`;
  }

  /**
   * Returns a snapshot of the current data URL information.
   *
   * @returns
   *        The media type, encoding, and a copy of the buffer.
   */
  public info(): IZDataUrlInfo {
    const other = { ...this._data };
    other.buffer = this._data.buffer.slice();
    return other;
  }
}
