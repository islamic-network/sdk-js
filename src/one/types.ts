/**
 * Types for one.api.islamic.network — authenticated per-user saves/sync
 * across the islamic.network apps.
 *
 * A save is a REFERENCE to content served by an app's own API plus the
 * user's metadata — never a copy of the content. Apps render saves by
 * fetching the referenced items from their content APIs.
 *
 * Responses use the same `{ code, status, data }` envelope as the ilm
 * content APIs. The caller's identity is the Bearer token's `sub` claim;
 * it never appears in URLs, request bodies or responses.
 */

import type { Envelope } from "../ilm/types";

/**
 * The registry: which save types each app owns. Keys are the apps, values
 * the union of valid `type` path segments. Additive — new apps/types are
 * minor SDK bumps.
 */
export interface SaveTypesByApp {
  /** Refs are `{surah}:{ayah}`, e.g. `2:255`. */
  quran: "ayah";
  /** Refs are slugs, e.g. `salat-al-tasbih`; `day` is a starred holy day. */
  pray: "salaat" | "salawaat" | "adhkaar" | "dua" | "day";
  /** Refs are numeric quote ids, e.g. `1234`. */
  quotes: "quote";
  /** Refs are person slugs, e.g. `hasan-al-basri`. */
  people: "person";
  /** Refs are story slugs, e.g. `one-thing-which-must-never-be-forgotten`. */
  stories: "story";
}

export type OneApp = keyof SaveTypesByApp;
export type SaveType = SaveTypesByApp[OneApp];

/**
 * The uniform, strictly-validated payload carried by every save. Unknown
 * fields are rejected by the API with a 400.
 */
export interface SavePayload {
  /** Client-side save time in Unix milliseconds. */
  savedAt: number;
  /** Optional user note, max 2000 characters. */
  note?: string;
}

/** A saved item as returned by the API. Timestamps are ISO-8601 UTC. */
export interface Save {
  app: OneApp;
  type: SaveType;
  ref: string;
  payload: SavePayload;
  createdAt: string;
  updatedAt: string;
}

/** One locally-held save submitted to `POST /{app}/saves/merge`. */
export interface MergeItem<A extends OneApp = OneApp> {
  type: SaveTypesByApp[A];
  ref: string;
  payload: SavePayload;
}

/** The `data` of a successful `DELETE /{app}/saves/{type}/{ref}`. */
export interface DeletedSave {
  app: OneApp;
  type: SaveType;
  ref: string;
  deleted: boolean;
}

/** List and merge responses: your saves for the app, newest first. */
export type SavesResponse = Envelope<Save[]>;

/**
 * A single save, from `PUT /{app}/saves/{type}/{ref}` — `code` is 201 when
 * the save was created, 200 when an existing save's payload was replaced
 * (`createdAt` preserved).
 */
export type SaveResponse = Envelope<Save>;

/** Deletion is idempotent: 200 whether or not the save existed. */
export type DeleteSaveResponse = Envelope<DeletedSave>;
