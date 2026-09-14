import type React from "react";
import { capitalize } from "../utils";

export function NumberInput({
  name,
  value,
  onChange,
}: {
  name: string;
  value: number;
  onChange: (num: number) => void;
}) {
  return (
    <div className="flex gap-2">
      <label htmlFor={name}>{capitalize(name)}</label>
      <input
        id={name}
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="bg-white w-20"
      />
    </div>
  );
}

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

export function Select({
  name,
  options,
  onChange,
}: {
  name: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex gap-2">
      <label htmlFor={name}>{capitalize(name)}</label>
      <select
        id={name}
        name={name}
        onChange={(event) => onChange(event.target.value)}
        className="bg-white hover:cursor-pointer"
      >
        {options.map((option: string) => (
          <option key={option} value={option} className="cursor-hover">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
