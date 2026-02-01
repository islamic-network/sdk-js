import { ContentEncoding } from "../enums";

export class AsmaAlHusnaByNumberRequest {
  readonly numbers: number[];
  readonly acceptEncoding?: ContentEncoding | null;

  constructor(numbers: number[], acceptEncoding: ContentEncoding | null = null) {
    if (numbers.length === 0) {
      throw new Error("At least one number is required.");
    }

    for (const value of numbers) {
      if (!Number.isInteger(value) || value < 1 || value > 99) {
        throw new Error("Numbers must be integers between 1 and 99.");
      }
    }

    this.numbers = [...numbers];
    this.acceptEncoding = acceptEncoding;
  }

  path(): string {
    return `/asmaAlHusna/${this.numbers.join(",")}`;
  }

  toHeaders(): Record<string, string> {
    if (!this.acceptEncoding) {
      return {};
    }

    return { "Accept-Encoding": this.acceptEncoding };
  }
}
