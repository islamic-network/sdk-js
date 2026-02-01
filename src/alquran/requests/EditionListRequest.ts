import type { QueryParams } from "../../http/types";
import { ContentEncoding } from "../enums";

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
