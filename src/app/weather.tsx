import {
  ImageBackground,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CurrentWeather from "../components/CurrentWeather";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import ForecastCard from "../components/ForecastCard";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";
import useTemperatureUnit from "../hooks/useTemperatureUnit";
import useWeather from "../hooks/useWeather";

// Helper function to format ISO date strings, returning "Today" for index 0
const formatDate = (date: string, index: number) => {
  if (index === 0) {
    return "Today";
  }

  return new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

// Helper function to map WMO weather codes to human-readable descriptions
const getWeatherDescription = (code: number) => {
  if (code === 0) return "Clear sky";
  if (code === 1 || code === 2 || code === 3) return "Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain showers";
  if (code >= 85 && code <= 86) return "Snow showers";
  if (code >= 95) return "Thunderstorm";

  return "Unknown";
};

// Helper function to map WMO weather codes to emoji icons
const getWeatherIcon = (code: number) => {
  if (code === 0) return "☀️";
  if (code === 1 || code === 2 || code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";

  return "🌡️";
};

export default function WeatherScreen() {
  const {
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
  } = useWeather();

  const { unit, setUnit, convertTemperature } = useTemperatureUnit();

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1501973801540-537f08ccae7f?auto=format&fit=crop&w=1200&q=80",
      }}
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refreshWeather} />
        }
      >
        <Text style={styles.title}>Weather App</Text>
        <Text style={styles.subtitle}>Check the weather anywhere</Text>

        <SearchBar
          city={city}
          loading={loading}
          onChangeCity={(text) => {
            setCity(text);
            setError("");
          }}
          onSearch={searchCity}
        />

        <Text style={styles.location}>
          {locationName || "Search for a city"}
        </Text>

        {/* Render Logic */}
        {data?.current && (
          <View style={styles.unitToggle}>
            <TouchableOpacity
              style={[
                styles.unitButton,
                unit === "C" && styles.activeUnitButton,
              ]}
              onPress={() => setUnit("C")}
            >
              <Text
                style={[
                  styles.unitButtonText,
                  unit === "C" && styles.activeUnitButtonText,
                ]}
              >
                °C
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.unitButton,
                unit === "F" && styles.activeUnitButton,
              ]}
              onPress={() => setUnit("F")}
            >
              <Text
                style={[
                  styles.unitButtonText,
                  unit === "F" && styles.activeUnitButtonText,
                ]}
              >
                °F
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {error ? (
          <ErrorMessage message={error} />
        ) : loading ? (
          <Loading />
        ) : data?.current ? (
          <>
            <Text style={styles.currentWeatherLabel}>CURRENT WEATHER</Text>
            <CurrentWeather
              temperature={convertTemperature(data.current.temperature_2m)}
              feelsLike={convertTemperature(data.current.apparent_temperature)}
              unit={unit}
              icon={getWeatherIcon(data.current.weather_code)}
              description={getWeatherDescription(data.current.weather_code)}
              humidity={data.current.relative_humidity_2m}
              windSpeed={data.current.wind_speed_10m}
            />

            {lastUpdated && (
              <Text style={styles.lastUpdated}>
                Updated at{" "}
                {lastUpdated.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
            )}

            {forecast && (
              <View style={styles.forecast}>
                <Text style={styles.forecastTitle}>7-Day Forecast</Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.forecastScroll}
                >
                  {forecast.time.map((date: string, index: number) => (
                    <ForecastCard
                      key={date}
                      date={formatDate(date, index)}
                      label={index === 0 ? "Today" : undefined}
                      icon={getWeatherIcon(forecast.weather_code[index])}
                      maxTemperature={forecast.temperature_2m_max[index]}
                      minTemperature={forecast.temperature_2m_min[index]}
                      unit={unit}
                      description={getWeatherDescription(
                        forecast.weather_code[index],
                      )}
                      windSpeed={forecast.wind_speed_10m_max[index]}
                    />
                  ))}
                </ScrollView>
              </View>
            )}
          </>
        ) : (
          <EmptyState />
        )}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    backgroundColor: "#E3F2FD",
  },
  backgroundImage: {
    opacity: 0.7,
  },
  container: {
    alignItems: "center",
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    marginBottom: 20,
    textAlign: "center",
  },
  location: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  lastUpdated: {
    fontSize: 13,
    color: "#777",
    marginTop: 8,
    marginBottom: 10,
  },
  forecast: {
    marginTop: 30,
    width: "90%",
  },
  forecastTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 14,
    alignSelf: "flex-start",
    color: "#1E88E5",
    textShadowColor: "rgba(30, 136, 229, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  currentWeatherLabel: {
    alignSelf: "flex-start",
    width: "90%",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 8,
    color: "#777",
  },
  forecastScroll: {
    paddingBottom: 10,
  },
  unitToggle: {
    flexDirection: "row",
    marginBottom: 15,
  },

  unitButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  activeUnitButton: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },

  unitButtonText: {
    fontSize: 16,
  },

  activeUnitButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
