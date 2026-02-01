import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import type {
  AyahListResponse,
  AyahResponse,
  EditionListResponse,
  MetaResponse,
  QuranResponse,
  QuranSegmentResponse,
  SajdaResponse,
  SearchResponse,
  StringListResponse,
  SurahEditionsResponse,
  SurahListResponse,
  SurahResponse
} from "./types";
import type {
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
  SurahByEditionRequest,
  SurahByEditionsRequest,
  SurahListRequest,
  SurahRequest
} from "./requests/";

export class AlQuranClient {
  static readonly DEFAULT_BASE_URL = "https://api.alquran.cloud/v1";

  constructor(private readonly http: HttpClient) {}

  static create(options: ClientOptions = {}): AlQuranClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? AlQuranClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new AlQuranClient(http);
  }

  randomAyah(request: RandomAyahRequest): Promise<AyahResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  randomAyahByEdition(request: RandomAyahByEditionRequest): Promise<AyahResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  randomAyahByEditions(request: RandomAyahByEditionsRequest): Promise<AyahListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  ayahByNumber(request: AyahByNumberRequest): Promise<AyahResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  ayahByNumberEdition(request: AyahByNumberEditionRequest): Promise<AyahResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  ayahByNumberEditions(request: AyahByNumberEditionsRequest): Promise<AyahListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editions(request: EditionListRequest): Promise<EditionListResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  editionTypes(request: EditionTypesRequest): Promise<StringListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByType(request: EditionTypeRequest): Promise<EditionListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionFormats(request: EditionFormatsRequest): Promise<StringListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByFormat(request: EditionFormatRequest): Promise<EditionListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionLanguages(request: EditionLanguagesRequest): Promise<StringListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  editionsByLanguage(request: EditionLanguageRequest): Promise<EditionListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  hizbQuarter(request: HizbQuarterRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  hizbQuarterByEdition(request: HizbQuarterByEditionRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  juz(request: JuzRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  juzByEdition(request: JuzByEditionRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  manzil(request: ManzilRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  manzilByEdition(request: ManzilByEditionRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  page(request: PageRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  pageByEdition(request: PageByEditionRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  ruku(request: RukuRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  rukuByEdition(request: RukuByEditionRequest): Promise<QuranSegmentResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  meta(request: MetaRequest): Promise<MetaResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  quran(request: QuranRequest): Promise<QuranResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  quranByEdition(request: QuranByEditionRequest): Promise<QuranResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  sajda(request: SajdaRequest): Promise<SajdaResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  sajdaByEdition(request: SajdaByEditionRequest): Promise<SajdaResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  search(request: SearchRequest): Promise<SearchResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  searchBySurah(request: SearchSurahRequest): Promise<SearchResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  searchBySurahLanguage(request: SearchSurahLanguageRequest): Promise<SearchResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  surahList(request: SurahListRequest): Promise<SurahListResponse> {
    return this.http.getJson(request.path(), {}, request.toHeaders());
  }

  surah(request: SurahRequest): Promise<SurahResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  surahByEdition(request: SurahByEditionRequest): Promise<SurahResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }

  surahByEditions(request: SurahByEditionsRequest): Promise<SurahEditionsResponse> {
    return this.http.getJson(request.path(), request.toQuery(), request.toHeaders());
  }
}
