import type { QueryParams } from "../http/types";
import { ContentEncoding } from "./enums";

export class SectionOptions {
  readonly offset?: number | null;
  readonly limit?: number | null;
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(params: { offset?: number | null; limit?: number | null; acceptEncoding?: ContentEncoding | null } = {}) {
    this.offset = params.offset ?? null;
    this.limit = params.limit ?? null;
    this.acceptEncoding = params.acceptEncoding ?? null;
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

    if (this.offset !== null && this.offset !== undefined) {
      query.offset = this.offset;
    }
    if (this.limit !== null && this.limit !== undefined) {
      query.limit = this.limit;
    }

    return query;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class RandomAyahRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/ayah/random";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class RandomAyahByEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/random/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class RandomAyahByEditionsRequest {
  readonly editions: string[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(editions: string[], acceptEncoding: ContentEncoding | null = null) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }

    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/random/editions/${this.editions.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class AyahByNumberRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class AyahByNumberEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class AyahByNumberEditionsRequest {
  readonly editions: string[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly number: number, editions: string[], acceptEncoding: ContentEncoding | null = null) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }

    this.editions = [...editions];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/ayah/${this.number}/editions/${this.editions.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionListRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(
    readonly type: string | null = null,
    readonly format: string | null = null,
    readonly language: string | null = null,
    acceptEncoding: ContentEncoding | null = null
  ) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/edition";
  }

  toQuery(): QueryParams {
    const query: QueryParams = {};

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

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionTypesRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/edition/type";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionTypeRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly type: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/type/${this.type}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionFormatsRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/edition/format";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionFormatRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly format: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/format/${this.format}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionLanguagesRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/edition/language";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class EditionLanguageRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly language: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/edition/language/${this.language}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class JuzRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/juz/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class JuzByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/juz/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class PageRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/page/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class PageByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/page/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class HizbQuarterRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hizbQuarter/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class HizbQuarterByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/hizbQuarter/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class RukuRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/ruku/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class RukuByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/ruku/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class ManzilRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/manzil/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class ManzilByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/manzil/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class MetaRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/meta";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class QuranRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/quran";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class QuranByEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/quran/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SajdaRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/sajda";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SajdaByEditionRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly edition: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/sajda/${this.edition}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SearchRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly word: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${this.word}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SearchSurahRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(readonly word: string, readonly surah: string, acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${this.word}/${this.surah}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SearchSurahLanguageRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(
    readonly word: string,
    readonly surah: string,
    readonly language: string,
    acceptEncoding: ContentEncoding | null = null
  ) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/search/${this.word}/${this.surah}/${this.language}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SurahListRequest {
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(acceptEncoding: ContentEncoding | null = null) {
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return "/surah";
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}

export class SurahRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/surah/${this.number}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class SurahByEditionRequest {
  readonly options: SectionOptions;

  constructor(readonly number: number, readonly edition: string, options: SectionOptions = new SectionOptions()) {
    this.options = options;
  }

  path(): string {
    return `/surah/${this.number}/${this.edition}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}

export class SurahByEditionsRequest {
  readonly editions: string[];
  readonly options: SectionOptions;

  constructor(readonly number: number, editions: string[], options: SectionOptions = new SectionOptions()) {
    if (editions.length === 0) {
      throw new Error("At least one edition is required.");
    }

    this.editions = [...editions];
    this.options = options;
  }

  path(): string {
    return `/surah/${this.number}/editions/${this.editions.join(",")}`;
  }

  toQuery(): QueryParams {
    return this.options.toQuery();
  }

  toHeaders(): Record<string, string> {
    return this.options.toHeaders();
  }
}
