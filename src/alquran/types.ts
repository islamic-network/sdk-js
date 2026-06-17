export interface Edition {
  identifier: string;
  language: string;
  name: string;
  englishName: string;
  format?: string | null;
  type: string;
  direction?: string | null;
}

export interface SurahReference {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation?: string | null;
  revelationType?: string | null;
  numberOfAyahs?: number | null;
}

export interface SajdaInfo {
  id: number;
  recommended: boolean;
  obligatory: boolean;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | SajdaInfo;
  surah?: SurahReference | null;
  edition?: Edition | null;
  audio?: string | null;
  audioSecondary: string[];
}

export interface AyahResponse {
  code: number;
  status: string;
  data: Ayah;
}

export interface AyahListResponse {
  code: number;
  status: string;
  data: Ayah[];
}

export interface EditionListResponse {
  code: number;
  status: string;
  data: Edition[];
}

export interface StringListResponse {
  code: number;
  status: string;
  data: string[];
}

export interface QuranSurah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation?: string | null;
  revelationType?: string | null;
  numberOfAyahs?: number | null;
  ayahs: Ayah[];
  preBismillah?: Ayah | null;
}

export interface Quran {
  surahs: QuranSurah[];
  edition: Edition;
}

export interface QuranResponse {
  code: number;
  status: string;
  data: Quran;
}

export interface QuranSegment {
  number: number;
  ayahs: Ayah[];
  surahs: Record<string, SurahReference>;
  edition?: Edition | null;
}

export interface QuranSegmentResponse {
  code: number;
  status: string;
  data: QuranSegment;
}

export interface MetaCount {
  count: number;
}

export interface MetaReference {
  surah: number;
  ayah: number;
}

export interface MetaSajdaReference {
  surah: number;
  ayah: number;
  recommended: boolean;
  obligatory: boolean;
}

export interface MetaSurahReference {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface MetaSection {
  count: number;
  references: MetaReference[];
}

export interface MetaSajdaSection {
  count: number;
  references: MetaSajdaReference[];
}

export interface MetaSurahSection {
  count: number;
  references: MetaSurahReference[];
}

export interface MetaData {
  ayahs: MetaCount;
  surahs: MetaSurahSection;
  sajdas: MetaSajdaSection;
  rukus: MetaSection;
  pages: MetaSection;
  manzils: MetaSection;
  hizbQuarters: MetaSection;
  juzs: MetaSection;
}

export interface MetaResponse {
  code: number;
  status: string;
  data: MetaData;
}

export interface SajdaAyah {
  number: number;
  text: string;
  surah: SurahReference;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: SajdaInfo;
}

export interface SajdaData {
  ayahs: SajdaAyah[];
  edition: Edition;
}

export interface SajdaResponse {
  code: number;
  status: string;
  data: SajdaData;
}

export interface SearchEdition {
  identifier: string;
  language: string;
  name: string;
  englishName: string;
  type: string;
}

export interface SearchMatch {
  number: number;
  text: string;
  edition: SearchEdition;
  surah: SurahReference;
  numberInSurah: number;
  juz?: number | null;
  manzil?: number | null;
  page?: number | null;
  ruku?: number | null;
  hizbQuarter?: number | null;
  sajda: boolean | SajdaInfo;
}

export interface SearchResult {
  count: number;
  matches: SearchMatch[];
}

export interface SearchResponse {
  code: number;
  status: string;
  data: SearchResult;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  edition: Edition;
  englishNameTranslation?: string | null;
  revelationType?: string | null;
  numberOfAyahs?: number | null;
  ayahs: Ayah[];
  preBismillah?: Ayah | null;
}

export interface SurahResponse {
  code: number;
  status: string;
  data: Surah;
}

export interface SurahListResponse {
  code: number;
  status: string;
  data: SurahReference[];
}

export interface SurahEditionsResponse {
  code: number;
  status: string;
  data: Surah[];
}

// ---------------------------------------------------------------------------
// Stricter response shapes for edition-explicit endpoints.
//
// The base `Ayah` type leaves `edition` optional because some endpoints
// (e.g. the bare /quran response) don't echo it back. When the caller
// explicitly requests one or more editions (`surahByEdition`,
// `ayahByNumberEdition`, `juzByEdition`, …) the response always carries
// the edition; the stricter alias below removes the `?` so consumers
// don't need defensive `edition?` guards.
// ---------------------------------------------------------------------------

export type AyahWithEdition = Omit<Ayah, "edition"> & { edition: Edition };

export interface AyahWithEditionResponse {
  code: number;
  status: string;
  data: AyahWithEdition;
}

export interface AyahWithEditionListResponse {
  code: number;
  status: string;
  data: AyahWithEdition[];
}

export type SurahWithEdition = Surah; // `edition` is already non-nullable on Surah

export type QuranSegmentWithEdition = Omit<QuranSegment, "edition" | "ayahs"> & {
  edition: Edition;
  ayahs: AyahWithEdition[];
};

export interface QuranSegmentWithEditionResponse {
  code: number;
  status: string;
  data: QuranSegmentWithEdition;
}

// ---------------------------------------------------------------------------
// Enriched search results.
//
// The bare `/search` endpoint returns each match's text in the searched
// edition only — typically the translation. When the consumer asks for
// `includeArabic`, the client fetches each match's Arabic counterpart
// from the `quran-uthmani` edition. `highlights` carries character
// offsets (start/end) of the literal query inside `text`, computed
// case-insensitively.
// ---------------------------------------------------------------------------

export type HighlightRange = readonly [start: number, end: number];

export interface EnrichedSearchMatch extends SearchMatch {
  /** The matching ayah in `quran-uthmani`. Populated when
   *  `SearchOptions.includeArabic` is true (default). */
  arabic?: string;
  /** Character offsets [start, end) of the query inside `text`. */
  highlights: HighlightRange[];
}

export interface EnrichedSearchResult {
  count: number;
  matches: EnrichedSearchMatch[];
}

export interface EnrichedSearchResponse {
  code: number;
  status: string;
  data: EnrichedSearchResult;
}

export interface SearchOptions {
  /** Fetch the Arabic counterpart for each match (default: true).
   *  Capped at the first 50 matches to bound API quota usage. */
  includeArabic?: boolean;
  /** Compute character-offset highlights for the search query inside
   *  each match's `text` (default: true). */
  computeHighlights?: boolean;
  /** When `includeArabic` is on, cap the number of Arabic fetches.
   *  Defaults to 50; lower it to be more conservative on quota. */
  arabicFetchLimit?: number;
}

// ---------------------------------------------------------------------------
// Surah list enriched with meta — first-page + first-ayah-global-number
// for each surah. Pairs `/surah` with `/meta` so the fihrist can render
// page numbers without a second roundtrip in the consumer.
// ---------------------------------------------------------------------------

export interface SurahReferenceWithMeta extends SurahReference {
  /** 1-based page number in the 604-page muṣḥaf where this sūrah begins. */
  firstPage: number;
  /** Global ayah number (1–6236) of the first ayah of this sūrah. */
  firstAyahGlobalNumber: number;
}

export interface SurahListWithMetaResponse {
  code: number;
  status: string;
  data: SurahReferenceWithMeta[];
}
