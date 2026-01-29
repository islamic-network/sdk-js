import type { QueryParams, QueryValue } from "../http/types";

const normalizeValue = (value: QueryValue): string => {
  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }

  return String(value);
};

export const buildUrl = (baseUrl: string, path: string, query: QueryParams = {}): string => {
  const trimmedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const trimmedPath = path.startsWith("/") ? path : `/${path}`;

  const url = new URL(`${trimmedBase}${trimmedPath}`);
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined) {
      continue;
    }
    url.searchParams.set(key, normalizeValue(value));
  }

  return url.toString();
};
