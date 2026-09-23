import { normalize } from "../utils";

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
    <div className="flex gap-2 items-center">
      <label htmlFor={name}>{normalize(name)}:</label>
      <input
        id={name}
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="bg-white border border-accent w-20 px-2 py-1 rounded-md"
      />
    </div>
  );
}

export function TextInput({
  name,
  value,
  variant = "horizontal",
  onChange,
}: {
  name: string;
  value: string;
  variant?: "horizontal" | "vertical";
  onChange: (value: string) => void;
}) {
  return (
    <div
      className={
        "flex" +
        (variant == "vertical"
          ? " flex-col gap-1 items-start"
          : " gap-2 items-center")
      }
    >
      <label htmlFor={name}>{normalize(name)}:</label>
      <input
        id={name}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={
          "bg-white border border-accent px-2 py-1 rounded-md" +
          (variant == "vertical" ? " w-30" : " w-60")
        }
      />
    </div>
  );
}

export function Select({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex gap-2 items-center">
      <label htmlFor={name}>{normalize(name)}:</label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="bg-white border border-accent hover:cursor-pointer h-8"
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

export function CheckInput({
  name,
  checked = false,
  onChange,
}: {
  name: string;
  checked?: boolean;
  onChange: (num: number) => void;
}) {
  return (
    <div className="flex gap-2 items-center">
      <input
        id={name}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="bg-white border border-accent px-2 py-1 rounded-md accent-accent"
      />
      <label htmlFor={name} className={checked ? "" : "text-secondary"}>
        {normalize(name)}
      </label>
    </div>
  );
}
