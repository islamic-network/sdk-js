# Changelog

## 1.2.0

### Added

- **Pray observances**: `PrayClient.observances()` and `observance()` with
  `PrayRequests.ObservancesRequest` / `ObservanceRequest`, and the types
  `ObservanceRule`, `Observed`, `MonthObservance`, `ObservanceSummary` and
  `ObservanceDetail`. Observances are blessed days fixed by a weekday rule
  (the first Friday of Rajab); resolve `rule` against your own Hijri calendar.
- `MonthDetail.observances`, and `PraySearchResult.month` (days and
  observances). Search results can now have type `observance`.

## 0.11.0

Breaking: the retired 7x geocoding parameter is replaced.

### Removed

- **`PrayerTimesOptions.x7xApiKey`** and the `x7xapikey` query parameter. The
  7x platform has been decommissioned and the API no longer reads it.

### Added

- **`PrayerTimesOptions.geocodingProvider`** and **`geocodingKey`**, plus the
  `AlAdhanEnums.GeocodingProvider` enum (`here`, `google`). Supply both to have
  address lookups geocoded against your own provider account: the request is
  billed to you rather than to AlAdhan, and the response returns real
  co-ordinates in `meta` instead of masked placeholders. The SDK sends neither
  unless both are set, since the API rejects a provider without a key.

### Migration

```ts
// before
new PrayerTimesOptions({ x7xApiKey: "..." })

// after
new PrayerTimesOptions({
  geocodingProvider: AlAdhanEnums.GeocodingProvider.HERE,
  geocodingKey: "..."
})
```


## 0.10.0

### Added

- OneClient registry: `people/person` (person slugs) and `stories/story`
  (story slugs) save types, matching the one.api registry extension.

## 0.9.0

Additive: the first authenticated client. No existing public symbols were
changed.

### Added

- **`OneClient`** for `one.api.islamic.network` — per-user saves/sync
  across the islamic.network apps. Methods: `saves` (list, optional
  `?type=` filter), `save` (idempotent PUT upsert; envelope `code` 201 on
  create, 200 on update), `unsave` (idempotent DELETE) and `merge` (the
  sign-in sync: POST locally-held saves, server wins, response is the
  authoritative list). Request classes under `OneRequests`
  (`ListSavesRequest`, `PutSaveRequest`, `DeleteSaveRequest`,
  `MergeSavesRequest` — the last enforces the 200-item contract cap);
  types under `OneTypes` with the app/type registry
  (`quran/ayah`, `pray/{salaat,salawaat,adhkaar,dua,day}`,
  `quotes/quote`) paired generically so an invalid app/type combination
  is a compile error.
- **Bearer auth plumbing**: `OneClientOptions.token` takes a raw access
  token or a `TokenProvider` (sync or async) that is resolved before
  every request — back it with an OIDC library to always send a fresh
  token. Calls without a configured token throw before any request is
  sent.
- **`HttpClient.requestJson(method, path, query, headers, body)`** —
  JSON requests beyond GET (bodies are JSON-encoded with
  `Content-Type: application/json`). `getJson` now delegates to it.
  Transport-failure retries are GET-only (a non-GET may already have
  been applied); the single 429 retry still applies to all methods.

### Tests

- 8 unit tests (`one-client`) covering URLs/methods/bodies for all four
  endpoints, per-request async token resolution, the no-token guard, the
  401 envelope surfaced as `ApiException`, and the merge item cap.

## Unreleased

Purely additive: five new clients for the ilm content APIs. No existing
public symbols were changed.

### Added

- **Five typed clients for the ilm content APIs**, one per domain, each
  with the `create()` / `createAsync()` factories, a
  `DEFAULT_BASE_URL` of `https://<domain>.api.islamic.network/v1`, and
  `*Request` classes under the matching `*Requests` namespace:
  - **`PrayClient`** — `months`, `calendarToday` (`?date=DD-MM-YYYY`),
    `calendarMonth`, `calendarDay`, `days`, `salaats`/`salaat`,
    `salawaats`/`salawaat`, `adhkaars`/`adhkaar`, `duas`/`dua`, `search`
    (with the optional `?type=` collection filter).
  - **`EventsClient`** — `events`, `event`, `calendarToday`,
    `calendarMonth`, `calendarDay`, `people`, `personEvents`, `search`.
  - **`PeopleClient`** — `people` (`?kind=` filter), `person`,
    `personEvents`, `personQuotes`, `search`.
  - **`QuotesClient`** — `quotes` (`?author=`, `?tag=`, `?lang=`,
    `?original=` filters via `QuoteFilterOptions`), `quote` (numeric id),
    `random` (same filters), `personQuotes`, `search`.
  - **`StoriesClient`** — `stories` (`?tag=`, `?person=` filters),
    `story`, `tags`, `asset` (binary artwork passthrough), `search`.

- **`IlmTypes`** — the shared response conventions of the ilm APIs:
  `Envelope`, `ListEnvelope`, `Meta`, `Prose`, `ProseMap`,
  `LocalizedText`, `SearchData`, `SearchEnvelope`. Every method returns
  the typed `{ code, status, data }` envelope; list endpoints carry the
  `meta` pagination block.

- **Shared `PaginationOptions`** (`?page=`, `?limit=` — default 50,
  max 200) re-exported by each new domain's `*Requests` namespace.

### Tests

- 31 new unit tests (`ilm-requests`, `ilm-clients`) covering
  `path()`/`toQuery()` on every new request class and one-per-client
  round-trips against a stubbed `fetch` with contract-sample fixtures —
  no network involved.

## 0.2.0

Additive improvements to ergonomics and enrichment. No public symbols
were removed or renamed; one type was widened (see below).

### Added

- **Bare-argument overloads on every `AlQuranClient` method.** Each method
  now accepts either plain arguments or the existing `*Request` class.
  ```ts
  await client.surahByEditions(2, ["quran-uthmani", "en.sahih"]);
  await client.ayahByNumberEdition("2:255", "en.sahih");
  await client.search("mercy");
  ```
  The `*Request` form continues to work unchanged.

- **`AlQuranClient.surahListWithMeta()`** — joins `/surah` with `/meta`
  in one helper and returns each sūrah enriched with `firstPage` (1–604)
  and `firstAyahGlobalNumber` (1–6236). The `/meta` payload is memoised
  on the client instance.

- **`AlQuranClient.searchEnriched(query, options?)`** plus
  `searchBySurahEnriched` and `searchBySurahLanguageEnriched`. Each
  match is enriched with:
  - `arabic`     — the Arabic counterpart fetched from `quran-uthmani`
                  (capped at 50 matches by default; tune via
                  `arabicFetchLimit`).
  - `highlights` — character-offset `[start, end)` ranges of the query
                  inside `text`, computed case-insensitively.

  Opt out with `{ includeArabic: false, computeHighlights: false }`.

- **`createAsync(options?)`** on `AlQuranClient`, `AlAdhanClient`,
  `BoycottIsraeliClient`, `SermonsClient`. Resolves to the same value
  as `create()` today; reserves the slot for future capability-probe
  work so async-scope callers don't have to mix sync + async factories.

- **Stricter response shapes for edition-explicit endpoints** —
  `AyahWithEdition` (and its response wrappers) and
  `QuranSegmentWithEdition` are new types whose `edition` field is
  non-nullable. The base `Ayah` / `QuranSegment` types are unchanged.

- **JSDoc** added to every public method on `AlQuranClient` and to the
  `ApiException` class, with usage examples for the bare-arg form and
  the `instanceof ApiException` catch pattern.

### Changed

- **`AyahByNumberRequest.number`,
  `AyahByNumberEditionRequest.number`,
  `AyahByNumberEditionsRequest.number`** widened from `number` to
  `number | string`. Passing a sūrah-ayah reference like `"2:255"` now
  type-checks at the request boundary. Runtime behaviour is unchanged —
  existing numeric callers continue to work — but consumers that read
  `req.number` directly may need to narrow the type.

### Tests

- 18 new unit tests covering bare-arg routing, `string | number` ayah
  refs, `createAsync`, `surahListWithMeta`, `searchEnriched`, and the
  `highlightRanges` helper.
- All 79 tests (21 files) pass against the live API.
