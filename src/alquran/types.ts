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
