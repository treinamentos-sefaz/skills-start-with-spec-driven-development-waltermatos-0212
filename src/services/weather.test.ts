import { afterEach, describe, expect, it, vi } from "vitest";
import type { Location } from "../types/weather";
import { fetchWeather, searchLocations } from "./weather";

afterEach(() => vi.restoreAllMocks());

const location: Location = {
  id: 1,
  name: "São Paulo",
  latitude: -23.55,
  longitude: -46.63,
  country: "Brasil",
  country_code: "BR",
  admin1: "São Paulo",
};

describe("searchLocations", () => {
  it("CA1.2: busca até cinco localizações em português", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ results: [location] }), { status: 200 }),
      );

    await expect(searchLocations(" São Paulo ")).resolves.toEqual([location]);

    const url = new URL(fetchMock.mock.calls[0][0] as string);
    expect(url.hostname).toBe("geocoding-api.open-meteo.com");
    expect(url.searchParams.get("name")).toBe("São Paulo");
    expect(url.searchParams.get("count")).toBe("5");
    expect(url.searchParams.get("language")).toBe("pt");
  });

  it("não chama a rede para uma busca vazia", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    await expect(searchLocations("   ")).resolves.toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("CA1.4: informa o status quando a geocodificação falha", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("", { status: 503 }),
    );
    await expect(searchLocations("São Paulo")).rejects.toThrow(/503/);
  });
});

describe("fetchWeather", () => {
  it("CA2.1-CA2.4: solicita o clima atual e a previsão diária de 7 dias", async () => {
    const current = {
      temperature_2m: 24,
      apparent_temperature: 25,
      weather_code: 1,
      wind_speed_10m: 10,
      relative_humidity_2m: 62,
    };
    const daily = {
      time: [
        "2026-12-02",
        "2026-12-03",
        "2026-12-04",
        "2026-12-05",
        "2026-12-06",
        "2026-12-07",
        "2026-12-08",
      ],
      temperature_2m_max: [31, 29, 27, 25, 23, 21, 19],
      temperature_2m_min: [22, 20, 18, 16, 14, 12, 10],
      weather_code: [0, 3, 61, 95, 45, 2, 71],
    };
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ current, daily }), { status: 200 }),
      );

    await expect(fetchWeather(location)).resolves.toEqual({
      location,
      current,
      daily,
    });

    const url = new URL(fetchMock.mock.calls[0][0] as string);
    expect(url.hostname).toBe("api.open-meteo.com");
    expect(url.searchParams.get("current")).toContain("temperature_2m");
    expect(url.searchParams.get("timezone")).toBe("auto");
  });

  it("CA5.1-CA5.3: solicita exatamente sete dias de previsão diária", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          current: {},
          daily: {
            time: ["1", "2", "3", "4", "5", "6", "7"],
            temperature_2m_max: [1, 2, 3, 4, 5, 6, 7],
            temperature_2m_min: [0, 1, 2, 3, 4, 5, 6],
            weather_code: [0, 1, 2, 3, 4, 5, 6],
          },
        }),
        { status: 200 },
      ),
    );

    await fetchWeather(location);

    const url = new URL(fetchMock.mock.calls[0][0] as string);
    expect(url.searchParams.get("forecast_days")).toBe("7");
    expect(url.searchParams.get("daily")).toBe(
      "temperature_2m_max,temperature_2m_min,weather_code",
    );
  });

  it("CA5.1: limita a previsão diária retornada a exatamente sete dias", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          current: {},
          daily: {
            time: ["1", "2", "3", "4", "5", "6", "7", "8"],
            temperature_2m_max: [1, 2, 3, 4, 5, 6, 7, 8],
            temperature_2m_min: [0, 1, 2, 3, 4, 5, 6, 7],
            weather_code: [0, 1, 2, 3, 4, 5, 6, 7],
          },
        }),
        { status: 200 },
      ),
    );

    const weather = await fetchWeather(location);

    expect(weather.daily.time).toHaveLength(7);
    expect(weather.daily.temperature_2m_max).toHaveLength(7);
    expect(weather.daily.temperature_2m_min).toHaveLength(7);
    expect(weather.daily.weather_code).toHaveLength(7);
  });

  it("CA5.1: rejeita previsão diária com menos de sete dias", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          current: {},
          daily: {
            time: ["1", "2"],
            temperature_2m_max: [1, 2],
            temperature_2m_min: [0, 1],
            weather_code: [0, 1],
          },
        }),
        { status: 200 },
      ),
    );

    await expect(fetchWeather(location)).rejects.toThrow(
      /previsão diária incompleta/,
    );
  });

  it("CA2.6: informa o status quando a consulta do clima falha", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("", { status: 500 }),
    );
    await expect(fetchWeather(location)).rejects.toThrow(/500/);
  });
});
