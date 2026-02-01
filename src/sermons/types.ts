export interface SermonDatePart {
  name: string;
  shortname: string;
  number: string;
}

export interface SermonDate {
  iso8601: string;
  month: SermonDatePart;
  day: SermonDatePart;
  year: string;
}

export interface SermonEdition {
  language: string;
  format: string;
  url: string;
}

export interface Sermon {
  title: string;
  date: SermonDate;
  type: string;
  source: string;
  editions: SermonEdition[];
}

export interface MonthSermons {
  sermons: Sermon[];
  month: SermonDatePart;
}

export interface SermonSource {
  name: string;
  handle: string;
  years: number[];
}

export interface SermonLanguage {
  code: string;
  name: string;
}
