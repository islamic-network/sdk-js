import { HttpClient } from "../http/http-client";
import type { ClientOptions } from "../http/client-config";
import { AsmaAlHusnaClient } from "./asma-al-husna-client";
import { IslamicCalendarClient } from "./islamic-calendar-client";
import { PrayerTimesClient } from "./prayer-times-client";
import { QiblaClient } from "./qibla-client";

export class AlAdhanClient {
  static readonly DEFAULT_BASE_URL = "https://api.aladhan.com/v1";

  private readonly prayerTimesClient: PrayerTimesClient;
  private readonly islamicCalendarClient: IslamicCalendarClient;
  private readonly qiblaClient: QiblaClient;
  private readonly asmaAlHusnaClient: AsmaAlHusnaClient;

  constructor(private readonly http: HttpClient) {
    this.prayerTimesClient = new PrayerTimesClient(this.http);
    this.islamicCalendarClient = new IslamicCalendarClient(this.http);
    this.qiblaClient = new QiblaClient(this.http);
    this.asmaAlHusnaClient = new AsmaAlHusnaClient(this.http);
  }

  static create(options: ClientOptions = {}): AlAdhanClient {
    const http = new HttpClient({
      baseUrl: options.baseUrl ?? AlAdhanClient.DEFAULT_BASE_URL,
      ...(options.defaultHeaders ? { defaultHeaders: options.defaultHeaders } : {}),
      ...(options.defaultQuery ? { defaultQuery: options.defaultQuery } : {}),
      ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
      ...(options.userAgent ? { userAgent: options.userAgent } : {}),
      ...(options.fetch ? { fetch: options.fetch } : {})
    });

    return new AlAdhanClient(http);
  }

  /**
   * Async equivalent of {@link AlAdhanClient.create}. Today this just
   * resolves to the synchronous result; the async signature reserves
   * the slot for future capability-probe work so callers in async
   * scope don't have to mix sync + async factories.
   */
  static async createAsync(options: ClientOptions = {}): Promise<AlAdhanClient> {
    return AlAdhanClient.create(options);
  }

  prayerTimes(): PrayerTimesClient {
    return this.prayerTimesClient;
  }

  islamicCalendar(): IslamicCalendarClient {
    return this.islamicCalendarClient;
  }

  qibla(): QiblaClient {
    return this.qiblaClient;
  }

  asmaAlHusna(): AsmaAlHusnaClient {
    return this.asmaAlHusnaClient;
  }
}
