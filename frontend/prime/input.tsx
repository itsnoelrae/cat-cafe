import type React from "react";
import { capitalize } from "../utils";

export function TextInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      className="bg-white border border-orange-400 w-30 p-1 rounded-md"
    />
  );
}

