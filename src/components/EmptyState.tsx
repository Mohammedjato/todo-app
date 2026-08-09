import { StyleSheet, Text, View } from "react-native";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🌍</Text>

      <Text style={styles.title}>
        Search for a city
      </Text>

      <Text style={styles.message}>
        Enter a city above to see the current weather
        and 7-day forecast.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 40,
    paddingHorizontal: 20,
  },

  icon: {
    fontSize: 50,
    marginBottom: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  message: {
    fontSize: 16,
    color: "#777",
    textAlign: "center",
  },
});