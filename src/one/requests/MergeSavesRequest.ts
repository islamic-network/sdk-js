import type { MergeItem, OneApp } from "../types";

export class MergeSavesRequest<A extends OneApp = OneApp> {
  /** The API validates merges all-or-nothing and caps them at 200 items. */
  static readonly MAX_ITEMS = 200;

  /**
   * @param app   The app whose saves are being merged.
   * @param items The locally-held saves. Items the server already holds are
   *              untouched (server wins); unknown items are created. Adopt
   *              the response as the authoritative list.
   */
  constructor(readonly app: A, readonly items: ReadonlyArray<MergeItem<A>>) {
    if (items.length > MergeSavesRequest.MAX_ITEMS) {
      throw new RangeError(
        `A merge accepts at most ${MergeSavesRequest.MAX_ITEMS} items; got ${items.length}.`
      );
    }
  }

  path(): string {
    return `/${this.app}/saves/merge`;
  }

  body(): ReadonlyArray<MergeItem<A>> {
    return this.items;
  }
}
