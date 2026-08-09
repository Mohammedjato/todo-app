import type { CitySearchResponse, WeatherResponse } from "../types/Weather";

export const searchCity = async (city: string): Promise<CitySearchResponse> => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      city,
    )}&count=1`,
  );

  const json = await response.json();

  return json;
};

export const getWeather = async (
  latitude: number,
  longitude: number,
): Promise<WeatherResponse> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code,wind_speed_10m_max&forecast_days=7`,
  );

  const json = await response.json();

  return json;
};
