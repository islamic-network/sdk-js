export enum PrayerCalculationMethod {
  JAFARI = 0,
  KARACHI = 1,
  ISNA = 2,
  MWL = 3,
  UMM_AL_QURA = 4,
  EGYPT = 5,
  METHOD_6 = 6,
  TEHRAN = 7,
  GULF = 8,
  KUWAIT = 9,
  QATAR = 10,
  SINGAPORE = 11,
  FRANCE = 12,
  DIYANET = 13,
  RUSSIA = 14,
  MOONSIGHTING = 15,
  DUBAI = 16,
  MALAYSIA = 17,
  TUNISIA = 18,
  ALGERIA = 19,
  INDONESIA = 20,
  MOROCCO = 21,
  LISBON = 22,
  JORDAN = 23,
  CUSTOM = 99
}

export enum PrayerShafaq {
  GENERAL = "general",
  AHMER = "ahmer",
  ABYAD = "abyad"
}

export enum PrayerSchool {
  SHAFI = 0,
  HANAFI = 1
}

export enum PrayerMidnightMode {
  STANDARD = 0,
  JAFARI = 1
}

export enum LatitudeAdjustmentMethod {
  MIDDLE_OF_THE_NIGHT = 1,
  ONE_SEVENTH = 2,
  ANGLE_BASED = 3
}

export enum CalendarMethod {
  HJCOSA = "HJCoSA",
  UAQ = "UAQ",
  DIYANET = "DIYANET",
  MATHEMATICAL = "MATHEMATICAL"
}

export enum ContentEncoding {
  GZIP = "gzip",
  ZSTD = "zstd"
}

export enum GeocodingProvider {
  HERE = "here",
  GOOGLE = "google"
}
