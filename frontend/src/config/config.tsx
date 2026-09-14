import { useState } from "react";
import { Select } from "../../prime/input";
import { THEMES } from "../themes";

export default function ConfigView() {
  const [theme, setTheme] = useState("winter");
  return (
    <div className="h-175 flex flex-col gap-4 bg-gray-100 p-4">
      <span className="font-semibold text-2xl">Open your own cafe!</span>

      <Select name="theme" options={Object.keys(THEMES)} onChange={setTheme} />
    </div>
  );
}
