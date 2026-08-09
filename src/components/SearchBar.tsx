import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type SearchBarProps = {
  city: string;
  loading: boolean;
  onChangeCity: (text: string) => void;
  onSearch: () => void;
};

export default function SearchBar({
  city,
  loading,
  onChangeCity,
  onSearch,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter a city"
          placeholderTextColor="#888"
          value={city}
          onChangeText={onChangeCity}
          returnKeyType="search"
          onSubmitEditing={() => {
            Keyboard.dismiss();
            onSearch();
          }}
        />

        {city.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => onChangeCity("")}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={[styles.button, loading && styles.disabledButton]}
        onPress={() => {
          Keyboard.dismiss();
          onSearch();
        }}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Searching..." : "🔍 Search"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },

  inputContainer: {
    width: "90%",
    position: "relative",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    paddingRight: 40,
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  clearButton: {
    position: "absolute",
    right: 12,
    top: 12,
  },

  clearButtonText: {
    fontSize: 18,
    color: "#888",
  },

  disabledButton: {
    opacity: 0.5,
  },
});
