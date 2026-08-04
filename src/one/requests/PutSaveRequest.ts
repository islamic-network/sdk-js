import type { OneApp, SavePayload, SaveTypesByApp } from "../types";

export class PutSaveRequest<A extends OneApp = OneApp> {
  /**
   * @param app     The app the saved item belongs to.
   * @param type    The save type within that app.
   * @param ref     The item's reference, e.g. `2:255` or `salat-al-tasbih`.
   *                Refs are registry-constrained to URL-safe characters and
   *                are sent verbatim.
   * @param payload `{ savedAt, note? }` — replaces any existing payload.
   */
  constructor(
    readonly app: A,
    readonly type: SaveTypesByApp[A],
    readonly ref: string,
    readonly payload: SavePayload
  ) {}

  path(): string {
    return `/${this.app}/saves/${this.type}/${this.ref}`;
  }

  body(): SavePayload {
    return this.payload;
  }
}
