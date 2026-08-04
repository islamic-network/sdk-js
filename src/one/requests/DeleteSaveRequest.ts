import type { OneApp, SaveTypesByApp } from "../types";

export class DeleteSaveRequest<A extends OneApp = OneApp> {
  /**
   * @param app  The app the saved item belongs to.
   * @param type The save type within that app.
   * @param ref  The item's reference. Deletion is idempotent.
   */
  constructor(readonly app: A, readonly type: SaveTypesByApp[A], readonly ref: string) {}

  path(): string {
    return `/${this.app}/saves/${this.type}/${this.ref}`;
  }
}
