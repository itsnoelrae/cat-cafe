import { useState } from "react";
import { NumberInput, Select } from "../../prime/input";
import { ThemeProvider, THEMES, type ThemeName } from "../themes";

export default function ConfigView() {
  const [theme, setTheme] = useState("winter");
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  return (
    <ThemeProvider theme={theme as ThemeName}>
      <div className="h-175 flex flex-col gap-4 bg-gray-100 p-4">
        <span className="font-semibold text-2xl">Open your own cafe!</span>

        <Select
          name="theme"
          options={Object.keys(THEMES)}
          onChange={setTheme}
        />
        <NumberInput
          name="Base Drink Price"
          value={drinkPrice}
          onChange={setDrinkPrice}
        />
        <NumberInput
          name="Base Toy Price"
          value={toyPrice}
          onChange={setToyPrice}
        />
      </div>
    </ThemeProvider>
  );
}
