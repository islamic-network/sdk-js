import { SermonType } from "./SermonType";

export class YearSermonsRequest {
  constructor(readonly source: string, readonly year: number, readonly type: SermonType | null = null) {}

  path(): string {
    const base = `/${encodeURIComponent(this.source)}/${this.year}`;

    if (!this.type) {
      return `${base}.json`;
    }

    return `${base}/${this.type}.json`;
  }
}
