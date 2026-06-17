import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type {
  AyahListResponse,
  AyahResponse,
  AyahWithEdition,
  EditionListResponse,
  EnrichedSearchMatch,
  EnrichedSearchResponse,
  EnrichedSearchResult,
  HighlightRange,
  MetaResponse,
  QuranResponse,
  QuranSegmentResponse,
  SajdaResponse,
  SearchMatch,
  SearchOptions,
  SearchResponse,
  StringListResponse,
  SurahEditionsResponse,
  SurahListResponse,
  SurahListWithMetaResponse,
  SurahReferenceWithMeta,
  SurahResponse,
} from "./types";

import {
  AyahByNumberEditionRequest,
  AyahByNumberEditionsRequest,
  AyahByNumberRequest,
  EditionFormatRequest,
  EditionFormatsRequest,
  EditionLanguageRequest,
  EditionLanguagesRequest,
  EditionListRequest,
  EditionTypeRequest,
  EditionTypesRequest,
  HizbQuarterByEditionRequest,
  HizbQuarterRequest,
  JuzByEditionRequest,
  JuzRequest,
  ManzilByEditionRequest,
  ManzilRequest,
  MetaRequest,
  PageByEditionRequest,
  PageRequest,
  QuranByEditionRequest,
  QuranRequest,
  RandomAyahByEditionRequest,
  RandomAyahByEditionsRequest,
  RandomAyahRequest,
  RukuByEditionRequest,
  RukuRequest,
  SajdaByEditionRequest,
  SajdaRequest,
  SearchRequest,
  SearchSurahLanguageRequest,
  SearchSurahRequest,
  SectionOptions,
  SurahByEditionRequest,
  SurahByEditionsRequest,
  SurahListRequest,
  SurahRequest,
} from "./requests/";
import type { ContentEncoding } from "./enums";

type Encoding = ContentEncoding | null;

/**
 * Client for the public Al Quran Cloud REST API (https://api.alquran.cloud/v1).
 *
 * Two equivalent call styles are supported on every method:
 *
 *   // Bare arguments — concise, recommended for app code.
 *   await client.surahByEditions(2, ["quran-uthmani", "en.sahih"]);
 *
 *   // Request class — explicit, useful when you need to customise
 *   // SectionOptions or pre-build a request elsewhere.
 *   await client.surahByEditions(
 *     new AlQuranRequests.SurahByEditionsRequest(2, ["quran-uthmani", "en.sahih"]),
 *   );
 *
 * Errors come back as `ApiException` — see its class JSDoc for the catch
 * pattern.
 */
export class AlQuranClient {
  static readonly DEFAULT_BASE_URL = "https://api.alquran.cloud/v1";

  /** In-process cache of the `/meta` payload — it never changes. */
  private metaCache: MetaResponse | null = null;

  constructor(private readonly http: HttpClient) {}

  /** Construct a client with sane defaults. Synchronous — no I/O. */
  static create(options: ClientOptions = {}): AlQuranClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? AlQuranClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {}),
    });
    return new AlQuranClient(http);
  }

  /**
   * Async equivalent of {@link AlQuranClient.create}. Today this is just
   * `Promise.resolve(create(opts))`; the async signature reserves the
   * slot for future capability-probe work (e.g. preloading `/meta`) so
   * callers in async scope don't have to mix sync + async factories.
   */
  static async createAsync(options: ClientOptions = {}): Promise<AlQuranClient> {
    return AlQuranClient.create(options);
  }

  // -------------------------------------------------------------------------
  // Ayah
  // -------------------------------------------------------------------------

  /**
   * Fetch a single ayah by reference, in the default (uthmani) edition.
   *
   * @param number Global ayah number (1–6236) OR a sūrah-ayah reference
   *               such as `"2:255"`.
   */
  ayahByNumber(number: number | string, acceptEncoding?: Encoding): Promise<AyahResponse>;
  ayahByNumber(request: AyahByNumberRequest): Promise<AyahResponse>;
  ayahByNumber(
    numberOrRequest: number | string | AyahByNumberRequest,
    acceptEncoding: Encoding = null,
  ): Promise<AyahResponse> {
    const request = numberOrRequest instanceof AyahByNumberRequest
      ? numberOrRequest
      : new AyahByNumberRequest(numberOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /**
   * Fetch a single ayah by reference in one specific edition.
   *
   * @param number  Ayah number or `"S:A"` reference.
   * @param edition Edition identifier, e.g. `"quran-uthmani"` or `"en.sahih"`.
   */
  ayahByNumberEdition(
    number: number | string,
    edition: string,
    acceptEncoding?: Encoding,
  ): Promise<AyahResponse>;
  ayahByNumberEdition(request: AyahByNumberEditionRequest): Promise<AyahResponse>;
  ayahByNumberEdition(
    numberOrRequest: number | string | AyahByNumberEditionRequest,
    edition?: string,
    acceptEncoding: Encoding = null,
  ): Promise<AyahResponse> {
    const request = numberOrRequest instanceof AyahByNumberEditionRequest
      ? numberOrRequest
      : new AyahByNumberEditionRequest(numberOrRequest, edition!, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /**
   * Fetch a single ayah across multiple editions in one call.
   *
   * @param number   Ayah number or `"S:A"` reference.
   * @param editions Edition identifiers, e.g. `["quran-uthmani", "en.sahih"]`.
   */
  ayahByNumberEditions(
    number: number | string,
    editions: string[],
    acceptEncoding?: Encoding,
  ): Promise<AyahListResponse>;
  ayahByNumberEditions(request: AyahByNumberEditionsRequest): Promise<AyahListResponse>;
  ayahByNumberEditions(
    numberOrRequest: number | string | AyahByNumberEditionsRequest,
    editions?: string[],
    acceptEncoding: Encoding = null,
  ): Promise<AyahListResponse> {
    const request = numberOrRequest instanceof AyahByNumberEditionsRequest
      ? numberOrRequest
      : new AyahByNumberEditionsRequest(numberOrRequest, editions!, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** A random ayah in the default uthmani edition. */
  randomAyah(acceptEncoding?: Encoding): Promise<AyahResponse>;
  randomAyah(request: RandomAyahRequest): Promise<AyahResponse>;
  randomAyah(
    arg: Encoding | RandomAyahRequest = null,
  ): Promise<AyahResponse> {
    const request = arg instanceof RandomAyahRequest
      ? arg
      : new RandomAyahRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** A random ayah in a specific edition. */
  randomAyahByEdition(edition: string, acceptEncoding?: Encoding): Promise<AyahResponse>;
  randomAyahByEdition(request: RandomAyahByEditionRequest): Promise<AyahResponse>;
  randomAyahByEdition(
    editionOrRequest: string | RandomAyahByEditionRequest,
    acceptEncoding: Encoding = null,
  ): Promise<AyahResponse> {
    const request = editionOrRequest instanceof RandomAyahByEditionRequest
      ? editionOrRequest
      : new RandomAyahByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** A random ayah across multiple editions. */
  randomAyahByEditions(editions: string[], acceptEncoding?: Encoding): Promise<AyahListResponse>;
  randomAyahByEditions(request: RandomAyahByEditionsRequest): Promise<AyahListResponse>;
  randomAyahByEditions(
    editionsOrRequest: string[] | RandomAyahByEditionsRequest,
    acceptEncoding: Encoding = null,
  ): Promise<AyahListResponse> {
    const request = editionsOrRequest instanceof RandomAyahByEditionsRequest
      ? editionsOrRequest
      : new RandomAyahByEditionsRequest(editionsOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  // -------------------------------------------------------------------------
  // Surah
  // -------------------------------------------------------------------------

  /** Fetch one sūrah in the default uthmani edition. */
  surah(number: number, options?: SectionOptions): Promise<SurahResponse>;
  surah(request: SurahRequest): Promise<SurahResponse>;
  surah(
    numberOrRequest: number | SurahRequest,
    options?: SectionOptions,
  ): Promise<SurahResponse> {
    const request = numberOrRequest instanceof SurahRequest
      ? numberOrRequest
      : new SurahRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  /** Fetch one sūrah in a specific edition. */
  surahByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<SurahResponse>;
  surahByEdition(request: SurahByEditionRequest): Promise<SurahResponse>;
  surahByEdition(
    numberOrRequest: number | SurahByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<SurahResponse> {
    const request = numberOrRequest instanceof SurahByEditionRequest
      ? numberOrRequest
      : new SurahByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  /**
   * Fetch one sūrah across multiple editions in a single call.
   *
   * @param surah    Sūrah number, 1–114.
   * @param editions Either an array of edition identifiers OR a single
   *                 comma-joined string. Both forms accepted upstream:
   *                   ["quran-uthmani", "en.sahih"]
   *                   "quran-uthmani,en.sahih"
   */
  surahByEditions(
    number: number,
    editions: string[] | string,
    options?: SectionOptions,
  ): Promise<SurahEditionsResponse>;
  surahByEditions(request: SurahByEditionsRequest): Promise<SurahEditionsResponse>;
  surahByEditions(
    numberOrRequest: number | SurahByEditionsRequest,
    editions?: string[] | string,
    options?: SectionOptions,
  ): Promise<SurahEditionsResponse> {
    const request = numberOrRequest instanceof SurahByEditionsRequest
      ? numberOrRequest
      : new SurahByEditionsRequest(numberOrRequest, editions!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  /** List all 114 sūrahs with their reference metadata. */
  surahList(acceptEncoding?: Encoding): Promise<SurahListResponse>;
  surahList(request: SurahListRequest): Promise<SurahListResponse>;
  surahList(
    arg: Encoding | SurahListRequest = null,
  ): Promise<SurahListResponse> {
    const request = arg instanceof SurahListRequest
      ? arg
      : new SurahListRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /**
   * List all 114 sūrahs enriched with `firstPage` and
   * `firstAyahGlobalNumber` from the `/meta` endpoint — pairs `/surah`
   * with `/meta` in one helper so the consumer can render a fihrist
   * with page numbers without a second roundtrip. `/meta` is memoised
   * on the client instance.
   */
  async surahListWithMeta(): Promise<SurahListWithMetaResponse> {
    const [list, meta] = await Promise.all([
      this.surahList(),
      this.cachedMeta(),
    ]);

    const surahRefs = meta.data.surahs.references;
    const enriched: SurahReferenceWithMeta[] = list.data.map((s) => {
      const ref = surahRefs.find((r) => r.number === s.number);
      return {
        ...s,
        firstPage: pageForSurah(s.number, meta),
        firstAyahGlobalNumber: globalAyahForSurahStart(s.number, meta),
        // Backfill richer fields from meta if the bare list omitted them.
        englishNameTranslation: s.englishNameTranslation ?? ref?.englishNameTranslation ?? null,
        revelationType: s.revelationType ?? ref?.revelationType ?? null,
        numberOfAyahs: s.numberOfAyahs ?? ref?.numberOfAyahs ?? null,
      };
    });

    return { code: list.code, status: list.status, data: enriched };
  }

  // -------------------------------------------------------------------------
  // Sections (juz, hizbQuarter, manzil, page, ruku)
  // -------------------------------------------------------------------------

  juz(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
  juz(request: JuzRequest): Promise<QuranSegmentResponse>;
  juz(
    numberOrRequest: number | JuzRequest,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof JuzRequest
      ? numberOrRequest
      : new JuzRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  juzByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse>;
  juzByEdition(request: JuzByEditionRequest): Promise<QuranSegmentResponse>;
  juzByEdition(
    numberOrRequest: number | JuzByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof JuzByEditionRequest
      ? numberOrRequest
      : new JuzByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hizbQuarter(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
  hizbQuarter(request: HizbQuarterRequest): Promise<QuranSegmentResponse>;
  hizbQuarter(
    numberOrRequest: number | HizbQuarterRequest,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof HizbQuarterRequest
      ? numberOrRequest
      : new HizbQuarterRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hizbQuarterByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse>;
  hizbQuarterByEdition(request: HizbQuarterByEditionRequest): Promise<QuranSegmentResponse>;
  hizbQuarterByEdition(
    numberOrRequest: number | HizbQuarterByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof HizbQuarterByEditionRequest
      ? numberOrRequest
      : new HizbQuarterByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  manzil(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
  manzil(request: ManzilRequest): Promise<QuranSegmentResponse>;
  manzil(
    numberOrRequest: number | ManzilRequest,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof ManzilRequest
      ? numberOrRequest
      : new ManzilRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  manzilByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse>;
  manzilByEdition(request: ManzilByEditionRequest): Promise<QuranSegmentResponse>;
  manzilByEdition(
    numberOrRequest: number | ManzilByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof ManzilByEditionRequest
      ? numberOrRequest
      : new ManzilByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  /** Fetch one muṣḥaf page (1–604). */
  page(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
  page(request: PageRequest): Promise<QuranSegmentResponse>;
  page(
    numberOrRequest: number | PageRequest,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof PageRequest
      ? numberOrRequest
      : new PageRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  pageByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse>;
  pageByEdition(request: PageByEditionRequest): Promise<QuranSegmentResponse>;
  pageByEdition(
    numberOrRequest: number | PageByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof PageByEditionRequest
      ? numberOrRequest
      : new PageByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  ruku(number: number, options?: SectionOptions): Promise<QuranSegmentResponse>;
  ruku(request: RukuRequest): Promise<QuranSegmentResponse>;
  ruku(
    numberOrRequest: number | RukuRequest,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof RukuRequest
      ? numberOrRequest
      : new RukuRequest(numberOrRequest, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  rukuByEdition(
    number: number,
    edition: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse>;
  rukuByEdition(request: RukuByEditionRequest): Promise<QuranSegmentResponse>;
  rukuByEdition(
    numberOrRequest: number | RukuByEditionRequest,
    edition?: string,
    options?: SectionOptions,
  ): Promise<QuranSegmentResponse> {
    const request = numberOrRequest instanceof RukuByEditionRequest
      ? numberOrRequest
      : new RukuByEditionRequest(numberOrRequest, edition!, options ?? new SectionOptions());
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  // -------------------------------------------------------------------------
  // Whole-Quran / meta / sajda
  // -------------------------------------------------------------------------

  meta(acceptEncoding?: Encoding): Promise<MetaResponse>;
  meta(request: MetaRequest): Promise<MetaResponse>;
  meta(arg: Encoding | MetaRequest = null): Promise<MetaResponse> {
    const request = arg instanceof MetaRequest ? arg : new MetaRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** Fetch + memoise `/meta` on this client instance. */
  private async cachedMeta(): Promise<MetaResponse> {
    if (this.metaCache) return this.metaCache;
    const m = await this.meta();
    this.metaCache = m;
    return m;
  }

  quran(acceptEncoding?: Encoding): Promise<QuranResponse>;
  quran(request: QuranRequest): Promise<QuranResponse>;
  quran(arg: Encoding | QuranRequest = null): Promise<QuranResponse> {
    const request = arg instanceof QuranRequest ? arg : new QuranRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  quranByEdition(edition: string, acceptEncoding?: Encoding): Promise<QuranResponse>;
  quranByEdition(request: QuranByEditionRequest): Promise<QuranResponse>;
  quranByEdition(
    editionOrRequest: string | QuranByEditionRequest,
    acceptEncoding: Encoding = null,
  ): Promise<QuranResponse> {
    const request = editionOrRequest instanceof QuranByEditionRequest
      ? editionOrRequest
      : new QuranByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  sajda(acceptEncoding?: Encoding): Promise<SajdaResponse>;
  sajda(request: SajdaRequest): Promise<SajdaResponse>;
  sajda(arg: Encoding | SajdaRequest = null): Promise<SajdaResponse> {
    const request = arg instanceof SajdaRequest ? arg : new SajdaRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  sajdaByEdition(edition: string, acceptEncoding?: Encoding): Promise<SajdaResponse>;
  sajdaByEdition(request: SajdaByEditionRequest): Promise<SajdaResponse>;
  sajdaByEdition(
    editionOrRequest: string | SajdaByEditionRequest,
    acceptEncoding: Encoding = null,
  ): Promise<SajdaResponse> {
    const request = editionOrRequest instanceof SajdaByEditionRequest
      ? editionOrRequest
      : new SajdaByEditionRequest(editionOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  // -------------------------------------------------------------------------
  // Search
  // -------------------------------------------------------------------------

  /** Search the whole muṣḥaf for a keyword in all editions. */
  search(query: string, acceptEncoding?: Encoding): Promise<SearchResponse>;
  search(request: SearchRequest): Promise<SearchResponse>;
  search(
    queryOrRequest: string | SearchRequest,
    acceptEncoding: Encoding = null,
  ): Promise<SearchResponse> {
    const request = queryOrRequest instanceof SearchRequest
      ? queryOrRequest
      : new SearchRequest(queryOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** Search within one specific sūrah. */
  searchBySurah(
    query: string,
    surahNumber: number,
    acceptEncoding?: Encoding,
  ): Promise<SearchResponse>;
  searchBySurah(request: SearchSurahRequest): Promise<SearchResponse>;
  searchBySurah(
    queryOrRequest: string | SearchSurahRequest,
    surahNumber?: number,
    acceptEncoding: Encoding = null,
  ): Promise<SearchResponse> {
    const request = queryOrRequest instanceof SearchSurahRequest
      ? queryOrRequest
      : new SearchSurahRequest(queryOrRequest, surahNumber!, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  /** Search within one sūrah, restricted to one language's editions. */
  searchBySurahLanguage(
    query: string,
    surahNumber: number,
    language: string,
    acceptEncoding?: Encoding,
  ): Promise<SearchResponse>;
  searchBySurahLanguage(request: SearchSurahLanguageRequest): Promise<SearchResponse>;
  searchBySurahLanguage(
    queryOrRequest: string | SearchSurahLanguageRequest,
    surahNumber?: number,
    language?: string,
    acceptEncoding: Encoding = null,
  ): Promise<SearchResponse> {
    const request = queryOrRequest instanceof SearchSurahLanguageRequest
      ? queryOrRequest
      : new SearchSurahLanguageRequest(queryOrRequest, surahNumber!, language!, acceptEncoding);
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
  async searchEnriched(
    query: string,
    options: SearchOptions = {},
  ): Promise<EnrichedSearchResponse> {
    const base = await this.search(query);
    return this.enrichSearchResponse(base, query, options);
  }

  async searchBySurahEnriched(
    query: string,
    surahNumber: number,
    options: SearchOptions = {},
  ): Promise<EnrichedSearchResponse> {
    const base = await this.searchBySurah(query, surahNumber);
    return this.enrichSearchResponse(base, query, options);
  }

  async searchBySurahLanguageEnriched(
    query: string,
    surahNumber: number,
    language: string,
    options: SearchOptions = {},
  ): Promise<EnrichedSearchResponse> {
    const base = await this.searchBySurahLanguage(query, surahNumber, language);
    return this.enrichSearchResponse(base, query, options);
  }

  private async enrichSearchResponse(
    base: SearchResponse,
    query: string,
    options: SearchOptions,
  ): Promise<EnrichedSearchResponse> {
    const {
      includeArabic = true,
      computeHighlights = true,
      arabicFetchLimit = 50,
    } = options;

    const matches = base.data.matches;
    const enrichedMatches: EnrichedSearchMatch[] = matches.map((m) => ({
      ...m,
      highlights: computeHighlights ? highlightRanges(m.text, query) : [],
    }));

    if (includeArabic && matches.length > 0) {
      const slice = enrichedMatches.slice(0, arabicFetchLimit);
      const arabicFetches = slice.map(async (m) => {
        try {
          const res = await this.ayahByNumberEdition(m.number, "quran-uthmani");
          m.arabic = res.data.text;
        } catch {
          // Per-match failure shouldn't blow up the batch — leave undefined.
        }
      });
      await Promise.all(arabicFetches);
    }

    const data: EnrichedSearchResult = {
      count: base.data.count,
      matches: enrichedMatches,
    };
    return { code: base.code, status: base.status, data };
  }

  // -------------------------------------------------------------------------
  // Editions
  // -------------------------------------------------------------------------

  editions(): Promise<EditionListResponse>;
  editions(request: EditionListRequest): Promise<EditionListResponse>;
  editions(request?: EditionListRequest): Promise<EditionListResponse> {
    const req = request ?? new EditionListRequest();
    return this.http.getJson(req.path(), req.toQuery(), req.toHeaders());
  }

  editionTypes(acceptEncoding?: Encoding): Promise<StringListResponse>;
  editionTypes(request: EditionTypesRequest): Promise<StringListResponse>;
  editionTypes(arg: Encoding | EditionTypesRequest = null): Promise<StringListResponse> {
    const request = arg instanceof EditionTypesRequest ? arg : new EditionTypesRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByType(type: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
  editionsByType(request: EditionTypeRequest): Promise<EditionListResponse>;
  editionsByType(
    typeOrRequest: string | EditionTypeRequest,
    acceptEncoding: Encoding = null,
  ): Promise<EditionListResponse> {
    const request = typeOrRequest instanceof EditionTypeRequest
      ? typeOrRequest
      : new EditionTypeRequest(typeOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionFormats(acceptEncoding?: Encoding): Promise<StringListResponse>;
  editionFormats(request: EditionFormatsRequest): Promise<StringListResponse>;
  editionFormats(arg: Encoding | EditionFormatsRequest = null): Promise<StringListResponse> {
    const request = arg instanceof EditionFormatsRequest ? arg : new EditionFormatsRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByFormat(format: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
  editionsByFormat(request: EditionFormatRequest): Promise<EditionListResponse>;
  editionsByFormat(
    formatOrRequest: string | EditionFormatRequest,
    acceptEncoding: Encoding = null,
  ): Promise<EditionListResponse> {
    const request = formatOrRequest instanceof EditionFormatRequest
      ? formatOrRequest
      : new EditionFormatRequest(formatOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionLanguages(acceptEncoding?: Encoding): Promise<StringListResponse>;
  editionLanguages(request: EditionLanguagesRequest): Promise<StringListResponse>;
  editionLanguages(arg: Encoding | EditionLanguagesRequest = null): Promise<StringListResponse> {
    const request = arg instanceof EditionLanguagesRequest ? arg : new EditionLanguagesRequest(arg);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByLanguage(language: string, acceptEncoding?: Encoding): Promise<EditionListResponse>;
  editionsByLanguage(request: EditionLanguageRequest): Promise<EditionListResponse>;
  editionsByLanguage(
    languageOrRequest: string | EditionLanguageRequest,
    acceptEncoding: Encoding = null,
  ): Promise<EditionListResponse> {
    const request = languageOrRequest instanceof EditionLanguageRequest
      ? languageOrRequest
      : new EditionLanguageRequest(languageOrRequest, acceptEncoding);
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }
}

// ===========================================================================
// Helpers used by surahListWithMeta / searchEnriched
// ===========================================================================

function pageForSurah(surahNumber: number, meta: MetaResponse): number {
  const pageRefs = meta.data.pages.references;
  for (let i = 0; i < pageRefs.length; i++) {
    const ref = pageRefs[i];
    if (ref && ref.surah === surahNumber && ref.ayah === 1) return i + 1;
  }
  // Fallback — find the latest page whose surah <= surahNumber.
  let candidate = 1;
  for (let i = 0; i < pageRefs.length; i++) {
    const ref = pageRefs[i];
    if (!ref) continue;
    if (ref.surah <= surahNumber) candidate = i + 1;
    else break;
  }
  return candidate;
}

function globalAyahForSurahStart(surahNumber: number, meta: MetaResponse): number {
  let n = 1;
  for (const ref of meta.data.surahs.references) {
    if (ref.number === surahNumber) return n;
    n += ref.numberOfAyahs;
  }
  return n;
}

/**
 * Find every case-insensitive occurrence of `query` inside `text`,
 * returning [start, end) character offsets. Treats the query as a
 * literal substring (no regex escaping needed for typical word
 * searches; non-alphabetic chars are matched verbatim).
 */
export function highlightRanges(text: string, query: string): HighlightRange[] {
  if (!query) return [];
  const ranges: HighlightRange[] = [];
  const haystack = text.toLowerCase();
  const needle = query.toLowerCase();
  let from = 0;
  while (from <= haystack.length - needle.length) {
    const idx = haystack.indexOf(needle, from);
    if (idx === -1) break;
    ranges.push([idx, idx + needle.length] as const);
    from = idx + needle.length;
  }
  return ranges;
}

// Re-export the `AyahWithEdition` shape so consumers can narrow their own
// types when calling the edition-explicit methods.
export type { AyahWithEdition };
