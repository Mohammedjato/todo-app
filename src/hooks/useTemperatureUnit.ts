import { useState } from "react";
import { convertTemperature } from "../utils/temperature";

export type TemperatureUnit = "C" | "F";

export default function useTemperatureUnit() {
  const [unit, setUnit] = useState<TemperatureUnit>("C");

  return {
    unit,
    setUnit,
    convertTemperature: (celsius: number) => convertTemperature(celsius, unit),
  };
}
