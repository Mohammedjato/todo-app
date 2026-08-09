import { StyleSheet, Text } from "react-native";

type ErrorMessageProps = {
  message: string;
};

export default function ErrorMessage({
  message,
}: ErrorMessageProps) {
  return <Text style={styles.error}>{message}</Text>;
}

const styles = StyleSheet.create({
  error: {
    color: "#d9534f",
    fontSize: 16,
    textAlign: "center",
    marginTop: 10,
  },
});