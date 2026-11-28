import type { ZHttpCodeClient } from "./http-code-client.mjs";
import {
  ZHttpCodeClientDescriptions,
  ZHttpCodeClientNames,
} from "./http-code-client.mjs";
import type { ZHttpCodeInformationalResponse } from "./http-code-informational-response.mjs";
import {
  ZHttpCodeInformationalResponseDescriptions,
  ZHttpCodeInformationalResponseNames,
} from "./http-code-informational-response.mjs";
import type { ZHttpCodeRedirection } from "./http-code-redirection.mjs";
import {
  ZHttpCodeRedirectionDescriptions,
  ZHttpCodeRedirectionNames,
} from "./http-code-redirection.mjs";
import type { ZHttpCodeServer } from "./http-code-server.mjs";
import {
  ZHttpCodeServerDescriptions,
  ZHttpCodeServerNames,
} from "./http-code-server.mjs";
import type { ZHttpCodeSuccess } from "./http-code-success.mjs";
import {
  ZHttpCodeSuccessDescriptions,
  ZHttpCodeSuccessNames,
} from "./http-code-success.mjs";

/**
 * The HTTP status codes defined by the five status enums.
 */
export type ZHttpCode =
  | ZHttpCodeInformationalResponse
  | ZHttpCodeSuccess
  | ZHttpCodeRedirection
  | ZHttpCodeClient
  | ZHttpCodeServer;

/**
 * The display category for an HTTP status code.
 */
export enum ZHttpCodeCategory {
  /**
   * Status codes 100–199.
   */
  InformationalResponse = "Informational Response",
  /**
   * Status codes 200–299.
   */
  Success = "Success",
  /**
   * Status codes 300–399.
   */
  Redirection = "Redirection",
  /**
   * Status codes 400–499.
   */
  Client = "Client Error",
  /**
   * Status codes 500–599.
   */
  Server = "Server Error",
}

/**
 * The severity assigned to a status code range.
 */
export enum ZHttpCodeSeverity {
  /**
   * Covers informational responses (100-199) and redirection codes (300-399).
   */
  Info = "info",
  /**
   * Covers the success codes (200-299)
   */
  Success = "success",
  /**
   * Covers client errors (400-499).
   */
  Warning = "warning",
  /**
   * Covers server errors (500-599).
   */
  Error = "error",
}

/**
 * Gets the English name of a code.
 *
 * @param code -
 *        The code to retrieve the name for.
 *
 * @returns
 *        The mapped English name, or undefined for an unmapped status.
 */
export function getHttpCodeName(code: ZHttpCode): string {
  return (
    ZHttpCodeInformationalResponseNames[code] ||
    ZHttpCodeSuccessNames[code] ||
    ZHttpCodeRedirectionNames[code] ||
    ZHttpCodeClientNames[code] ||
    ZHttpCodeServerNames[code]
  );
}

/**
 * Gets the English description of a code.
 *
 * @param code -
 *        The code to retrieve the description for.
 *
 * @returns
 *        The mapped English description, or undefined for an unmapped status.
 */
export function getHttpCodeDescription(code: ZHttpCode) {
  return (
    ZHttpCodeInformationalResponseDescriptions[code] ||
    ZHttpCodeSuccessDescriptions[code] ||
    ZHttpCodeRedirectionDescriptions[code] ||
    ZHttpCodeClientDescriptions[code] ||
    ZHttpCodeServerDescriptions[code]
  );
}

/**
 * Gets the severity of a code.
 *
 * @param code -
 *        The HTTP status code to classify.
 *
 * @returns
 *        The severity of a code.
 */
export function getHttpCodeSeverity(code: ZHttpCode): ZHttpCodeSeverity {
  const _code = +code;

  if (_code >= 200 && _code < 300) {
    return ZHttpCodeSeverity.Success;
  }

  if (_code >= 400 && _code < 500) {
    return ZHttpCodeSeverity.Warning;
  }

  if (_code >= 500) {
    return ZHttpCodeSeverity.Error;
  }

  return ZHttpCodeSeverity.Info;
}

/**
 * Gets the category of a code.
 *
 * @param code -
 *        The HTTP status code to classify.
 *
 * @returns
 *        The code category.
 */
export function getHttpCodeCategory(code: ZHttpCode): ZHttpCodeCategory {
  const _code = +code;

  if (_code >= 100 && _code < 200) {
    return ZHttpCodeCategory.InformationalResponse;
  }

  if (_code >= 200 && _code < 300) {
    return ZHttpCodeCategory.Success;
  }

  if (_code >= 300 && _code < 400) {
    return ZHttpCodeCategory.Redirection;
  }

  if (_code >= 400 && _code < 500) {
    return ZHttpCodeCategory.Client;
  }

  return ZHttpCodeCategory.Server;
}
