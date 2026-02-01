import { SermonType } from "./SermonType";

export class MonthSermonsRequest {
  constructor(
    readonly source: string,
    readonly year: number,
    readonly month: number,
    readonly type: SermonType | null = null
  ) {}

  path(): string {
    const month = String(this.month).padStart(2, "0");
    const base = `/${encodeURIComponent(this.source)}/${this.year}/${month}`;

    if (!this.type) {
      return `${base}.json`;
    }

    return `${base}/${this.type}.json`;
  }
}
