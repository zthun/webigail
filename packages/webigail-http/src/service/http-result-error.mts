import { getHttpCodeName, type ZHttpCode } from "../result/http-code.mjs";
import type { IZHttpResult } from "../result/http-result.mjs";

/** An HTTP failure carrying its result and a message derived from the status. */
export class ZHttpResultError extends Error implements IZHttpResult {
  /** {@inheritDoc IZHttpResult.status} */
  public readonly status: ZHttpCode;
  /** {@inheritDoc IZHttpResult.headers} */
  public readonly headers: Record<string, any>;
  /** {@inheritDoc IZHttpResult.data} */
  public readonly data: any;

  /**
   * Initializes a new instance of this object.
   *
   * @param result -
   *        The failed result to expose on the error.
   */
  public constructor(result: IZHttpResult) {
    super(getHttpCodeName(result.status));

    this.status = result.status;
    this.headers = result.headers;
    this.data = result.data;
  }
}
