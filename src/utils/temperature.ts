export const convertTemperature = (
  celsius: number,
  unit: "C" | "F"
) => {
  if (unit === "C") {
    return celsius;
  }

  return (celsius * 9) / 5 + 32;
};