"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AlAdhanClient: () => AlAdhanClient,
  AlAdhanEnums: () => enums_exports,
  AlAdhanRequests: () => requests_exports2,
  AlAdhanTypes: () => types_exports,
  AlQuranClient: () => AlQuranClient,
  AlQuranEnums: () => enums_exports2,
  AlQuranRequests: () => requests_exports,
  AlQuranTypes: () => types_exports2,
  ApiException: () => ApiException,
  BoycottIsraeliClient: () => BoycottIsraeliClient,
  BoycottIsraeliRequests: () => requests_exports3,
  BoycottIsraeliTypes: () => types_exports3,
  EventsClient: () => EventsClient,
  EventsRequests: () => requests_exports5,
  EventsTypes: () => types_exports6,
  IlmTypes: () => types_exports5,
  OneClient: () => OneClient,
  OneRequests: () => requests_exports6,
  OneTypes: () => types_exports7,
  PeopleClient: () => PeopleClient,
  PeopleRequests: () => requests_exports7,
  PeopleTypes: () => types_exports8,
  PrayClient: () => PrayClient,
  PrayRequests: () => requests_exports8,
  PrayTypes: () => types_exports9,
  QuotesClient: () => QuotesClient,
  QuotesRequests: () => requests_exports9,
  QuotesTypes: () => types_exports10,
  SermonsClient: () => SermonsClient,
  SermonsRequests: () => requests_exports4,
  SermonsTypes: () => types_exports4,
  StoriesClient: () => StoriesClient,
  StoriesRequests: () => requests_exports10,
  StoriesTypes: () => types_exports11
});
module.exports = __toCommonJS(index_exports);

// src/utils/http.ts
var normalizeValue = (value) => {
  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }
  return String(value);
};
var buildUrl = (baseUrl, path, query = {}) => {
  const trimmedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const trimmedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${trimmedBase}${trimmedPath}`);
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === void 0) {
      continue;
    }
    url.searchParams.set(key, normalizeValue(value));
  }
  return url.toString();
};

// src/http/api-exception.ts
var ApiException = class _ApiException extends Error {
  constructor(message, statusCode, error = null) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
  }
  static async fromResponse(response) {
    const statusCode = response.status;
    let error = null;
    try {
      const payload = await response.json();
      if (payload && typeof payload === "object" && typeof payload.code === "number" && typeof payload.status === "string") {
        const data = typeof payload.data === "string" || payload.data === null || typeof payload.data === "object" ? payload.data : null;
        error = { code: payload.code, status: payload.status, data };
      }
    } catch {
      error = null;
    }
    const message = error?.status ?? "API request failed";
    return new _ApiException(message, statusCode, error);
  }
};

// src/http/http-client.ts
var _HttpClient = class _HttpClient {
  constructor(config) {
    this.baseUrl = config.baseUrl;
    this.defaultHeaders = config.defaultHeaders ?? {};
    this.defaultQuery = config.defaultQuery ?? {};
    this.timeoutMs = config.timeoutMs ?? null;
    this.userAgent = config.userAgent ?? null;
    if (config.fetch) {
      this.fetchImpl = config.fetch;
    } else if (typeof fetch !== "undefined") {
      this.fetchImpl = fetch.bind(globalThis);
    } else {
      throw new Error("Global fetch is not available. Provide a fetch implementation.");
    }
  }
  async getJson(path, query = {}, headers = {}) {
    return this.requestJson("GET", path, query, headers);
  }
  async requestJson(method, path, query = {}, headers = {}, body) {
    const encodedBody = body === void 0 ? void 0 : JSON.stringify(body);
    const requestHeaders = encodedBody === void 0 ? headers : { "Content-Type": "application/json", ...headers };
    const response = await this.sendWithRetry(path, query, requestHeaders, method, encodedBody);
    if (!response.ok) {
      throw await ApiException.fromResponse(response);
    }
    const payload = await response.json();
    if (payload === null || typeof payload !== "object") {
      throw new ApiException("Expected JSON response body", response.status, null);
    }
    return payload;
  }
  async getBinary(path, query = {}, headers = {}) {
    const response = await this.sendWithRetry(path, query, headers);
    if (!response.ok) {
      throw await ApiException.fromResponse(response);
    }
    const contentType = response.headers.get("Content-Type") ?? "application/octet-stream";
    const buffer = new Uint8Array(await response.arrayBuffer());
    return { contentType, body: buffer };
  }
  mergeQuery(query) {
    return { ...this.defaultQuery, ...query };
  }
  mergeHeaders(headers) {
    const merged = { ...this.defaultHeaders, ...headers };
    if (this.userAgent) {
      merged["User-Agent"] = this.userAgent;
    }
    return merged;
  }
  async sendWithRetry(path, query, headers, method = "GET", body) {
    const url = buildUrl(this.baseUrl, path, this.mergeQuery(query));
    const mergedHeaders = this.mergeHeaders(headers);
    let attempt = 0;
    while (true) {
      attempt += 1;
      let controller = null;
      let timeoutId = null;
      if (this.timeoutMs !== null && typeof AbortController !== "undefined") {
        controller = new AbortController();
        timeoutId = setTimeout(() => controller?.abort(), this.timeoutMs);
      }
      try {
        const requestInit = {
          method,
          headers: mergedHeaders
        };
        if (body !== void 0) {
          requestInit.body = body;
        }
        if (controller) {
          requestInit.signal = controller.signal;
        }
        const response = await this.fetchImpl(url, requestInit);
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
        if (response.status === 429 && attempt < _HttpClient.MAX_ATTEMPTS) {
          await this.delay(1e3);
          continue;
        }
        return response;
      } catch (error) {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
        if (method === "GET" && attempt < _HttpClient.MAX_ATTEMPTS) {
          await this.delay(1e3);
          continue;
        }
        throw error;
      }
    }
  }
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
};
_HttpClient.MAX_ATTEMPTS = 2;
var HttpClient = _HttpClient;

// src/aladhan/asma-al-husna-client.ts
var AsmaAlHusnaClient = class {
  constructor(http) {
    this.http = http;
  }
  all(request) {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  byNumber(request) {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
};

// src/aladhan/islamic-calendar-client.ts
var IslamicCalendarClient = class {
  constructor(http) {
    this.http = http;
  }
  gToHCalendar(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hToGCalendar(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gToH(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hToG(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  nextHijriHoliday(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  currentIslamicYear(acceptEncoding) {
    return this.http.getJson("/currentIslamicYear", {}, this.encodingHeader(acceptEncoding));
  }
  currentIslamicMonth(acceptEncoding) {
    return this.http.getJson("/currentIslamicMonth", {}, this.encodingHeader(acceptEncoding));
  }
  islamicYearFromGregorianForRamadan(request) {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  hijriHolidays(request) {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  specialDays(acceptEncoding) {
    return this.http.getJson("/specialDays", {}, this.encodingHeader(acceptEncoding));
  }
  islamicMonths(acceptEncoding) {
    return this.http.getJson("/islamicMonths", {}, this.encodingHeader(acceptEncoding));
  }
  islamicHolidaysByHijriYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  methods(acceptEncoding) {
    return this.http.getJson("/islamicCalendar/methods", {}, this.encodingHeader(acceptEncoding));
  }
  encodingHeader(encoding) {
    if (!encoding) {
      return {};
    }
    return { "Accept-Encoding": encoding };
  }
};

// src/aladhan/prayer-times-client.ts
var PrayerTimesClient = class {
  constructor(http) {
    this.http = http;
  }
  dailyByCoordinates(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  dailyByAddress(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  dailyByCity(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  nextPrayerByCoordinates(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  nextPrayerByAddress(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByCoordinatesYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByCoordinatesMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByCoordinatesYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByCoordinatesMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  calendarByCoordinatesDateRange(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByAddressYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByAddressMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByAddressYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByAddressMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  calendarByAddressDateRange(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByCityYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hijriCalendarByCityMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByCityYear(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  gregorianCalendarByCityMonth(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  calendarByCityDateRange(request) {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  methods() {
    return this.http.getJson("/methods");
  }
};

// src/aladhan/qibla-client.ts
var QiblaClient = class {
  constructor(http) {
    this.http = http;
  }
  direction(request) {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  async compass(request) {
    return this.http.getBinary(request.path(), {}, request.toHeaders());
  }
};

// src/aladhan/aladhan-client.ts
var _AlAdhanClient = class _AlAdhanClient {
  constructor(http) {
    this.http = http;
    this.prayerTimesClient = new PrayerTimesClient(this.http);
    this.islamicCalendarClient = new IslamicCalendarClient(this.http);
    this.qiblaClient = new QiblaClient(this.http);
    this.asmaAlHusnaClient = new AsmaAlHusnaClient(this.http);
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _AlAdhanClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _AlAdhanClient(http);
  }
  /**
   * Async equivalent of {@link AlAdhanClient.create}. Today this just
   * resolves to the synchronous result; the async signature reserves
   * the slot for future capability-probe work so callers in async
   * scope don't have to mix sync + async factories.
   */
  static async createAsync(options = {}) {
    return _AlAdhanClient.create(options);
  }
  prayerTimes() {
    return this.prayerTimesClient;
  }
  islamicCalendar() {
    return this.islamicCalendarClient;
  }
  qibla() {
    return this.qiblaClient;
  }
  asmaAlHusna() {
    return this.asmaAlHusnaClient;
  }
};
_AlAdhanClient.DEFAULT_BASE_URL = "https://api.aladhan.com/v1";
var AlAdhanClient = _AlAdhanClient;

// src/alquran/requests/index.ts
var requests_exports = {};
__export(requests_exports, {
  AyahByNumberEditionRequest: () => AyahByNumberEditionRequest,
  AyahByNumberEditionsRequest: () => AyahByNumberEditionsRequest,
  AyahByNumberRequest: () => AyahByNumberRequest,
  EditionFormatRequest: () => EditionFormatRequest,
  EditionFormatsRequest: () => EditionFormatsRequest,
  EditionLanguageRequest: () => EditionLanguageRequest,
  EditionLanguagesRequest: () => EditionLanguagesRequest,
  EditionListRequest: () => EditionListRequest,
  EditionTypeRequest: () => EditionTypeRequest,
  EditionTypesRequest: () => EditionTypesRequest,
  HizbQuarterByEditionRequest: () => HizbQuarterByEditionRequest,
  HizbQuarterRequest: () => HizbQuarterRequest,
  JuzByEditionRequest: () => JuzByEditionRequest,
  JuzRequest: () => JuzRequest,
  ManzilByEditionRequest: () => ManzilByEditionRequest,
  ManzilRequest: () => ManzilRequest,
  MetaRequest: () => MetaRequest,
  PageByEditionRequest: () => PageByEditionRequest,
  PageRequest: () => PageRequest,
  QuranByEditionRequest: () => QuranByEditionRequest,
  QuranRequest: () => QuranRequest,
  RandomAyahByEditionRequest: () => RandomAyahByEditionRequest,
  RandomAyahByEditionsRequest: () => RandomAyahByEditionsRequest,
  RandomAyahRequest: () => RandomAyahRequest,
  RukuByEditionRequest: () => RukuByEditionRequest,
  RukuRequest: () => RukuRequest,
  SajdaByEditionRequest: () => SajdaByEditionRequest,
  SajdaRequest: () => SajdaRequest,
  SearchRequest: () => SearchRequest,
  SearchSurahLanguageRequest: () => SearchSurahLanguageRequest,
  SearchSurahRequest: () => SearchSurahRequest,
  SectionOptions: () => SectionOptions,
  SurahByEditionRequest: () => SurahByEditionRequest,
  SurahByEditionsRequest: () => SurahByEditionsRequest,
  SurahListRequest: () => SurahListRequest,
  SurahRequest: () => SurahRequest
});

// src/alquran/requests/AyahByNumberEditionRequest.ts
var AyahByNumberEditionRequest = class {
  /**
   * @param number  Global ayah number (1–6236) OR a sūrah-ayah reference
   *                such as `"2:255"`. Both forms are accepted by the
   *                upstream endpoint.
   * @param edition Edition identifier, e.g. `"quran-uthmani"` or `"en.sahih"`.
   */
  constructor(number, edition, acceptEncoding = null) {
    this.number = number;
    this.edition = edition;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/ayah/${this.number}/${this.edition}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/AyahByNumberEditionsRequest.ts
var AyahByNumberEditionsRequest = class {
  /**
   * @param number   Global ayah number (1–6236) OR a sūrah-ayah reference
   *                 such as `"2:255"`. Both forms are accepted upstream.
   * @param editions Edition identifiers; at least one is required.
   */
  constructor(number, editions, acceptEncoding = null) {
    this.number = number;
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }
    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/ayah/${this.number}/editions/${this.editions.join(",")}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/AyahByNumberRequest.ts
var AyahByNumberRequest = class {
  /**
   * @param number Either a global ayah number (1–6236) or a sūrah-ayah
   *               reference such as `"2:255"`. Both forms are accepted by
   *               the upstream endpoint.
   */
  constructor(number, acceptEncoding = null) {
    this.number = number;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/ayah/${this.number}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionFormatRequest.ts
var EditionFormatRequest = class {
  constructor(format, acceptEncoding = null) {
    this.format = format;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/edition/format/${this.format}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionFormatsRequest.ts
var EditionFormatsRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/edition/format";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionLanguageRequest.ts
var EditionLanguageRequest = class {
  constructor(language, acceptEncoding = null) {
    this.language = language;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/edition/language/${this.language}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionLanguagesRequest.ts
var EditionLanguagesRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/edition/language";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionListRequest.ts
var EditionListRequest = class {
  constructor(type = null, format = null, language = null, acceptEncoding = null) {
    this.type = type;
    this.format = format;
    this.language = language;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/edition";
  }
  toQuery() {
    const query = {};
    if (this.type) {
      query.type = this.type;
    }
    if (this.format) {
      query.format = this.format;
    }
    if (this.language) {
      query.language = this.language;
    }
    return query;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionTypeRequest.ts
var EditionTypeRequest = class {
  constructor(type, acceptEncoding = null) {
    this.type = type;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/edition/type/${this.type}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/EditionTypesRequest.ts
var EditionTypesRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/edition/type";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SectionOptions.ts
var SectionOptions = class {
  constructor(params = {}) {
    this.offset = params.offset ?? null;
    this.limit = params.limit ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }
  toQuery() {
    const query = {};
    if (this.offset !== null && this.offset !== void 0) {
      query.offset = this.offset;
    }
    if (this.limit !== null && this.limit !== void 0) {
      query.limit = this.limit;
    }
    return query;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/HizbQuarterByEditionRequest.ts
var HizbQuarterByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/hizbQuarter/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/HizbQuarterRequest.ts
var HizbQuarterRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/hizbQuarter/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/JuzByEditionRequest.ts
var JuzByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/juz/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/JuzRequest.ts
var JuzRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/juz/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/ManzilByEditionRequest.ts
var ManzilByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/manzil/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/ManzilRequest.ts
var ManzilRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/manzil/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/MetaRequest.ts
var MetaRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/meta";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/PageByEditionRequest.ts
var PageByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/page/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/PageRequest.ts
var PageRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/page/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/QuranByEditionRequest.ts
var QuranByEditionRequest = class {
  constructor(edition, acceptEncoding = null) {
    this.edition = edition;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/quran/${this.edition}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/QuranRequest.ts
var QuranRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/quran";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/RandomAyahByEditionRequest.ts
var RandomAyahByEditionRequest = class {
  constructor(edition, acceptEncoding = null) {
    this.edition = edition;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/ayah/random/${this.edition}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/RandomAyahByEditionsRequest.ts
var RandomAyahByEditionsRequest = class {
  constructor(editions, acceptEncoding = null) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }
    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/ayah/random/editions/${this.editions.join(",")}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/RandomAyahRequest.ts
var RandomAyahRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/ayah/random";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/RukuByEditionRequest.ts
var RukuByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/ruku/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/RukuRequest.ts
var RukuRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/ruku/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/SajdaByEditionRequest.ts
var SajdaByEditionRequest = class {
  constructor(edition, acceptEncoding = null) {
    this.edition = edition;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/sajda/${this.edition}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SajdaRequest.ts
var SajdaRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/sajda";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SearchRequest.ts
var SearchRequest = class {
  constructor(query, acceptEncoding = null) {
    this.query = query;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/search/${this.query}/all`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SearchSurahLanguageRequest.ts
var SearchSurahLanguageRequest = class {
  constructor(query, surahNumber, language, acceptEncoding = null) {
    this.query = query;
    this.surahNumber = surahNumber;
    this.language = language;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/search/${this.query}/${this.surahNumber}/${this.language}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SearchSurahRequest.ts
var SearchSurahRequest = class {
  constructor(query, surahNumber, acceptEncoding = null) {
    this.query = query;
    this.surahNumber = surahNumber;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/search/${this.query}/${this.surahNumber}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SurahByEditionRequest.ts
var SurahByEditionRequest = class {
  constructor(number, edition, options = new SectionOptions()) {
    this.number = number;
    this.edition = edition;
    this.options = options;
  }
  path() {
    return `/surah/${this.number}/${this.edition}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/SurahByEditionsRequest.ts
var SurahByEditionsRequest = class {
  constructor(number, editions, options = new SectionOptions()) {
    this.number = number;
    this.editions = Array.isArray(editions) ? editions : [editions];
    this.options = options;
  }
  path() {
    return `/surah/${this.number}/editions/${this.editions.join(",")}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/requests/SurahListRequest.ts
var SurahListRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/surah";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/alquran/requests/SurahRequest.ts
var SurahRequest = class {
  constructor(number, options = new SectionOptions()) {
    this.number = number;
    this.options = options;
  }
  path() {
    return `/surah/${this.number}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/alquran/alquran-client.ts
var _AlQuranClient = class _AlQuranClient {
  constructor(http) {
    this.http = http;
    /** In-process cache of the `/meta` payload — it never changes. */
    this.metaCache = null;
  }
  /** Construct a client with sane defaults. Synchronous — no I/O. */
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _AlQuranClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _AlQuranClient(http);
  }
  /**
   * Async equivalent of {@link AlQuranClient.create}. Today this is just
   * `Promise.resolve(create(opts))`; the async signature reserves the
   * slot for future capability-probe work (e.g. preloading `/meta`) so
   * callers in async scope don't have to mix sync + async factories.
   */
  static async createAsync(options = {}) {
    return _AlQuranClient.create(options);
  }
  ayahByNumber(numberOrRequest, acceptEncoding = null) {
    const request = numberOrRequest instanceof AyahByNumberRequest ? numberOrRequest : new AyahByNumberRequest(numberOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  ayahByNumberEdition(numberOrRequest, edition, acceptEncoding = null) {
    const request = numberOrRequest instanceof AyahByNumberEditionRequest ? numberOrRequest : new AyahByNumberEditionRequest(numberOrRequest, edition, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  ayahByNumberEditions(numberOrRequest, editions, acceptEncoding = null) {
    const request = numberOrRequest instanceof AyahByNumberEditionsRequest ? numberOrRequest : new AyahByNumberEditionsRequest(numberOrRequest, editions, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  randomAyah(arg = null) {
    const request = arg instanceof RandomAyahRequest ? arg : new RandomAyahRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  randomAyahByEdition(editionOrRequest, acceptEncoding = null) {
    const request = editionOrRequest instanceof RandomAyahByEditionRequest ? editionOrRequest : new RandomAyahByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  randomAyahByEditions(editionsOrRequest, acceptEncoding = null) {
    const request = editionsOrRequest instanceof RandomAyahByEditionsRequest ? editionsOrRequest : new RandomAyahByEditionsRequest(editionsOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  surah(numberOrRequest, options) {
    const request = numberOrRequest instanceof SurahRequest ? numberOrRequest : new SurahRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  surahByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof SurahByEditionRequest ? numberOrRequest : new SurahByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  surahByEditions(numberOrRequest, editions, options) {
    const request = numberOrRequest instanceof SurahByEditionsRequest ? numberOrRequest : new SurahByEditionsRequest(numberOrRequest, editions, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  surahList(arg = null) {
    const request = arg instanceof SurahListRequest ? arg : new SurahListRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  /**
   * List all 114 sūrahs enriched with `firstPage` and
   * `firstAyahGlobalNumber` from the `/meta` endpoint — pairs `/surah`
   * with `/meta` in one helper so the consumer can render a fihrist
   * with page numbers without a second roundtrip. `/meta` is memoised
   * on the client instance.
   */
  async surahListWithMeta() {
    const [list, meta] = await Promise.all([
      this.surahList(),
      this.cachedMeta()
    ]);
    const surahRefs = meta.data.surahs.references;
    const enriched = list.data.map((s) => {
      const ref = surahRefs.find((r) => r.number === s.number);
      return {
        ...s,
        firstPage: pageForSurah(s.number, meta),
        firstAyahGlobalNumber: globalAyahForSurahStart(s.number, meta),
        // Backfill richer fields from meta if the bare list omitted them.
        englishNameTranslation: s.englishNameTranslation ?? ref?.englishNameTranslation ?? null,
        revelationType: s.revelationType ?? ref?.revelationType ?? null,
        numberOfAyahs: s.numberOfAyahs ?? ref?.numberOfAyahs ?? null
      };
    });
    return { code: list.code, status: list.status, data: enriched };
  }
  juz(numberOrRequest, options) {
    const request = numberOrRequest instanceof JuzRequest ? numberOrRequest : new JuzRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  juzByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof JuzByEditionRequest ? numberOrRequest : new JuzByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hizbQuarter(numberOrRequest, options) {
    const request = numberOrRequest instanceof HizbQuarterRequest ? numberOrRequest : new HizbQuarterRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  hizbQuarterByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof HizbQuarterByEditionRequest ? numberOrRequest : new HizbQuarterByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  manzil(numberOrRequest, options) {
    const request = numberOrRequest instanceof ManzilRequest ? numberOrRequest : new ManzilRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  manzilByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof ManzilByEditionRequest ? numberOrRequest : new ManzilByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  page(numberOrRequest, options) {
    const request = numberOrRequest instanceof PageRequest ? numberOrRequest : new PageRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  pageByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof PageByEditionRequest ? numberOrRequest : new PageByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  ruku(numberOrRequest, options) {
    const request = numberOrRequest instanceof RukuRequest ? numberOrRequest : new RukuRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  rukuByEdition(numberOrRequest, edition, options) {
    const request = numberOrRequest instanceof RukuByEditionRequest ? numberOrRequest : new RukuByEditionRequest(numberOrRequest, edition, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
  meta(arg = null) {
    const request = arg instanceof MetaRequest ? arg : new MetaRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  /** Fetch + memoise `/meta` on this client instance. */
  async cachedMeta() {
    if (this.metaCache) return this.metaCache;
    const m = await this.meta();
    this.metaCache = m;
    return m;
  }
  quran(arg = null) {
    const request = arg instanceof QuranRequest ? arg : new QuranRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  quranByEdition(editionOrRequest, acceptEncoding = null) {
    const request = editionOrRequest instanceof QuranByEditionRequest ? editionOrRequest : new QuranByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  sajda(arg = null) {
    const request = arg instanceof SajdaRequest ? arg : new SajdaRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  sajdaByEdition(editionOrRequest, acceptEncoding = null) {
    const request = editionOrRequest instanceof SajdaByEditionRequest ? editionOrRequest : new SajdaByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  search(queryOrRequest, acceptEncoding = null) {
    const request = queryOrRequest instanceof SearchRequest ? queryOrRequest : new SearchRequest(queryOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  searchBySurah(queryOrRequest, surahNumber, acceptEncoding = null) {
    const request = queryOrRequest instanceof SearchSurahRequest ? queryOrRequest : new SearchSurahRequest(queryOrRequest, surahNumber, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  searchBySurahLanguage(queryOrRequest, surahNumber, language, acceptEncoding = null) {
    const request = queryOrRequest instanceof SearchSurahLanguageRequest ? queryOrRequest : new SearchSurahLanguageRequest(queryOrRequest, surahNumber, language, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  /**
   * Search and enrich each result with the Arabic counterpart (from
   * `quran-uthmani`) and pre-computed character-offset highlights of
   * the query inside the match text.
   *
   * @param query   Search term.
   * @param options Tunables — see {@link SearchOptions}. The Arabic
   *                fetch is capped at the first 50 matches by default
   *                to bound API quota usage; set
   *                `arabicFetchLimit` to override.
   */
  async searchEnriched(query, options = {}) {
    const base = await this.search(query);
    return this.enrichSearchResponse(base, query, options);
  }
  async searchBySurahEnriched(query, surahNumber, options = {}) {
    const base = await this.searchBySurah(query, surahNumber);
    return this.enrichSearchResponse(base, query, options);
  }
  async searchBySurahLanguageEnriched(query, surahNumber, language, options = {}) {
    const base = await this.searchBySurahLanguage(query, surahNumber, language);
    return this.enrichSearchResponse(base, query, options);
  }
  async enrichSearchResponse(base, query, options) {
    const {
      includeArabic = true,
      computeHighlights = true,
      arabicFetchLimit = 50
    } = options;
    const matches = base.data.matches;
    const enrichedMatches = matches.map((m) => ({
      ...m,
      highlights: computeHighlights ? highlightRanges(m.text, query) : []
    }));
    if (includeArabic && matches.length > 0) {
      const slice = enrichedMatches.slice(0, arabicFetchLimit);
      const arabicFetches = slice.map(async (m) => {
        try {
          const res = await this.ayahByNumberEdition(m.number, "quran-uthmani");
          m.arabic = res.data.text;
        } catch {
        }
      });
      await Promise.all(arabicFetches);
    }
    const data = {
      count: base.data.count,
      matches: enrichedMatches
    };
    return { code: base.code, status: base.status, data };
  }
  editions(request) {
    const req = request ?? new EditionListRequest();
    return this.http.getJson(req.path(), req.toQuery(), req.toHeaders());
  }
  editionTypes(arg = null) {
    const request = arg instanceof EditionTypesRequest ? arg : new EditionTypesRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  editionsByType(typeOrRequest, acceptEncoding = null) {
    const request = typeOrRequest instanceof EditionTypeRequest ? typeOrRequest : new EditionTypeRequest(typeOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  editionFormats(arg = null) {
    const request = arg instanceof EditionFormatsRequest ? arg : new EditionFormatsRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  editionsByFormat(formatOrRequest, acceptEncoding = null) {
    const request = formatOrRequest instanceof EditionFormatRequest ? formatOrRequest : new EditionFormatRequest(formatOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  editionLanguages(arg = null) {
    const request = arg instanceof EditionLanguagesRequest ? arg : new EditionLanguagesRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
  editionsByLanguage(languageOrRequest, acceptEncoding = null) {
    const request = languageOrRequest instanceof EditionLanguageRequest ? languageOrRequest : new EditionLanguageRequest(languageOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
};
_AlQuranClient.DEFAULT_BASE_URL = "https://api.alquran.cloud/v1";
var AlQuranClient = _AlQuranClient;
function pageForSurah(surahNumber, meta) {
  const pageRefs = meta.data.pages.references;
  for (let i = 0; i < pageRefs.length; i++) {
    const ref = pageRefs[i];
    if (ref && ref.surah === surahNumber && ref.ayah === 1) return i + 1;
  }
  let candidate = 1;
  for (let i = 0; i < pageRefs.length; i++) {
    const ref = pageRefs[i];
    if (!ref) continue;
    if (ref.surah <= surahNumber) candidate = i + 1;
    else break;
  }
  return candidate;
}
function globalAyahForSurahStart(surahNumber, meta) {
  let n = 1;
  for (const ref of meta.data.surahs.references) {
    if (ref.number === surahNumber) return n;
    n += ref.numberOfAyahs;
  }
  return n;
}
function highlightRanges(text, query) {
  if (!query) return [];
  const ranges = [];
  const haystack = text.toLowerCase();
  const needle = query.toLowerCase();
  let from = 0;
  while (from <= haystack.length - needle.length) {
    const idx = haystack.indexOf(needle, from);
    if (idx === -1) break;
    ranges.push([idx, idx + needle.length]);
    from = idx + needle.length;
  }
  return ranges;
}

// src/boycott-israeli/boycott-israeli-client.ts
var _BoycottIsraeliClient = class _BoycottIsraeliClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _BoycottIsraeliClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _BoycottIsraeliClient(http);
  }
  /** Async factory mirroring {@link BoycottIsraeliClient.create}. */
  static async createAsync(options = {}) {
    return _BoycottIsraeliClient.create(options);
  }
  categories(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  categoryCompanies(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  companies(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  company(request) {
    return this.http.getJson(request.path());
  }
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_BoycottIsraeliClient.DEFAULT_BASE_URL = "https://api.boycottisraeli.biz/v1";
var BoycottIsraeliClient = _BoycottIsraeliClient;

// src/events/events-client.ts
var _EventsClient = class _EventsClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _EventsClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _EventsClient(http);
  }
  /** Async factory mirroring {@link EventsClient.create}. */
  static async createAsync(options = {}) {
    return _EventsClient.create(options);
  }
  /** `GET /events` — all events (summaries), calendar order, paginated. */
  events(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /events/{slug}` — the full event. */
  event(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
  calendarToday(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /calendar/{month}` — events observed in a Hijri month. */
  calendarMonth(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /calendar/{month}/{day}` — events observed on a Hijri day. */
  calendarDay(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /people` — people referenced by events, with shared slugs. */
  people(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /people/{slug}/events` — events involving a person. */
  personEvents(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /search?q=` — diacritic-folded search across titles, descriptions and sources. */
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_EventsClient.DEFAULT_BASE_URL = "https://events.api.islamic.network/v1";
var EventsClient = _EventsClient;

// src/one/one-client.ts
var _OneClient = class _OneClient {
  constructor(http, token) {
    this.http = http;
    this.token = token;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _OneClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _OneClient(http, options.token);
  }
  /** Async factory mirroring {@link OneClient.create}. */
  static async createAsync(options = {}) {
    return _OneClient.create(options);
  }
  /** `GET /{app}/saves[?type=]` — your saves for the app, newest first. */
  async saves(request) {
    return this.http.requestJson("GET", request.path(), request.toQuery(), await this.bearer());
  }
  /**
   * `PUT /{app}/saves/{type}/{ref}` — idempotent upsert. The envelope's
   * `code` is 201 when the save was created, 200 when its payload was
   * replaced (`createdAt` preserved).
   */
  async save(request) {
    return this.http.requestJson("PUT", request.path(), {}, await this.bearer(), request.body());
  }
  /** `DELETE /{app}/saves/{type}/{ref}` — idempotent; 200 either way. */
  async unsave(request) {
    return this.http.requestJson("DELETE", request.path(), {}, await this.bearer());
  }
  /**
   * `POST /{app}/saves/merge` — the sign-in sync: send your locally-held
   * saves (max 200, validated all-or-nothing); the server keeps what it
   * already holds (server wins) and creates the rest. Replace your local
   * store with the returned authoritative list.
   */
  async merge(request) {
    return this.http.requestJson("POST", request.path(), {}, await this.bearer(), request.body());
  }
  async bearer() {
    if (!this.token) {
      throw new Error(
        "OneClient requires a token \u2014 pass `token` (an access token or a provider) to create()."
      );
    }
    const value = typeof this.token === "function" ? await this.token() : this.token;
    return { Authorization: `Bearer ${value}` };
  }
};
_OneClient.DEFAULT_BASE_URL = "https://one.api.islamic.network/v1";
var OneClient = _OneClient;

// src/people/people-client.ts
var _PeopleClient = class _PeopleClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _PeopleClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _PeopleClient(http);
  }
  /** Async factory mirroring {@link PeopleClient.create}. */
  static async createAsync(options = {}) {
    return _PeopleClient.create(options);
  }
  /** `GET /people` — the canonical registry (summaries), slug order; filter with `?kind=`. */
  people(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /people/{slug}` — the full person: biography plus aggregated events and quotes. */
  person(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /people/{slug}/events` — the person's full event list. */
  personEvents(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /people/{slug}/quotes` — the person's full quote list. */
  personQuotes(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /assets/{id}` — the person's imagery as binary image data. */
  asset(request) {
    return this.http.getBinary(request.path());
  }
  /** `GET /search?q=` — diacritic-folded search across names, honorifics and biographies. */
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_PeopleClient.DEFAULT_BASE_URL = "https://people.api.islamic.network/v1";
var PeopleClient = _PeopleClient;

// src/pray/pray-client.ts
var _PrayClient = class _PrayClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _PrayClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _PrayClient(http);
  }
  /** Async factory mirroring {@link PrayClient.create}. */
  static async createAsync(options = {}) {
    return _PrayClient.create(options);
  }
  /** `GET /months` — all 12 Hijri months. */
  months(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /calendar/today` — Gregorian → Hijri resolver; accepts `?date=DD-MM-YYYY`. */
  calendarToday(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /calendar/{month}` — month detail with its day records and prayers. */
  calendarMonth(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /calendar/{month}/{day}` — the full day record. */
  calendarDay(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /days` — all day records (summaries) in calendar order. */
  days(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /observances` — days fixed by a weekday rule (the first Friday of Rajab), in calendar order. */
  observances(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /observances/{slug}` — the full observance, its recitations expanded. */
  observance(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /salaats` — prayer summaries. */
  salaats(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /salaats/{slug}` — the full prayer record. */
  salaat(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /salawaats` — ṣalawāt summaries. */
  salawaats(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /salawaats/{slug}` — the full ṣalawāt record. */
  salawaat(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /adhkaars` — dhikr summaries. */
  adhkaars(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /adhkaars/{slug}` — the full dhikr record. */
  adhkaar(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /duas` — duʿā summaries. */
  duas(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /duas/{slug}` — the full duʿā record. */
  dua(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /search?q=` — diacritic-folded search across names, formulas, translations and prose. */
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_PrayClient.DEFAULT_BASE_URL = "https://pray.api.islamic.network/v1";
var PrayClient = _PrayClient;

// src/quotes/quotes-client.ts
var _QuotesClient = class _QuotesClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _QuotesClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _QuotesClient(http);
  }
  /** Async factory mirroring {@link QuotesClient.create}. */
  static async createAsync(options = {}) {
    return _QuotesClient.create(options);
  }
  /** `GET /quotes` — paginated list, full entries; filters via {@link QuotesRequest}. */
  quotes(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /quotes/{id}` — a single quote by its public numeric id. */
  quote(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /quotes/random` — one random quote; accepts the same filters as the list. */
  random(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /people/{slug}/quotes` — a person's quotes. */
  personQuotes(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /search?q=` — diacritic-folded search across original text, translations, source and tags. */
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_QuotesClient.DEFAULT_BASE_URL = "https://quotes.api.islamic.network/v1";
var QuotesClient = _QuotesClient;

// src/sermons/sermons-client.ts
var _SermonsClient = class _SermonsClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _SermonsClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _SermonsClient(http);
  }
  /** Async factory mirroring {@link SermonsClient.create}. */
  static async createAsync(options = {}) {
    return _SermonsClient.create(options);
  }
  sources(request) {
    return this.http.getJson(request.path());
  }
  languages(request) {
    return this.http.getJson(request.path());
  }
  yearSermons(request) {
    return this.http.getJson(request.path());
  }
  monthSermons(request) {
    return this.http.getJson(request.path());
  }
};
_SermonsClient.DEFAULT_BASE_URL = "https://sermons.islamic.network/api";
var SermonsClient = _SermonsClient;

// src/stories/stories-client.ts
var _StoriesClient = class _StoriesClient {
  constructor(http) {
    this.http = http;
  }
  static create(options = {}) {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? _StoriesClient.DEFAULT_BASE_URL,
      ...options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {},
      ...options.defaultQuery ? { defaultQuery: options.defaultQuery } : {},
      ...options.timeoutMs !== void 0 ? { timeoutMs: options.timeoutMs } : {},
      ...options.userAgent ? { userAgent: options.userAgent } : {},
      ...options.fetch ? { fetch: options.fetch } : {}
    });
    return new _StoriesClient(http);
  }
  /** Async factory mirroring {@link StoriesClient.create}. */
  static async createAsync(options = {}) {
    return _StoriesClient.create(options);
  }
  /** `GET /stories` — paginated summaries (no body), newest first; filter with `?tag=` / `?person=`. */
  stories(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /stories/{slug}` — the full story with body. */
  story(request) {
    return this.http.getJson(request.path());
  }
  /** `GET /tags` — the topic tags used by stories, with counts. */
  tags(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
  /** `GET /assets/{id}` — the story artwork as binary image data. */
  asset(request) {
    return this.http.getBinary(request.path());
  }
  /** `GET /search?q=` — diacritic-folded search across titles, descriptions, bodies, sources and tags. */
  search(request) {
    return this.http.getJson(request.path(), request.toQuery());
  }
};
_StoriesClient.DEFAULT_BASE_URL = "https://stories.api.islamic.network/v1";
var StoriesClient = _StoriesClient;

// src/aladhan/enums.ts
var enums_exports = {};
__export(enums_exports, {
  CalendarMethod: () => CalendarMethod,
  ContentEncoding: () => ContentEncoding,
  GeocodingProvider: () => GeocodingProvider,
  LatitudeAdjustmentMethod: () => LatitudeAdjustmentMethod,
  PrayerCalculationMethod: () => PrayerCalculationMethod,
  PrayerMidnightMode: () => PrayerMidnightMode,
  PrayerSchool: () => PrayerSchool,
  PrayerShafaq: () => PrayerShafaq
});
var PrayerCalculationMethod = /* @__PURE__ */ ((PrayerCalculationMethod2) => {
  PrayerCalculationMethod2[PrayerCalculationMethod2["JAFARI"] = 0] = "JAFARI";
  PrayerCalculationMethod2[PrayerCalculationMethod2["KARACHI"] = 1] = "KARACHI";
  PrayerCalculationMethod2[PrayerCalculationMethod2["ISNA"] = 2] = "ISNA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["MWL"] = 3] = "MWL";
  PrayerCalculationMethod2[PrayerCalculationMethod2["UMM_AL_QURA"] = 4] = "UMM_AL_QURA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["EGYPT"] = 5] = "EGYPT";
  PrayerCalculationMethod2[PrayerCalculationMethod2["METHOD_6"] = 6] = "METHOD_6";
  PrayerCalculationMethod2[PrayerCalculationMethod2["TEHRAN"] = 7] = "TEHRAN";
  PrayerCalculationMethod2[PrayerCalculationMethod2["GULF"] = 8] = "GULF";
  PrayerCalculationMethod2[PrayerCalculationMethod2["KUWAIT"] = 9] = "KUWAIT";
  PrayerCalculationMethod2[PrayerCalculationMethod2["QATAR"] = 10] = "QATAR";
  PrayerCalculationMethod2[PrayerCalculationMethod2["SINGAPORE"] = 11] = "SINGAPORE";
  PrayerCalculationMethod2[PrayerCalculationMethod2["FRANCE"] = 12] = "FRANCE";
  PrayerCalculationMethod2[PrayerCalculationMethod2["DIYANET"] = 13] = "DIYANET";
  PrayerCalculationMethod2[PrayerCalculationMethod2["RUSSIA"] = 14] = "RUSSIA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["MOONSIGHTING"] = 15] = "MOONSIGHTING";
  PrayerCalculationMethod2[PrayerCalculationMethod2["DUBAI"] = 16] = "DUBAI";
  PrayerCalculationMethod2[PrayerCalculationMethod2["MALAYSIA"] = 17] = "MALAYSIA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["TUNISIA"] = 18] = "TUNISIA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["ALGERIA"] = 19] = "ALGERIA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["INDONESIA"] = 20] = "INDONESIA";
  PrayerCalculationMethod2[PrayerCalculationMethod2["MOROCCO"] = 21] = "MOROCCO";
  PrayerCalculationMethod2[PrayerCalculationMethod2["LISBON"] = 22] = "LISBON";
  PrayerCalculationMethod2[PrayerCalculationMethod2["JORDAN"] = 23] = "JORDAN";
  PrayerCalculationMethod2[PrayerCalculationMethod2["CUSTOM"] = 99] = "CUSTOM";
  return PrayerCalculationMethod2;
})(PrayerCalculationMethod || {});
var PrayerShafaq = /* @__PURE__ */ ((PrayerShafaq2) => {
  PrayerShafaq2["GENERAL"] = "general";
  PrayerShafaq2["AHMER"] = "ahmer";
  PrayerShafaq2["ABYAD"] = "abyad";
  return PrayerShafaq2;
})(PrayerShafaq || {});
var PrayerSchool = /* @__PURE__ */ ((PrayerSchool2) => {
  PrayerSchool2[PrayerSchool2["SHAFI"] = 0] = "SHAFI";
  PrayerSchool2[PrayerSchool2["HANAFI"] = 1] = "HANAFI";
  return PrayerSchool2;
})(PrayerSchool || {});
var PrayerMidnightMode = /* @__PURE__ */ ((PrayerMidnightMode2) => {
  PrayerMidnightMode2[PrayerMidnightMode2["STANDARD"] = 0] = "STANDARD";
  PrayerMidnightMode2[PrayerMidnightMode2["JAFARI"] = 1] = "JAFARI";
  return PrayerMidnightMode2;
})(PrayerMidnightMode || {});
var LatitudeAdjustmentMethod = /* @__PURE__ */ ((LatitudeAdjustmentMethod2) => {
  LatitudeAdjustmentMethod2[LatitudeAdjustmentMethod2["MIDDLE_OF_THE_NIGHT"] = 1] = "MIDDLE_OF_THE_NIGHT";
  LatitudeAdjustmentMethod2[LatitudeAdjustmentMethod2["ONE_SEVENTH"] = 2] = "ONE_SEVENTH";
  LatitudeAdjustmentMethod2[LatitudeAdjustmentMethod2["ANGLE_BASED"] = 3] = "ANGLE_BASED";
  return LatitudeAdjustmentMethod2;
})(LatitudeAdjustmentMethod || {});
var CalendarMethod = /* @__PURE__ */ ((CalendarMethod2) => {
  CalendarMethod2["HJCOSA"] = "HJCoSA";
  CalendarMethod2["UAQ"] = "UAQ";
  CalendarMethod2["DIYANET"] = "DIYANET";
  CalendarMethod2["MATHEMATICAL"] = "MATHEMATICAL";
  return CalendarMethod2;
})(CalendarMethod || {});
var ContentEncoding = /* @__PURE__ */ ((ContentEncoding3) => {
  ContentEncoding3["GZIP"] = "gzip";
  ContentEncoding3["ZSTD"] = "zstd";
  return ContentEncoding3;
})(ContentEncoding || {});
var GeocodingProvider = /* @__PURE__ */ ((GeocodingProvider2) => {
  GeocodingProvider2["HERE"] = "here";
  GeocodingProvider2["GOOGLE"] = "google";
  return GeocodingProvider2;
})(GeocodingProvider || {});

// src/aladhan/requests/index.ts
var requests_exports2 = {};
__export(requests_exports2, {
  AsmaAlHusnaAllRequest: () => AsmaAlHusnaAllRequest,
  AsmaAlHusnaByNumberRequest: () => AsmaAlHusnaByNumberRequest,
  CalendarByAddressDateRangeRequest: () => CalendarByAddressDateRangeRequest,
  CalendarByCityDateRangeRequest: () => CalendarByCityDateRangeRequest,
  CalendarByCoordinatesDateRangeRequest: () => CalendarByCoordinatesDateRangeRequest,
  CalendarOptions: () => CalendarOptions,
  DailyPrayerTimesByAddressRequest: () => DailyPrayerTimesByAddressRequest,
  DailyPrayerTimesByCityRequest: () => DailyPrayerTimesByCityRequest,
  DailyPrayerTimesByCoordinatesRequest: () => DailyPrayerTimesByCoordinatesRequest,
  GToHCalendarRequest: () => GToHCalendarRequest,
  GToHRequest: () => GToHRequest,
  GregorianCalendarByAddressMonthRequest: () => GregorianCalendarByAddressMonthRequest,
  GregorianCalendarByAddressYearRequest: () => GregorianCalendarByAddressYearRequest,
  GregorianCalendarByCityMonthRequest: () => GregorianCalendarByCityMonthRequest,
  GregorianCalendarByCityYearRequest: () => GregorianCalendarByCityYearRequest,
  GregorianCalendarByCoordinatesMonthRequest: () => GregorianCalendarByCoordinatesMonthRequest,
  GregorianCalendarByCoordinatesYearRequest: () => GregorianCalendarByCoordinatesYearRequest,
  HToGCalendarRequest: () => HToGCalendarRequest,
  HToGRequest: () => HToGRequest,
  HijriCalendarByAddressMonthRequest: () => HijriCalendarByAddressMonthRequest,
  HijriCalendarByAddressYearRequest: () => HijriCalendarByAddressYearRequest,
  HijriCalendarByCityMonthRequest: () => HijriCalendarByCityMonthRequest,
  HijriCalendarByCityYearRequest: () => HijriCalendarByCityYearRequest,
  HijriCalendarByCoordinatesMonthRequest: () => HijriCalendarByCoordinatesMonthRequest,
  HijriCalendarByCoordinatesYearRequest: () => HijriCalendarByCoordinatesYearRequest,
  HijriHolidaysRequest: () => HijriHolidaysRequest,
  IslamicHolidaysByHijriYearRequest: () => IslamicHolidaysByHijriYearRequest,
  IslamicYearFromGregorianForRamadanRequest: () => IslamicYearFromGregorianForRamadanRequest,
  NextHijriHolidayRequest: () => NextHijriHolidayRequest,
  NextPrayerByAddressRequest: () => NextPrayerByAddressRequest,
  NextPrayerByCoordinatesRequest: () => NextPrayerByCoordinatesRequest,
  PrayerTimesOptions: () => PrayerTimesOptions,
  PrayerTimesTune: () => PrayerTimesTune,
  QiblaCompassRequest: () => QiblaCompassRequest,
  QiblaDirectionRequest: () => QiblaDirectionRequest
});

// src/aladhan/requests/AsmaAlHusnaAllRequest.ts
var AsmaAlHusnaAllRequest = class {
  constructor(acceptEncoding = null) {
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return "/asmaAlHusna";
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/AsmaAlHusnaByNumberRequest.ts
var AsmaAlHusnaByNumberRequest = class {
  constructor(numbers, acceptEncoding = null) {
    if (numbers.length === 0) {
      throw new Error("At least one number is required.");
    }
    for (const value of numbers) {
      if (!Number.isInteger(value) || value < 1 || value > 99) {
        throw new Error("Numbers must be integers between 1 and 99.");
      }
    }
    this.numbers = [...numbers];
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/asmaAlHusna/${this.numbers.join(",")}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/PrayerTimesOptions.ts
var PrayerTimesOptions = class {
  constructor(params = {}) {
    this.method = params.method ?? null;
    this.shafaq = params.shafaq ?? null;
    this.tune = params.tune ?? null;
    this.school = params.school ?? null;
    this.midnightMode = params.midnightMode ?? null;
    this.timeZone = params.timeZone ?? null;
    this.latitudeAdjustmentMethod = params.latitudeAdjustmentMethod ?? null;
    this.calendarMethod = params.calendarMethod ?? null;
    this.adjustment = params.adjustment ?? null;
    this.iso8601 = params.iso8601 ?? null;
    this.annual = params.annual ?? null;
    this.geocodingProvider = params.geocodingProvider ?? null;
    this.geocodingKey = params.geocodingKey ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }
  toQuery() {
    const query = {};
    if (this.method !== null && this.method !== void 0) {
      query.method = this.method;
    }
    if (this.shafaq !== null && this.shafaq !== void 0) {
      query.shafaq = this.shafaq;
    }
    if (this.tune) {
      query.tune = this.tune.toString();
    }
    if (this.school !== null && this.school !== void 0) {
      query.school = this.school;
    }
    if (this.midnightMode !== null && this.midnightMode !== void 0) {
      query.midnightMode = this.midnightMode;
    }
    if (this.timeZone) {
      query.timezonestring = this.timeZone;
    }
    if (this.latitudeAdjustmentMethod !== null && this.latitudeAdjustmentMethod !== void 0) {
      query.latitudeAdjustmentMethod = this.latitudeAdjustmentMethod;
    }
    if (this.calendarMethod !== null && this.calendarMethod !== void 0) {
      query.calendarMethod = this.calendarMethod;
    }
    if (this.adjustment !== null && this.adjustment !== void 0) {
      query.adjustment = this.adjustment;
    }
    if (this.iso8601 !== null && this.iso8601 !== void 0) {
      query.iso8601 = this.iso8601;
    }
    if (this.annual !== null && this.annual !== void 0) {
      query.annual = this.annual;
    }
    if (this.geocodingProvider && this.geocodingKey) {
      query.geocodingProvider = this.geocodingProvider;
      query.geocodingKey = this.geocodingKey;
    }
    return query;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/CalendarByAddressDateRangeRequest.ts
var CalendarByAddressDateRangeRequest = class {
  constructor(start, end, address, options = new PrayerTimesOptions()) {
    this.start = start;
    this.end = end;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/calendarByAddress/from/${this.start}/to/${this.end}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/CalendarByCityDateRangeRequest.ts
var CalendarByCityDateRangeRequest = class {
  constructor(start, end, city, country, state = null, options = new PrayerTimesOptions()) {
    this.start = start;
    this.end = end;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/calendarByCity/from/${this.start}/to/${this.end}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/CalendarByCoordinatesDateRangeRequest.ts
var CalendarByCoordinatesDateRangeRequest = class {
  constructor(start, end, latitude, longitude, options = new PrayerTimesOptions()) {
    this.start = start;
    this.end = end;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/calendar/from/${this.start}/to/${this.end}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/CalendarOptions.ts
var CalendarOptions = class {
  constructor(params = {}) {
    this.calendarMethod = params.calendarMethod ?? null;
    this.adjustment = params.adjustment ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }
  toQuery() {
    const query = {};
    if (this.calendarMethod !== null && this.calendarMethod !== void 0) {
      query.calendarMethod = this.calendarMethod;
    }
    if (this.adjustment !== null && this.adjustment !== void 0) {
      query.adjustment = this.adjustment;
    }
    return query;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/DailyPrayerTimesByAddressRequest.ts
var DailyPrayerTimesByAddressRequest = class {
  constructor(date, address, options = new PrayerTimesOptions()) {
    this.date = date;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/timingsByAddress/${this.date}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/DailyPrayerTimesByCityRequest.ts
var DailyPrayerTimesByCityRequest = class {
  constructor(date, city, country, state = null, options = new PrayerTimesOptions()) {
    this.date = date;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/timingsByCity/${this.date}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/DailyPrayerTimesByCoordinatesRequest.ts
var DailyPrayerTimesByCoordinatesRequest = class {
  constructor(date, latitude, longitude, options = new PrayerTimesOptions()) {
    this.date = date;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/timings/${this.date}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GToHCalendarRequest.ts
var GToHCalendarRequest = class {
  constructor(month, year, options = new CalendarOptions()) {
    this.month = month;
    this.year = year;
    this.options = options;
  }
  path() {
    return `/gToHCalendar/${this.month}/${this.year}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GToHRequest.ts
var GToHRequest = class {
  constructor(date, options = new CalendarOptions()) {
    this.date = date;
    this.options = options;
  }
  path() {
    return `/gToH/${this.date}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByAddressMonthRequest.ts
var GregorianCalendarByAddressMonthRequest = class {
  constructor(year, month, address, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/calendarByAddress/${this.year}/${this.month}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByAddressYearRequest.ts
var GregorianCalendarByAddressYearRequest = class {
  constructor(year, address, options = new PrayerTimesOptions()) {
    this.year = year;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/calendarByAddress/${this.year}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByCityMonthRequest.ts
var GregorianCalendarByCityMonthRequest = class {
  constructor(year, month, city, country, state = null, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/calendarByCity/${this.year}/${this.month}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByCityYearRequest.ts
var GregorianCalendarByCityYearRequest = class {
  constructor(year, city, country, state = null, options = new PrayerTimesOptions()) {
    this.year = year;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/calendarByCity/${this.year}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByCoordinatesMonthRequest.ts
var GregorianCalendarByCoordinatesMonthRequest = class {
  constructor(year, month, latitude, longitude, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/calendar/${this.year}/${this.month}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/GregorianCalendarByCoordinatesYearRequest.ts
var GregorianCalendarByCoordinatesYearRequest = class {
  constructor(year, latitude, longitude, options = new PrayerTimesOptions()) {
    this.year = year;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/calendar/${this.year}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByAddressMonthRequest.ts
var HijriCalendarByAddressMonthRequest = class {
  constructor(year, month, address, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/hijriCalendarByAddress/${this.year}/${this.month}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByAddressYearRequest.ts
var HijriCalendarByAddressYearRequest = class {
  constructor(year, address, options = new PrayerTimesOptions()) {
    this.year = year;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/hijriCalendarByAddress/${this.year}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByCityMonthRequest.ts
var HijriCalendarByCityMonthRequest = class {
  constructor(year, month, city, country, state = null, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/hijriCalendarByCity/${this.year}/${this.month}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByCityYearRequest.ts
var HijriCalendarByCityYearRequest = class {
  constructor(year, city, country, state = null, options = new PrayerTimesOptions()) {
    this.year = year;
    this.city = city;
    this.country = country;
    this.state = state;
    this.options = options;
  }
  path() {
    return `/hijriCalendarByCity/${this.year}`;
  }
  toQuery() {
    const query = {
      city: this.city,
      country: this.country
    };
    if (this.state) {
      query.state = this.state;
    }
    return { ...query, ...this.options.toQuery() };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByCoordinatesMonthRequest.ts
var HijriCalendarByCoordinatesMonthRequest = class {
  constructor(year, month, latitude, longitude, options = new PrayerTimesOptions()) {
    this.year = year;
    this.month = month;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/hijriCalendar/${this.year}/${this.month}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriCalendarByCoordinatesYearRequest.ts
var HijriCalendarByCoordinatesYearRequest = class {
  constructor(year, latitude, longitude, options = new PrayerTimesOptions()) {
    this.year = year;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/hijriCalendar/${this.year}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HijriHolidaysRequest.ts
var HijriHolidaysRequest = class {
  constructor(day, month, acceptEncoding = null) {
    this.day = day;
    this.month = month;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/hijriHolidays/${this.day}/${this.month}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/HToGCalendarRequest.ts
var HToGCalendarRequest = class {
  constructor(month, year, options = new CalendarOptions()) {
    this.month = month;
    this.year = year;
    this.options = options;
  }
  path() {
    return `/hToGCalendar/${this.month}/${this.year}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/HToGRequest.ts
var HToGRequest = class {
  constructor(date, options = new CalendarOptions()) {
    this.date = date;
    this.options = options;
  }
  path() {
    return `/hToG/${this.date}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/IslamicHolidaysByHijriYearRequest.ts
var IslamicHolidaysByHijriYearRequest = class {
  constructor(year, options = new CalendarOptions()) {
    this.year = year;
    this.options = options;
  }
  path() {
    return `/islamicHolidaysByHijriYear/${this.year}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/IslamicYearFromGregorianForRamadanRequest.ts
var IslamicYearFromGregorianForRamadanRequest = class {
  constructor(year, acceptEncoding = null) {
    this.year = year;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/islamicYearFromGregorianForRamadan/${this.year}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/NextHijriHolidayRequest.ts
var NextHijriHolidayRequest = class {
  constructor(options = new CalendarOptions()) {
    this.options = options;
  }
  path() {
    return "/nextHijriHoliday";
  }
  toQuery() {
    return this.options.toQuery();
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/NextPrayerByAddressRequest.ts
var NextPrayerByAddressRequest = class {
  constructor(date, address, options = new PrayerTimesOptions()) {
    this.date = date;
    this.address = address;
    this.options = options;
  }
  path() {
    return `/nextPrayerByAddress/${this.date}`;
  }
  toQuery() {
    return {
      address: this.address,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/NextPrayerByCoordinatesRequest.ts
var NextPrayerByCoordinatesRequest = class {
  constructor(date, latitude, longitude, options = new PrayerTimesOptions()) {
    this.date = date;
    this.latitude = latitude;
    this.longitude = longitude;
    this.options = options;
  }
  path() {
    return `/nextPrayer/${this.date}`;
  }
  toQuery() {
    return {
      latitude: this.latitude,
      longitude: this.longitude,
      ...this.options.toQuery()
    };
  }
  toHeaders() {
    return this.options.toHeaders();
  }
};

// src/aladhan/requests/PrayerTimesTune.ts
var PrayerTimesTune = class {
  constructor(params) {
    this.imsak = params.imsak;
    this.fajr = params.fajr;
    this.sunrise = params.sunrise;
    this.dhuhr = params.dhuhr;
    this.asr = params.asr;
    this.maghrib = params.maghrib;
    this.sunset = params.sunset;
    this.isha = params.isha;
    this.midnight = params.midnight;
  }
  toString() {
    return [
      this.imsak,
      this.fajr,
      this.sunrise,
      this.dhuhr,
      this.asr,
      this.maghrib,
      this.sunset,
      this.isha,
      this.midnight
    ].join(",");
  }
};

// src/aladhan/requests/QiblaCompassRequest.ts
var QiblaCompassRequest = class {
  constructor(latitude, longitude, acceptEncoding = null) {
    this.latitude = latitude;
    this.longitude = longitude;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/qibla/${this.latitude}/${this.longitude}/compass`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/requests/QiblaDirectionRequest.ts
var QiblaDirectionRequest = class {
  constructor(latitude, longitude, acceptEncoding = null) {
    this.latitude = latitude;
    this.longitude = longitude;
    this.acceptEncoding = acceptEncoding;
  }
  path() {
    return `/qibla/${this.latitude}/${this.longitude}`;
  }
  toHeaders() {
    if (!this.acceptEncoding) {
      return {};
    }
    return { "Accept-Encoding": this.acceptEncoding };
  }
};

// src/aladhan/types.ts
var types_exports = {};

// src/alquran/enums.ts
var enums_exports2 = {};
__export(enums_exports2, {
  ContentEncoding: () => ContentEncoding2
});
var ContentEncoding2 = /* @__PURE__ */ ((ContentEncoding3) => {
  ContentEncoding3["GZIP"] = "gzip";
  ContentEncoding3["ZSTD"] = "zstd";
  return ContentEncoding3;
})(ContentEncoding2 || {});

// src/alquran/types.ts
var types_exports2 = {};

// src/boycott-israeli/requests/index.ts
var requests_exports3 = {};
__export(requests_exports3, {
  CategoriesRequest: () => CategoriesRequest,
  CategoryCompaniesRequest: () => CategoryCompaniesRequest,
  CompaniesRequest: () => CompaniesRequest,
  CompanyRequest: () => CompanyRequest,
  PaginationOptions: () => PaginationOptions,
  SearchRequest: () => SearchRequest2
});

// src/boycott-israeli/requests/PaginationOptions.ts
var PaginationOptions = class {
  constructor(params = {}) {
    this.limit = params.limit ?? null;
    this.offset = params.offset ?? null;
  }
  toQuery() {
    const query = {};
    if (this.limit !== null && this.limit !== void 0) {
      query.limit = this.limit;
    }
    if (this.offset !== null && this.offset !== void 0) {
      query.offset = this.offset;
    }
    return query;
  }
};

// src/boycott-israeli/requests/CategoriesRequest.ts
var CategoriesRequest = class {
  constructor(options = new PaginationOptions()) {
    this.options = options;
  }
  path() {
    return "/categories";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/boycott-israeli/requests/CategoryCompaniesRequest.ts
var CategoryCompaniesRequest = class {
  constructor(slug, options = new PaginationOptions()) {
    this.slug = slug;
    this.options = options;
  }
  path() {
    return `/categories/${encodeURIComponent(this.slug)}/companies`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/boycott-israeli/requests/CompaniesRequest.ts
var CompaniesRequest = class {
  constructor(options = new PaginationOptions()) {
    this.options = options;
  }
  path() {
    return "/companies";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/boycott-israeli/requests/CompanyRequest.ts
var CompanyRequest = class {
  constructor(id) {
    this.id = id;
  }
  path() {
    return `/companies/${encodeURIComponent(this.id)}`;
  }
};

// src/boycott-israeli/requests/SearchRequest.ts
var SearchRequest2 = class {
  constructor(query, options = new PaginationOptions()) {
    this.query = query;
    this.options = options;
  }
  path() {
    return `/search/${encodeURIComponent(this.query)}`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/boycott-israeli/types.ts
var types_exports3 = {};

// src/sermons/requests/index.ts
var requests_exports4 = {};
__export(requests_exports4, {
  LanguagesRequest: () => LanguagesRequest,
  MonthSermonsRequest: () => MonthSermonsRequest,
  SermonType: () => SermonType,
  SourcesRequest: () => SourcesRequest,
  YearSermonsRequest: () => YearSermonsRequest
});

// src/sermons/requests/LanguagesRequest.ts
var LanguagesRequest = class {
  path() {
    return "/languages.json";
  }
};

// src/sermons/requests/MonthSermonsRequest.ts
var MonthSermonsRequest = class {
  constructor(source, year, month, type = null) {
    this.source = source;
    this.year = year;
    this.month = month;
    this.type = type;
  }
  path() {
    const month = String(this.month).padStart(2, "0");
    const base = `/${encodeURIComponent(this.source)}/${this.year}/${month}`;
    if (!this.type) {
      return `${base}.json`;
    }
    return `${base}/${this.type}.json`;
  }
};

// src/sermons/requests/SermonType.ts
var SermonType = /* @__PURE__ */ ((SermonType2) => {
  SermonType2["Friday"] = "friday";
  SermonType2["Other"] = "other";
  return SermonType2;
})(SermonType || {});

// src/sermons/requests/SourcesRequest.ts
var SourcesRequest = class {
  path() {
    return "/sources.json";
  }
};

// src/sermons/requests/YearSermonsRequest.ts
var YearSermonsRequest = class {
  constructor(source, year, type = null) {
    this.source = source;
    this.year = year;
    this.type = type;
  }
  path() {
    const base = `/${encodeURIComponent(this.source)}/${this.year}`;
    if (!this.type) {
      return `${base}.json`;
    }
    return `${base}/${this.type}.json`;
  }
};

// src/sermons/types.ts
var types_exports4 = {};

// src/ilm/types.ts
var types_exports5 = {};

// src/events/requests/index.ts
var requests_exports5 = {};
__export(requests_exports5, {
  CalendarDayRequest: () => CalendarDayRequest,
  CalendarMonthRequest: () => CalendarMonthRequest,
  CalendarTodayRequest: () => CalendarTodayRequest,
  EventRequest: () => EventRequest,
  EventsRequest: () => EventsRequest,
  PaginationOptions: () => PaginationOptions2,
  PeopleRequest: () => PeopleRequest,
  PersonEventsRequest: () => PersonEventsRequest,
  SearchRequest: () => SearchRequest3
});

// src/ilm/requests/pagination-options.ts
var PaginationOptions2 = class {
  constructor(params = {}) {
    this.page = params.page ?? null;
    this.limit = params.limit ?? null;
  }
  toQuery() {
    const query = {};
    if (this.page !== null && this.page !== void 0) {
      query.page = this.page;
    }
    if (this.limit !== null && this.limit !== void 0) {
      query.limit = this.limit;
    }
    return query;
  }
};

// src/events/requests/CalendarDayRequest.ts
var CalendarDayRequest = class {
  /**
   * @param month Hijri month number, 1–12.
   * @param day Hijri day of month, 1–30.
   */
  constructor(month, day) {
    this.month = month;
    this.day = day;
  }
  path() {
    return `/calendar/${this.month}/${this.day}`;
  }
};

// src/events/requests/CalendarMonthRequest.ts
var CalendarMonthRequest = class {
  /** @param month Hijri month number, 1–12. */
  constructor(month) {
    this.month = month;
  }
  path() {
    return `/calendar/${this.month}`;
  }
};

// src/events/requests/CalendarTodayRequest.ts
var CalendarTodayRequest = class {
  /** @param date Optional Gregorian date as `DD-MM-YYYY`; defaults to the server's UTC date. */
  constructor(date = null) {
    this.date = date;
  }
  path() {
    return "/calendar/today";
  }
  toQuery() {
    const query = {};
    if (this.date) {
      query.date = this.date;
    }
    return query;
  }
};

// src/events/requests/EventRequest.ts
var EventRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/events/${encodeURIComponent(this.slug)}`;
  }
};

// src/events/requests/EventsRequest.ts
var EventsRequest = class {
  /** @param category Optional `?category=` filter, e.g. `"birth"`. */
  constructor(options = new PaginationOptions2(), category = null) {
    this.category = category;
    this.options = options;
  }
  path() {
    return "/events";
  }
  toQuery() {
    const query = {};
    if (this.category) {
      query.category = this.category;
    }
    return { ...query, ...this.options.toQuery() };
  }
};

// src/events/requests/PeopleRequest.ts
var PeopleRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/people";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/events/requests/PersonEventsRequest.ts
var PersonEventsRequest = class {
  constructor(slug, options = new PaginationOptions2()) {
    this.slug = slug;
    this.options = options;
  }
  path() {
    return `/people/${encodeURIComponent(this.slug)}/events`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/events/requests/SearchRequest.ts
var SearchRequest3 = class {
  /** @param query The search term; matching is diacritic-folded. */
  constructor(query, options = new PaginationOptions2()) {
    this.query = query;
    this.options = options;
  }
  path() {
    return "/search";
  }
  toQuery() {
    return { q: this.query, ...this.options.toQuery() };
  }
};

// src/events/types.ts
var types_exports6 = {};

// src/one/requests/index.ts
var requests_exports6 = {};
__export(requests_exports6, {
  DeleteSaveRequest: () => DeleteSaveRequest,
  ListSavesRequest: () => ListSavesRequest,
  MergeSavesRequest: () => MergeSavesRequest,
  PutSaveRequest: () => PutSaveRequest
});

// src/one/requests/DeleteSaveRequest.ts
var DeleteSaveRequest = class {
  /**
   * @param app  The app the saved item belongs to.
   * @param type The save type within that app.
   * @param ref  The item's reference. Deletion is idempotent.
   */
  constructor(app, type, ref) {
    this.app = app;
    this.type = type;
    this.ref = ref;
  }
  path() {
    return `/${this.app}/saves/${this.type}/${this.ref}`;
  }
};

// src/one/requests/ListSavesRequest.ts
var ListSavesRequest = class {
  /**
   * @param app  The app whose saves to list.
   * @param type Optional filter to a single save type of that app.
   */
  constructor(app, type) {
    this.app = app;
    this.type = type;
  }
  path() {
    return `/${this.app}/saves`;
  }
  toQuery() {
    return this.type ? { type: this.type } : {};
  }
};

// src/one/requests/MergeSavesRequest.ts
var _MergeSavesRequest = class _MergeSavesRequest {
  /**
   * @param app   The app whose saves are being merged.
   * @param items The locally-held saves. Items the server already holds are
   *              untouched (server wins); unknown items are created. Adopt
   *              the response as the authoritative list.
   */
  constructor(app, items) {
    this.app = app;
    this.items = items;
    if (items.length > _MergeSavesRequest.MAX_ITEMS) {
      throw new RangeError(
        `A merge accepts at most ${_MergeSavesRequest.MAX_ITEMS} items; got ${items.length}.`
      );
    }
  }
  path() {
    return `/${this.app}/saves/merge`;
  }
  body() {
    return this.items;
  }
};
/** The API validates merges all-or-nothing and caps them at 200 items. */
_MergeSavesRequest.MAX_ITEMS = 200;
var MergeSavesRequest = _MergeSavesRequest;

// src/one/requests/PutSaveRequest.ts
var PutSaveRequest = class {
  /**
   * @param app     The app the saved item belongs to.
   * @param type    The save type within that app.
   * @param ref     The item's reference, e.g. `2:255` or `salat-al-tasbih`.
   *                Refs are registry-constrained to URL-safe characters and
   *                are sent verbatim.
   * @param payload `{ savedAt, note? }` — replaces any existing payload.
   */
  constructor(app, type, ref, payload) {
    this.app = app;
    this.type = type;
    this.ref = ref;
    this.payload = payload;
  }
  path() {
    return `/${this.app}/saves/${this.type}/${this.ref}`;
  }
  body() {
    return this.payload;
  }
};

// src/one/types.ts
var types_exports7 = {};

// src/people/requests/index.ts
var requests_exports7 = {};
__export(requests_exports7, {
  AssetRequest: () => AssetRequest,
  PaginationOptions: () => PaginationOptions2,
  PeopleRequest: () => PeopleRequest2,
  PersonEventsRequest: () => PersonEventsRequest2,
  PersonQuotesRequest: () => PersonQuotesRequest,
  PersonRequest: () => PersonRequest,
  SearchRequest: () => SearchRequest4
});

// src/people/requests/AssetRequest.ts
var AssetRequest = class {
  /** @param id The immutable Directus asset id (uuid). */
  constructor(id) {
    this.id = id;
  }
  path() {
    return `/assets/${encodeURIComponent(this.id)}`;
  }
};

// src/people/requests/PeopleRequest.ts
var PeopleRequest2 = class {
  /** @param kind Optional `?kind=` filter, e.g. `"companion"`. */
  constructor(kind = null, options = new PaginationOptions2()) {
    this.kind = kind;
    this.options = options;
  }
  path() {
    return "/people";
  }
  toQuery() {
    const query = {};
    if (this.kind) {
      query.kind = this.kind;
    }
    return { ...query, ...this.options.toQuery() };
  }
};

// src/people/requests/PersonEventsRequest.ts
var PersonEventsRequest2 = class {
  constructor(slug, options = new PaginationOptions2()) {
    this.slug = slug;
    this.options = options;
  }
  path() {
    return `/people/${encodeURIComponent(this.slug)}/events`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/people/requests/PersonQuotesRequest.ts
var PersonQuotesRequest = class {
  constructor(slug, options = new PaginationOptions2()) {
    this.slug = slug;
    this.options = options;
  }
  path() {
    return `/people/${encodeURIComponent(this.slug)}/quotes`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/people/requests/PersonRequest.ts
var PersonRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/people/${encodeURIComponent(this.slug)}`;
  }
};

// src/people/requests/SearchRequest.ts
var SearchRequest4 = class {
  /** @param query The search term; matching is diacritic-folded. */
  constructor(query, options = new PaginationOptions2()) {
    this.query = query;
    this.options = options;
  }
  path() {
    return "/search";
  }
  toQuery() {
    return { q: this.query, ...this.options.toQuery() };
  }
};

// src/people/types.ts
var types_exports8 = {};

// src/pray/requests/index.ts
var requests_exports8 = {};
__export(requests_exports8, {
  AdhkaarRequest: () => AdhkaarRequest,
  AdhkaarsRequest: () => AdhkaarsRequest,
  CalendarDayRequest: () => CalendarDayRequest2,
  CalendarMonthRequest: () => CalendarMonthRequest2,
  CalendarTodayRequest: () => CalendarTodayRequest2,
  DaysRequest: () => DaysRequest,
  DuaRequest: () => DuaRequest,
  DuasRequest: () => DuasRequest,
  MonthsRequest: () => MonthsRequest,
  ObservanceRequest: () => ObservanceRequest,
  ObservancesRequest: () => ObservancesRequest,
  PaginationOptions: () => PaginationOptions2,
  SalaatRequest: () => SalaatRequest,
  SalaatsRequest: () => SalaatsRequest,
  SalawaatRequest: () => SalawaatRequest,
  SalawaatsRequest: () => SalawaatsRequest,
  SearchRequest: () => SearchRequest5
});

// src/pray/requests/AdhkaarRequest.ts
var AdhkaarRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/adhkaars/${encodeURIComponent(this.slug)}`;
  }
};

// src/pray/requests/AdhkaarsRequest.ts
var AdhkaarsRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/adhkaars";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/CalendarDayRequest.ts
var CalendarDayRequest2 = class {
  /**
   * @param month Hijri month number, 1–12.
   * @param day Hijri day of month, 1–30.
   */
  constructor(month, day) {
    this.month = month;
    this.day = day;
  }
  path() {
    return `/calendar/${this.month}/${this.day}`;
  }
};

// src/pray/requests/CalendarMonthRequest.ts
var CalendarMonthRequest2 = class {
  /** @param month Hijri month number, 1–12. */
  constructor(month) {
    this.month = month;
  }
  path() {
    return `/calendar/${this.month}`;
  }
};

// src/pray/requests/CalendarTodayRequest.ts
var CalendarTodayRequest2 = class {
  /** @param date Optional Gregorian date as `DD-MM-YYYY`; defaults to the server date. */
  constructor(date = null) {
    this.date = date;
  }
  path() {
    return "/calendar/today";
  }
  toQuery() {
    const query = {};
    if (this.date) {
      query.date = this.date;
    }
    return query;
  }
};

// src/pray/requests/DaysRequest.ts
var DaysRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/days";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/DuaRequest.ts
var DuaRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/duas/${encodeURIComponent(this.slug)}`;
  }
};

// src/pray/requests/DuasRequest.ts
var DuasRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/duas";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/MonthsRequest.ts
var MonthsRequest = class {
  path() {
    return "/months";
  }
};

// src/pray/requests/ObservanceRequest.ts
var ObservanceRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/observances/${encodeURIComponent(this.slug)}`;
  }
};

// src/pray/requests/ObservancesRequest.ts
var ObservancesRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/observances";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/SalaatRequest.ts
var SalaatRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/salaats/${encodeURIComponent(this.slug)}`;
  }
};

// src/pray/requests/SalaatsRequest.ts
var SalaatsRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/salaats";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/SalawaatRequest.ts
var SalawaatRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/salawaats/${encodeURIComponent(this.slug)}`;
  }
};

// src/pray/requests/SalawaatsRequest.ts
var SalawaatsRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/salawaats";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/pray/requests/SearchRequest.ts
var SearchRequest5 = class {
  /**
   * @param query The search term; matching is diacritic-folded.
   * @param options Pagination.
   * @param type Optional comma-separated collection filter, e.g. `"salaats,adhkaars"`.
   */
  constructor(query, options = new PaginationOptions2(), type = null) {
    this.query = query;
    this.type = type;
    this.options = options;
  }
  path() {
    return "/search";
  }
  toQuery() {
    const query = { q: this.query };
    if (this.type) {
      query.type = this.type;
    }
    return { ...query, ...this.options.toQuery() };
  }
};

// src/pray/types.ts
var types_exports9 = {};

// src/quotes/requests/index.ts
var requests_exports9 = {};
__export(requests_exports9, {
  PaginationOptions: () => PaginationOptions2,
  PersonQuotesRequest: () => PersonQuotesRequest2,
  QuoteFilterOptions: () => QuoteFilterOptions,
  QuoteRequest: () => QuoteRequest,
  QuotesRequest: () => QuotesRequest,
  RandomQuoteRequest: () => RandomQuoteRequest,
  SearchRequest: () => SearchRequest6
});

// src/quotes/requests/PersonQuotesRequest.ts
var PersonQuotesRequest2 = class {
  constructor(slug, options = new PaginationOptions2()) {
    this.slug = slug;
    this.options = options;
  }
  path() {
    return `/people/${encodeURIComponent(this.slug)}/quotes`;
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/quotes/requests/QuoteFilterOptions.ts
var QuoteFilterOptions = class {
  constructor(params = {}) {
    this.author = params.author ?? null;
    this.tag = params.tag ?? null;
    this.lang = params.lang ?? null;
    this.original = params.original ?? null;
  }
  toQuery() {
    const query = {};
    if (this.author) {
      query.author = this.author;
    }
    if (this.tag) {
      query.tag = this.tag;
    }
    if (this.lang) {
      query.lang = this.lang;
    }
    if (this.original) {
      query.original = this.original;
    }
    return query;
  }
};

// src/quotes/requests/QuoteRequest.ts
var QuoteRequest = class {
  /** @param id The public numeric quote id. */
  constructor(id) {
    this.id = id;
  }
  path() {
    return `/quotes/${this.id}`;
  }
};

// src/quotes/requests/QuotesRequest.ts
var QuotesRequest = class {
  constructor(filters = new QuoteFilterOptions(), options = new PaginationOptions2()) {
    this.filters = filters;
    this.options = options;
  }
  path() {
    return "/quotes";
  }
  toQuery() {
    return { ...this.filters.toQuery(), ...this.options.toQuery() };
  }
};

// src/quotes/requests/RandomQuoteRequest.ts
var RandomQuoteRequest = class {
  constructor(filters = new QuoteFilterOptions()) {
    this.filters = filters;
  }
  path() {
    return "/quotes/random";
  }
  toQuery() {
    return this.filters.toQuery();
  }
};

// src/quotes/requests/SearchRequest.ts
var SearchRequest6 = class {
  /** @param query The search term; matching is diacritic-folded. */
  constructor(query, options = new PaginationOptions2()) {
    this.query = query;
    this.options = options;
  }
  path() {
    return "/search";
  }
  toQuery() {
    return { q: this.query, ...this.options.toQuery() };
  }
};

// src/quotes/types.ts
var types_exports10 = {};

// src/stories/requests/index.ts
var requests_exports10 = {};
__export(requests_exports10, {
  AssetRequest: () => AssetRequest2,
  PaginationOptions: () => PaginationOptions2,
  SearchRequest: () => SearchRequest7,
  StoriesRequest: () => StoriesRequest,
  StoryRequest: () => StoryRequest,
  TagsRequest: () => TagsRequest
});

// src/stories/requests/AssetRequest.ts
var AssetRequest2 = class {
  /** @param id The immutable Directus asset id (uuid). */
  constructor(id) {
    this.id = id;
  }
  path() {
    return `/assets/${encodeURIComponent(this.id)}`;
  }
};

// src/stories/requests/SearchRequest.ts
var SearchRequest7 = class {
  /** @param query The search term; matching is diacritic-folded. */
  constructor(query, options = new PaginationOptions2()) {
    this.query = query;
    this.options = options;
  }
  path() {
    return "/search";
  }
  toQuery() {
    return { q: this.query, ...this.options.toQuery() };
  }
};

// src/stories/requests/StoriesRequest.ts
var StoriesRequest = class {
  /**
   * @param filters Optional `?tag=<slug>` and `?person=<slug>` filters.
   * @param options Pagination.
   */
  constructor(filters = {}, options = new PaginationOptions2()) {
    this.tag = filters.tag ?? null;
    this.person = filters.person ?? null;
    this.options = options;
  }
  path() {
    return "/stories";
  }
  toQuery() {
    const query = {};
    if (this.tag) {
      query.tag = this.tag;
    }
    if (this.person) {
      query.person = this.person;
    }
    return { ...query, ...this.options.toQuery() };
  }
};

// src/stories/requests/StoryRequest.ts
var StoryRequest = class {
  constructor(slug) {
    this.slug = slug;
  }
  path() {
    return `/stories/${encodeURIComponent(this.slug)}`;
  }
};

// src/stories/requests/TagsRequest.ts
var TagsRequest = class {
  constructor(options = new PaginationOptions2()) {
    this.options = options;
  }
  path() {
    return "/tags";
  }
  toQuery() {
    return this.options.toQuery();
  }
};

// src/stories/types.ts
var types_exports11 = {};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AlAdhanClient,
  AlAdhanEnums,
  AlAdhanRequests,
  AlAdhanTypes,
  AlQuranClient,
  AlQuranEnums,
  AlQuranRequests,
  AlQuranTypes,
  ApiException,
  BoycottIsraeliClient,
  BoycottIsraeliRequests,
  BoycottIsraeliTypes,
  EventsClient,
  EventsRequests,
  EventsTypes,
  IlmTypes,
  OneClient,
  OneRequests,
  OneTypes,
  PeopleClient,
  PeopleRequests,
  PeopleTypes,
  PrayClient,
  PrayRequests,
  PrayTypes,
  QuotesClient,
  QuotesRequests,
  QuotesTypes,
  SermonsClient,
  SermonsRequests,
  SermonsTypes,
  StoriesClient,
  StoriesRequests,
  StoriesTypes
});
//# sourceMappingURL=index.cjs.map