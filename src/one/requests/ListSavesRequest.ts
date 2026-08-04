import type { QueryParams } from "../../http/types";
import type { OneApp, SaveTypesByApp } from "../types";

export class ListSavesRequest<A extends OneApp = OneApp> {
  /**
   * @param app  The app whose saves to list.
   * @param type Optional filter to a single save type of that app.
   */
  constructor(readonly app: A, readonly type?: SaveTypesByApp[A]) {}

  path(): string {
    return `/${this.app}/saves`;
  }

  toQuery(): QueryParams {
    return this.type ? { type: this.type } : {};
  }
}
