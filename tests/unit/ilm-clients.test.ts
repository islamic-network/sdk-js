import { describe, expect, it } from "vitest";
import {
  EventsClient,
  EventsRequests,
  PeopleClient,
  PeopleRequests,
  PrayClient,
  PrayRequests,
  QuotesClient,
  QuotesRequests,
  StoriesClient,
  StoriesRequests
} from "../../src/index";

/** Builds a stub fetch that records requested URLs and serves a canned JSON body. */
const jsonFetch = (body: unknown) => {
  const seen: string[] = [];

  const fetchStub = async (input: RequestInfo | URL): Promise<Response> => {
    seen.push(String(input));

    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  };

  return { fetchStub, seen };
};

describe("PrayClient", () => {
  it("months returns the envelope from /months", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: [
        {
          number: 1,
          name: { ar: "مُحَرَّم", "ar-Latn": "Muḥarram", en: "Muharram" },
          url: "https://pray.api.islamic.network/v1/calendar/1"
        }
      ]
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = PrayClient.create({ fetch: fetchStub });

    const response = await client.months(new PrayRequests.MonthsRequest());

    expect(seen).toEqual(["https://pray.api.islamic.network/v1/months"]);
    expect(response).toEqual(fixture);
    expect(response.data[0]?.name["ar-Latn"]).toBe("Muḥarram");
  });

  it("search sends q, type and pagination and returns results with matched_in", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      meta: { total: 1, page: 1, limit: 5, pages: 1 },
      data: {
        query: "tasbih",
        total: 1,
        results: [
          {
            type: "salaat",
            matched_in: ["name.ar-Latn", "highlights.en"],
            id: "6a4b9552ad958f840200f576",
            slug: "salat-al-tasbih",
            name: { ar: "صَلَاةُ التَّسْبِيح", "ar-Latn": "Ṣalāt al-Tasbīḥ", en: "The Prayer of Glorification" },
            highlights: { en: ["300 Tasbīḥāt", "4 Rakʿahs", "Voluntary — Nafl"] },
            url: "https://pray.api.islamic.network/v1/salaats/salat-al-tasbih"
          }
        ]
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = PrayClient.create({ fetch: fetchStub });

    const response = await client.search(
      new PrayRequests.SearchRequest("tasbih", new PrayRequests.PaginationOptions({ limit: 5 }), "salaats")
    );

    const url = new URL(seen[0] ?? "");
    expect(url.origin + url.pathname).toBe("https://pray.api.islamic.network/v1/search");
    expect(url.searchParams.get("q")).toBe("tasbih");
    expect(url.searchParams.get("type")).toBe("salaats");
    expect(url.searchParams.get("limit")).toBe("5");
    expect(response).toEqual(fixture);
    expect(response.data.results[0]?.matched_in).toContain("name.ar-Latn");
  });
});

describe("EventsClient", () => {
  it("calendarDay returns the events observed on a Hijri day", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: {
        date: { month: 1, day: 10 },
        month: { number: 1, name: { ar: "مُحَرَّم", "ar-Latn": "Muḥarram", en: "Muharram" } },
        events: [
          {
            slug: "martyrdom-of-husayn",
            title: {
              ar: "اِسْتِشْهَادُ الْإِمَامِ الْحُسَيْنِ فِي كَرْبَلَاء",
              "ar-Latn": "Istishhād al-Imām al-Ḥusayn fī Karbalāʾ",
              en: "The martyrdom of Husayn ibn Ali (may Allah be pleased with him) at Karbala"
            },
            year: { hijri: 61, gregorian: 680 },
            people: [
              {
                slug: "husayn-ibn-ali",
                name: { ar: "الْحُسَيْنُ بْنُ عَلِيٍّ", "ar-Latn": "Ḥusayn ibn ʿAlī", en: "Husayn ibn Ali" },
                url: "https://people.api.islamic.network/v1/people/husayn-ibn-ali"
              }
            ],
            url: "https://events.api.islamic.network/v1/events/martyrdom-of-husayn"
          }
        ],
        links: { day: "https://pray.api.islamic.network/v1/calendar/1/10" }
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = EventsClient.create({ fetch: fetchStub });

    const response = await client.calendarDay(new EventsRequests.CalendarDayRequest(1, 10));

    expect(seen).toEqual(["https://events.api.islamic.network/v1/calendar/1/10"]);
    expect(response).toEqual(fixture);
    expect(response.data.events[0]?.year?.hijri).toBe(61);
  });

  it("personEvents hits the sub-resource with pagination", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      meta: { total: 1, page: 1, limit: 50, pages: 1 },
      data: {
        person: {
          slug: "husayn-ibn-ali",
          name: { ar: "الْحُسَيْنُ بْنُ عَلِيٍّ", "ar-Latn": "Ḥusayn ibn ʿAlī", en: "Husayn ibn Ali" },
          registry: "https://people.api.islamic.network/v1/people/husayn-ibn-ali"
        },
        events: [
          {
            slug: "martyrdom-of-husayn",
            title: {
              ar: "اِسْتِشْهَادُ الْإِمَامِ الْحُسَيْنِ فِي كَرْبَلَاء",
              "ar-Latn": "Istishhād al-Imām al-Ḥusayn fī Karbalāʾ",
              en: "The martyrdom of Husayn ibn Ali (may Allah be pleased with him) at Karbala"
            },
            date: { month: 1, day: 10 },
            year: { hijri: 61, gregorian: 680 },
            url: "https://events.api.islamic.network/v1/events/martyrdom-of-husayn"
          }
        ]
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = EventsClient.create({ fetch: fetchStub });

    const response = await client.personEvents(
      new EventsRequests.PersonEventsRequest("husayn-ibn-ali", new EventsRequests.PaginationOptions({ page: 1 }))
    );

    expect(seen).toEqual(["https://events.api.islamic.network/v1/people/husayn-ibn-ali/events?page=1"]);
    expect(response.meta.total).toBe(1);
    expect(response.data.person.slug).toBe("husayn-ibn-ali");
  });
});

describe("PeopleClient", () => {
  it("people sends the kind filter and pagination", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      meta: { total: 1, page: 1, limit: 1, pages: 1 },
      data: [
        {
          slug: "abdullah-ibn-abbas",
          name: { ar: "عَبْدُ اللَّهِ بْنُ عَبَّاسٍ", "ar-Latn": "ʿAbdullāh ibn ʿAbbās", en: "Abdullah ibn Abbas" },
          honorific: {
            ar: "رضي الله عنهما",
            "ar-Latn": "raḍiyallāhu ʿanhumā",
            en: "may Allah be pleased with them both"
          },
          kind: "companion",
          url: "https://people.api.islamic.network/v1/people/abdullah-ibn-abbas"
        }
      ]
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = PeopleClient.create({ fetch: fetchStub });

    const response = await client.people(
      new PeopleRequests.PeopleRequest("companion", new PeopleRequests.PaginationOptions({ limit: 1 }))
    );

    const url = new URL(seen[0] ?? "");
    expect(url.origin + url.pathname).toBe("https://people.api.islamic.network/v1/people");
    expect(url.searchParams.get("kind")).toBe("companion");
    expect(url.searchParams.get("limit")).toBe("1");
    expect(response).toEqual(fixture);
    expect(response.data[0]?.kind).toBe("companion");
  });

  it("person returns the full record with aggregation blocks", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: {
        id: "0000000000000000000000000",
        slug: "husayn-ibn-ali",
        url: "https://people.api.islamic.network/v1/people/husayn-ibn-ali",
        name: { ar: "الْحُسَيْنُ بْنُ عَلِيٍّ", "ar-Latn": "Ḥusayn ibn ʿAlī", en: "Husayn ibn Ali" },
        honorific: { ar: "رضي الله عنه", "ar-Latn": "raḍiyallāhu ʿanhu", en: "may Allah be pleased with him" },
        kind: "family-of-the-prophet",
        birth: { hijri: 4, gregorian: 626 },
        death: { hijri: 61, gregorian: 680 },
        biography: {
          en: { raw: "Ḥusayn ibn ʿAlī …", html: "<p>Ḥusayn ibn ʿAlī …</p>" }
        },
        quotes: {
          total: 1,
          url: "https://people.api.islamic.network/v1/people/husayn-ibn-ali/quotes",
          preview: [
            {
              id: 91,
              original: { language: "en", text: "Death with dignity is better than a life of humiliation." },
              url: "https://quotes.api.islamic.network/v1/quotes/91"
            }
          ]
        },
        stories: {
          total: 1,
          url: "https://stories.api.islamic.network/v1/stories?person=husayn-ibn-ali",
          preview: [
            {
              slug: "the-master-of-the-youth-of-paradise",
              title: { en: "The Master of the Youth of Paradise" },
              published: "2025-05-21",
              url: "https://stories.api.islamic.network/v1/stories/the-master-of-the-youth-of-paradise"
            }
          ]
        }
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = PeopleClient.create({ fetch: fetchStub });

    const response = await client.person(new PeopleRequests.PersonRequest("husayn-ibn-ali"));

    expect(seen).toEqual(["https://people.api.islamic.network/v1/people/husayn-ibn-ali"]);
    expect(response).toEqual(fixture);
    expect(response.data.quotes?.preview[0]?.original.language).toBe("en");
    expect(response.data.stories?.preview[0]?.published).toBe("2025-05-21");
  });
});

describe("QuotesClient", () => {
  it("quote fetches a single quote by numeric id", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: {
        id: 88,
        url: "https://quotes.api.islamic.network/v1/quotes/88",
        original: { language: "ar", text: "الْعَجْزُ عَنْ دَرْكِ الْإِدْرَاكِ إِدْرَاكٌ" },
        translations: {
          en: { text: "Incapacity to reach comprehension is comprehension.", provenance: "claude-retranslation-from-en" }
        },
        author: {
          slug: "abu-bakr-as-siddiq",
          name: { ar: "أَبُو بَكْرٍ الصِّدِّيق", "ar-Latn": "Abū Bakr al-Ṣiddīq", en: "Abu Bakr as-Siddiq" },
          honorific: { ar: "رَضِيَ اللهُ عَنْهُ", "ar-Latn": "raḍiyallāhu ʿanhu", en: "may Allah be pleased with him" },
          kind: "companion",
          url: "https://people.api.islamic.network/v1/people/abu-bakr-as-siddiq"
        },
        tags: ["knowledge"],
        source: "Abū Bakr as-Ṣiddīq — The Lights of Guidance"
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = QuotesClient.create({ fetch: fetchStub });

    const response = await client.quote(new QuotesRequests.QuoteRequest(88));

    expect(seen).toEqual(["https://quotes.api.islamic.network/v1/quotes/88"]);
    expect(response).toEqual(fixture);
    expect(response.data.translations?.en?.provenance).toBe("claude-retranslation-from-en");
  });

  it("random passes the list filters", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      data: {
        id: 63,
        url: "https://quotes.api.islamic.network/v1/quotes/63",
        original: { language: "en", text: "The calamity of knowledge is forgetfulness." },
        source: "Sufi saying"
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = QuotesClient.create({ fetch: fetchStub });

    const response = await client.random(
      new QuotesRequests.RandomQuoteRequest(new QuotesRequests.QuoteFilterOptions({ lang: "ur" }))
    );

    expect(seen).toEqual(["https://quotes.api.islamic.network/v1/quotes/random?lang=ur"]);
    expect(response.data.author).toBeUndefined();
    expect(response.data.source).toBe("Sufi saying");
  });
});

describe("StoriesClient", () => {
  it("stories sends tag filter and pagination", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      meta: { total: 1, page: 1, limit: 2, pages: 1 },
      data: [
        {
          slug: "one-thing-which-must-never-be-forgotten",
          url: "https://stories.api.islamic.network/v1/stories/one-thing-which-must-never-be-forgotten",
          published: "2025-05-21",
          title: { en: "One Thing Which Must Never Be Forgotten" },
          image: {
            id: "00000000-0000-0000-0000-000000000000",
            url: "https://stories.api.islamic.network/v1/assets/00000000-0000-0000-0000-000000000000"
          },
          tags: ["forgetfulness", "remembrance"],
          source: "Discourses of Rumi ق",
          people: [
            {
              slug: "jalal-ad-din-muhammad-rumi",
              name: {
                ar: "جَلَالُ الدِّين مُحَمَّد الرُّومِي",
                "ar-Latn": "Jalāl al-Dīn Muḥammad Rūmī",
                en: "Jalal ad-Din Muhammad Rumi"
              },
              url: "https://people.api.islamic.network/v1/people/jalal-ad-din-muhammad-rumi"
            }
          ]
        }
      ]
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = StoriesClient.create({ fetch: fetchStub });

    const response = await client.stories(
      new StoriesRequests.StoriesRequest({ tag: "remembrance" }, new StoriesRequests.PaginationOptions({ limit: 2 }))
    );

    const url = new URL(seen[0] ?? "");
    expect(url.origin + url.pathname).toBe("https://stories.api.islamic.network/v1/stories");
    expect(url.searchParams.get("tag")).toBe("remembrance");
    expect(url.searchParams.get("limit")).toBe("2");
    expect(response).toEqual(fixture);
    expect(response.data[0]?.tags).toContain("remembrance");
  });

  it("asset returns binary image data", async () => {
    const bytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    const seen: string[] = [];
    const fetchStub = async (input: RequestInfo | URL): Promise<Response> => {
      seen.push(String(input));

      return new Response(bytes, { status: 200, headers: { "Content-Type": "image/png" } });
    };
    const client = StoriesClient.create({ fetch: fetchStub });

    const image = await client.asset(new StoriesRequests.AssetRequest("00000000-0000-0000-0000-000000000000"));

    expect(seen).toEqual([
      "https://stories.api.islamic.network/v1/assets/00000000-0000-0000-0000-000000000000"
    ]);
    expect(image.contentType).toBe("image/png");
    expect(Array.from(image.body)).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });

  it("search returns story hits with matched_in", async () => {
    const fixture = {
      code: 200,
      status: "OK",
      meta: { total: 1, page: 1, limit: 50, pages: 1 },
      data: {
        query: "forgotten",
        total: 1,
        results: [
          {
            type: "story",
            matched_in: ["title.en", "body.en"],
            slug: "one-thing-which-must-never-be-forgotten",
            title: { en: "One Thing Which Must Never Be Forgotten" },
            published: "2025-05-21",
            url: "https://stories.api.islamic.network/v1/stories/one-thing-which-must-never-be-forgotten"
          }
        ]
      }
    };
    const { fetchStub, seen } = jsonFetch(fixture);
    const client = StoriesClient.create({ fetch: fetchStub });

    const response = await client.search(new StoriesRequests.SearchRequest("forgotten"));

    expect(seen).toEqual(["https://stories.api.islamic.network/v1/search?q=forgotten"]);
    expect(response.data.results[0]?.matched_in).toEqual(["title.en", "body.en"]);
  });
});
