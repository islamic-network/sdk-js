export class PrayerTimesTune {
  readonly imsak: number;
  readonly fajr: number;
  readonly sunrise: number;
  readonly dhuhr: number;
  readonly asr: number;
  readonly maghrib: number;
  readonly sunset: number;
  readonly isha: number;
  readonly midnight: number;

  constructor(params: {
    imsak: number;
    fajr: number;
    sunrise: number;
    dhuhr: number;
    asr: number;
    maghrib: number;
    sunset: number;
    isha: number;
    midnight: number;
  }) {
    this.imsak = params.imsak;
    this.fajr = params.fajr;
    this.sunrise = params.sunrise;
    this.dhuhr = params.dhuhr;
    this.asr = params.asr;
    this.maghrib = params.maghrib;
    this.sunset = params.sunset;
    this.isha = params.isha;
    this.midnight = params.midnight;
  }

  toString(): string {
    return [
      this.imsak,
      this.fajr,
      this.sunrise,
      this.dhuhr,
      this.asr,
      this.maghrib,
      this.sunset,
      this.isha,
      this.midnight
    ].join(",");
  }
}
