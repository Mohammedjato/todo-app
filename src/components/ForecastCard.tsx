import { StyleSheet, Text, View } from "react-native";
import { convertTemperature } from "../utils/temperature";

type ForecastCardProps = {
  date: string;
  label?: string;
  icon: string;
  maxTemperature: number;
  minTemperature: number;
  description: string;
  windSpeed: number;
  unit: "C" | "F";
};

// Helper function to return dynamic card styles based on weather condition
const getCardStyle = (description: string) => {
  if (description.includes("Rain")) {
    return styles.rainCard;
  }

  if (description.includes("Snow")) {
    return styles.snowCard;
  }

  if (description.includes("Thunderstorm")) {
    return styles.stormCard;
  }

  return styles.defaultCard;
};

export default function ForecastCard({
  date,
  label,
  icon,
  maxTemperature,
  minTemperature,
  description,
  windSpeed,
  unit,
}: ForecastCardProps) {
  return (
    <View style={[styles.card, getCardStyle(description)]}>
      <Text style={styles.date}>{label || date}</Text>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.temperature}>
        {Math.round(convertTemperature(maxTemperature, unit))}°{unit} /{" "}
        {Math.round(convertTemperature(minTemperature, unit))}°{unit}
      </Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.wind}>Wind: {windSpeed} km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    marginRight: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },
  date: {
    fontWeight: "bold",
    marginBottom: 6,
    fontSize: 16,
  },
  icon: {
    fontSize: 28,
    marginBottom: 6,
  },
  temperature: {
    fontSize: 16,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  wind: {
    fontSize: 13,
    color: "#444",
  },
  defaultCard: {
    backgroundColor: "#f5f5f5",
  },
  rainCard: {
    backgroundColor: "#dbeafe",
  },
  snowCard: {
    backgroundColor: "#e0f2fe",
  },
  stormCard: {
    backgroundColor: "#e9d5ff",
  },
});
