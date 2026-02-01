export class CompanyRequest {
  constructor(readonly id: string) {}

  path(): string {
    return `/companies/${encodeURIComponent(this.id)}`;
  }
}
