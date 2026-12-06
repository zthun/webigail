import { sortBy, trim, trimEnd, trimStart } from "lodash-es";
import URLParse from "url-parse";

/**
 * The components of a URL managed by ZUrlBuilder.
 */
export interface IZUrlInfo {
  /**
   * The protocol for the URL.
   */
  protocol: string;

  /**
   * The username.
   */
  username?: string;

  /**
   * The password.
   */
  password?: string;

  /**
   * The host.
   */
  hostname: string;

  /**
   * The port number.
   */
  port?: number;

  /**
   * The path segments, joined with slashes when serialized.
   */
  path: string[];

  /**
   * The client side hash route.
   */
  hash?: string;

  /**
   * The list of query parameters in insertion order.
   */
  params: Array<{ key: string; val: string }>;
}

/**
 * The API to target for YouTube.
 */
export enum ZYouTubeApi {
  /**
   * An embedded video link.
   */
  Embed = "embed",
  /**
   * A watch video link.
   */
  Watch = "watch",
}

/**
 * Builds a URL from its components and can initialize them from a URL string.
 */
export class ZUrlBuilder {
  /**
   * The URL to the gravatar API.
   */
  public static UrlGravatar = "https://s.gravatar.com/avatar";

  /**
   * The URL to GitHub.
   *
   * Mostly use to reference source code.
   */
  public static UrlGithub = "https://github.com";

  /**
   * The URL to LinkedIn.
   *
   * Mostly used to link from resume like sites.
   */
  public static UrlLinkedIn = "https://linkedin.com";

  /**
   * The URL to youtube.
   *
   * This is mostly used to embed videos.
   */
  public static UrlYouTube = "https://www.youtube.com";

  /**
   * A mapping between protocol and default port.
   */
  public static ProtocolPorts = {
    http: 80,
    https: 443,
    ftp: 21,
    sftp: 22,
    ssh: 22,
    smtp: 25,
    smb: 445,
  };

  /**
   * Gets whether the given protocols default port is port.
   *
   * The main purpose of this method is to determine if a URL requires
   * a port section.  Therefore, there are some special behaviors which may
   * not be obvious:
   *
   * 1.  If the port is falsy then this method returns true.
   * 2.  If the port is NaN, then this method returns true.
   * 3.  If the port is a string that evaluates to 0, then this method returns true.
   * 4.  If port is less than 0, then this method returns true.
   *
   * @param protocol -
   *        The protocol to check.
   * @param port -
   *        The port to compare.
   *
   * @returns
   *        True if the default port for protocol is port.
   */
  public static defaults(protocol: string, port: string | number): boolean {
    const numericPort = +port;

    if (isNaN(numericPort) || numericPort < 1) {
      return true;
    }

    return ZUrlBuilder.ProtocolPorts[protocol] === +port;
  }

  /**
   * The representation of the URL object.
   */
  private readonly _url: IZUrlInfo;

  /**
   * Initializes a new instance of this object.
   *
   * @param protocol -
   *        The scheme. Defaults to http.
   * @param hostname -
   *        The host name. Defaults to localhost.
   */
  public constructor(protocol = "http", hostname = "localhost") {
    this._url = {
      protocol,
      hostname,
      path: ["/"],
      hash: "",
      params: [],
    };
  }

  /**
   * Copies the scheme, host, path, port, and hash from a browser location
   * and appends its query parameters.
   *
   * @param loc -
   *        The browser location to read.
   *
   * @returns
   *        This object.
   */
  public location(loc: Location): this {
    this.protocol(loc.protocol)
      .hostname(loc.hostname)
      .hash(loc.hash)
      .path(loc.pathname)
      .port(+loc.port);

    let search = loc.search;

    if (search.startsWith("?")) {
      search = search.slice(1);
      const pairs = search.split("&");
      pairs
        .map((pair) => pair.split("="))
        .forEach((matrix) => this.param(matrix[0], matrix[1]));
    }

    return this;
  }

  /**
   * Builds from a browser location, clears the hash, and replaces the path.
   *
   * @param loc -
   *        The browser location to read.
   * @param basePath -
   *        The replacement path. Defaults to api.
   *
   * @returns
   *        This object.
   */
  public api(loc: Location, basePath = "api"): this {
    return this.location(loc).hash("").path(basePath);
  }

  /**
   * Parses a URL, replacing its components and appending its query parameters.
   *
   * If you give this a path without the protocol and hostname, then it will
   * automatically append the protocol and host of the browser window if it
   * exists.
   *
   * Use clearParams() before parsing to start with an empty query.
   *
   * @param url -
   *        The URL to parse.
   *
   * @returns
   *        This object.
   */
  public parse(url: string) {
    const current = new URLParse(url, true);

    this.protocol(current.protocol)
      .username(current.username)
      .password(current.password)
      .hostname(current.hostname)
      .hash(current.hash)
      .path(current.pathname)
      .port(current.port ? +current.port : undefined);

    Object.keys(current.query).forEach((key) =>
      this.param(key, current.query[key] as string),
    );

    return this;
  }

  /**
   * Sets the URL for a user gravatar.
   *
   * @param hash -
   *        The precomputed email hash for the avatar.
   * @param size -
   *        The image size in pixels.
   *
   * @returns
   *        This object.
   */
  public gravatar(hash?: string, size?: number): this {
    let current = this.parse(ZUrlBuilder.UrlGravatar);
    current = hash ? current.append(hash) : current;
    current = size ? current.param("s", String(size)) : current;
    return current;
  }

  /**
   * Sets the route to be the root of GitHub.
   *
   * @returns
   *        This object.
   */
  public github(): this;

  /**
   * Sets the route to be a user or organizations GitHub page.
   *
   * @param scope -
   *        The target user or organization.
   *
   * @returns
   *        This object.
   */
  public github(scope: string): this;

  /**
   * Sets the route to be a user or organizations GitHub
   * project page.
   *
   * @param scope -
   *        The target user or organization.
   * @param project -
   *        The target project.
   *
   * @returns
   *        This object.
   */
  public github(scope: string, project: string): this;

  /**
   * Sets the route to be a user or organizations GitHub
   * project page.
   *
   * @param scope -
   *        The target user or organization.
   * @param project -
   *        The target project.
   *
   * @returns
   *        This object.
   */
  public github(scope?: string, project?: string): this {
    let current = this.clearParams()
      .hash(undefined)
      .parse(ZUrlBuilder.UrlGithub);

    if (scope && project) {
      current = current.append(scope).append(project);
    } else if (scope) {
      current = current.append(scope);
    }

    return current;
  }

  /**
   * Sets the URL to the LinkedIn home page or an individual profile.
   *
   * @param who -
   *        The optional profile identifier.
   *
   * @returns
   *        This object.
   */
  public linkedIn(who?: string): this {
    const current = this.parse(ZUrlBuilder.UrlLinkedIn);
    return who ? current.append("in").append(who) : current;
  }

  /**
   * Sets the URL for a target video on YouTube.
   *
   * @param api -
   *        The target API.  If this is watch, then
   *        it will be a target link to a youTube URL.
   *        If this is embed, then it will be a target
   *        link that can be put into an iframe for
   *        embedded youtube videos.
   * @param id -
   *        The id of the video to watch.
   *
   * @returns
   *        This object.
   */
  public youTube(api: ZYouTubeApi, id: string): this;

  /**
   * Sets the URL to the base YouTube domain.
   *
   * @returns
   *        This object.
   */
  public youTube(): this;

  /**
   * Sets the URL target to something on YouTube.
   *
   * @param api -
   *        The supported API.
   * @param id -
   *        The id of the video.  If API is set,
   *        then this parameter is required.
   *
   * @returns
   *        This builder, configured for a video or the YouTube home page.
   */
  public youTube(api?: ZYouTubeApi, id?: string) {
    let current = this.parse(ZUrlBuilder.UrlYouTube);
    current = api ? current.path(`${api}/${id}`) : current;

    // The watch api is a little bizarre that they don't actually
    // use the same format as their other apis.  So we will handle this here.
    if (api === ZYouTubeApi.Watch) {
      current = current.path(api).param("v", id!);
    }

    return current;
  }

  /**
   * Sets the protocol.
   *
   * @param protocol -
   *        The protocol.
   *
   * @returns
   *        This object.
   */
  public protocol(protocol: string): this {
    this._url.protocol = protocol;
    return this;
  }

  /**
   * Sets the user name.
   *
   * Used for things like ssh and ftp.
   *
   * @param user -
   *        The username
   *
   * @returns
   *        This object.
   */
  public username(user: string | undefined): this {
    this._url.username = user;
    return this;
  }

  /**
   * Sets the password.
   *
   * This is only valid if the username is set.
   *
   * @param pwd -
   *        The user password.
   *
   * @returns
   *        This object.
   */
  public password(pwd: string | undefined): this {
    this._url.password = pwd;
    return this;
  }

  /**
   * Sets the host name.
   *
   * This sets the entire hostname as the root domain.  This
   * will blow away any subdomains added, so it's best to
   * call this method first.
   *
   * @param host -
   *        The hostname.
   *
   * @returns
   *        This object.
   */
  public hostname(host: string): this {
    this._url.hostname = host;
    return this;
  }

  /**
   * Adds a subdomain in front of the hostname.
   *
   * If a hostname was never set, then domain becomes the hostname.
   *
   * @param domain -
   *        The domain to append.
   *
   * @returns
   *        This object.
   */
  public subdomain(domain: string): this {
    this._url.hostname = this._url.hostname
      ? `${domain}.${this._url.hostname}`
      : domain;
    return this;
  }

  /**
   * Removes a subdomain from the current domain.
   *
   * @returns
   *        This object.
   */
  public popSubdomain(): this {
    const parts = this._url.hostname.split(".");
    parts.splice(0, 1);
    this._url.hostname = parts.join(".");
    return this;
  }

  /**
   * Sets the port.
   *
   * @param port -
   *        The port.
   *
   * @returns
   *        This object.
   */
  public port(port: number | undefined): this {
    this._url.port = port;
    return this;
  }

  /**
   * Removes all existing path segments and restarts the path.
   *
   * @param path -
   *        The starting path.
   *
   * @returns
   *        This object.
   */
  public path(path: string): this {
    this._url.path = [path];
    return this;
  }

  /**
   * Appends a path segment.
   *
   * @param path -
   *        The segment to append.
   *
   * @returns
   *        This object.
   */
  public append(path: string): this {
    this._url.path.push(path);
    return this;
  }

  /**
   * Sets the hash section.
   *
   * @param hash -
   *        The hash section.
   *
   * @returns
   *        This object.
   */
  public hash(hash: string | undefined): this {
    this._url.hash = hash;
    return this;
  }

  /**
   * Appends a query parameter. Existing values with the same key are kept.
   *
   * @param key -
   *        The parameter key.
   * @param val -
   *        The parameter value.
   *
   * @returns
   *        This object.
   */
  public param(key: string, val: string): this {
    this._url.params.push({ key, val });
    return this;
  }

  /**
   * Replaces all values for a query parameter.
   *
   * @param key -
   *        The parameter key that can have only one.
   * @param val -
   *        The replacement value. Omit it or pass an empty string to clear the key.
   *
   * @returns
   *        This object.
   */
  public onlyParam(key: string, val?: string): this {
    this._url.params = this._url.params.filter((p) => p.key !== key);
    return val ? this.param(key, val) : this;
  }

  /**
   * Removes all query parameters.
   *
   * @returns
   *        This object.
   */
  public clearParams() {
    this._url.params = [];
    return this;
  }

  /**
   * Adds a page param.
   *
   * @param page -
   *        The page param to add.  If this is null, undefined,
   *        or less than 1, then any page param is deleted.
   *
   * @returns
   *        This object.
   */
  public page(page?: number | null): this {
    return this.onlyParam(
      "page",
      page == null || page < 1 ? undefined : String(page),
    );
  }

  /**
   * Adds a size param.
   *
   * @param size -
   *        The size param to add.  If this is null, undefined,
   *        or less than 0, then any size param is deleted.
   *
   * @returns
   *        This object.
   */
  public size(size?: number | null): this {
    return this.onlyParam(
      "size",
      size == null || size < 0 ? undefined : String(size),
    );
  }

  /**
   * Adds a search param.
   *
   * @param search -
   *        The search param to add.  If this is null, undefined,
   *        or empty, then any search param is deleted.
   *
   * @returns
   *        This object.
   */
  public search(search?: string | null): this {
    return this.onlyParam("search", search || undefined);
  }

  /**
   * Adds a filter param.
   *
   * @param filter -
   *        The filter param to add.  If this is null, undefined,
   *        or empty, then the parameter is removed.
   *
   * @returns
   *        This object.
   */
  public filter(filter?: string | null): this {
    return this.onlyParam("filter", filter || undefined);
  }

  /**
   * Adds a sort param.
   *
   * @param sort -
   *        The sort param to add.  If this is null, undefined,
   *        or empty, then the parameter is removed.
   *
   * @returns
   *        This object.
   */
  public sort(sort?: string | null): this {
    return this.onlyParam("sort", sort || undefined);
  }

  /**
   * Builds the URL with query keys sorted and query values percent-encoded.
   * The query string is prefixed with /?.
   *
   * @returns
   *        The serialized URL.
   *
   * @throws
   *        A URIError if a query value contains an unpaired UTF-16 surrogate.
   */
  public build(): string {
    const search = sortBy(this._url.params, (p) => p.key)
      .map((param) => `${param.key}=${encodeURIComponent(param.val)}`)
      .join("&");
    const user = trim(this._url.username);
    const password = trim(this._url.password);
    let protocol = trim(this._url.protocol);
    let host = trim(this._url.hostname);
    let port = String(this._url.port);
    let hash = trim(this._url.hash);
    let path = this._url.path.map((segment) => trim(segment, "/")).join("/");
    let credentials = "";

    protocol = trimEnd(protocol, "/:");
    host = trim(host, "/");
    hash = trimStart(hash, "#");
    path = trim(path, "/");

    if (ZUrlBuilder.defaults(protocol, port)) {
      port = "";
    } else {
      port = `:${port}`;
    }

    if (user) {
      credentials = password ? `${user}:${password}@` : `${user}@`;
    }

    let url = `${protocol}://${credentials}${host}${port}`;

    if (path) {
      url = `${url}/${path}`;
    }

    if (search) {
      url = `${url}/?${search}`;
    }

    if (hash) {
      url = `${url}#${hash}`;
    }

    return url;
  }

  /**
   * Returns a copy of the components currently held by the builder.
   *
   * @returns
   *        A copy of the current URL information.
   */
  public info(): IZUrlInfo {
    return JSON.parse(JSON.stringify(this._url));
  }
}
