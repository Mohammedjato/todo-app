import { StyleSheet, Text, View } from "react-native";

type CurrentWeatherProps = {
  temperature: number;
  feelsLike: number;
  unit: "C" | "F";
  icon: string;
  description: string;
  humidity: number;
  windSpeed: number;
};

export default function CurrentWeather({
  temperature,
  feelsLike,
  unit,
  icon,
  description,
  humidity,
  windSpeed,
}: CurrentWeatherProps) {
  const difference = Math.round(feelsLike - temperature);

  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>

      <Text style={styles.temperature}>
        {temperature}°{unit}
      </Text>

      <Text style={styles.feelsLike}>
        Feels like {feelsLike}°{unit}
      </Text>

      {difference !== 0 && (
        <Text style={styles.difference}>
          Feels {Math.abs(difference)}°{unit}{" "}
          {difference > 0 ? "warmer" : "cooler"}
        </Text>
      )}

      <Text>{description}</Text>

      <Text style={styles.info}>Humidity: {humidity}%</Text>

      <Text style={styles.info}>Wind: {windSpeed} km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "90%",
    alignItems: "center",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#F2F8FF",
    marginBottom: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  container: {
    alignItems: "center",
    marginTop: 10,
  },

  icon: {
    fontSize: 50,
    marginBottom: 10,
  },

  temperature: {
    fontSize: 42,
    fontWeight: "bold",
    marginBottom: 4,
  },

  feelsLike: {
    fontSize: 16,
    color: "#777",
    marginBottom: 8,
  },

  difference: {
    fontSize: 14,
    color: "#777",
    marginBottom: 8,
  },

  info: {
    fontSize: 18,
    marginTop: 8,
  },
});
