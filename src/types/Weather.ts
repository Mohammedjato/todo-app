export type CurrentWeather = {
  temperature_2m: number;
  apparent_temperature: number;
  weather_code: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
};

export type DailyForecast = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
  wind_speed_10m_max: number[];
};

export type WeatherResponse = {
  current: CurrentWeather;
  daily: DailyForecast;
};

export type CitySearchResult = {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
};

export type CitySearchResponse = {
  results?: CitySearchResult[];
};
