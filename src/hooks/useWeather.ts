import { useEffect, useState } from "react";
import {
    getWeather,
    searchCity as searchCityApi,
} from "../services/weatherApi";
import type { WeatherResponse } from "../types/Weather";

export default function useWeather() {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [forecast, setForecast] = useState<WeatherResponse["daily"] | null>(
    null,
  );

  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationName, setLocationName] = useState("");
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const getData = async () => {
      if (latitude === null || longitude === null) {
        return;
      }

      try {
        const json = await getWeather(latitude, longitude);

        setData(json);
        setForecast(json.daily);
        setLastUpdated(new Date());
        setLoading(false);
      } catch (err) {
        console.log("Error fetching data:", err);
        setError("Unable to load weather data.");
        setLoading(false);
      }
    };

    getData();
  }, [latitude, longitude, refreshKey]);

  const searchCity = async () => {
    if (!city.trim()) {
      setError("Please enter a city.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const json = await searchCityApi(city);

      const location = json.results?.[0];

      if (location) {
        setLocationName(location.name);
        setLatitude(location.latitude);
        setLongitude(location.longitude);
        setCity("");
      } else {
        setError("City not found. Try another city.");
        setLoading(false);
      }
    } catch (err) {
      console.log("Error searching for city:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const refreshWeather = () => {
    if (latitude === null || longitude === null) {
      return;
    }

    setData(null);
    setForecast(null);
    setLoading(true);
    setRefreshKey((key) => key + 1);
  };

  return {
    data,
    forecast,
    loading,
    city,
    locationName,
    error,
    lastUpdated,

    setCity,
    setError,

    searchCity,
    refreshWeather,
  };
}
