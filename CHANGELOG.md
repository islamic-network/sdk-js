# Changelog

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
