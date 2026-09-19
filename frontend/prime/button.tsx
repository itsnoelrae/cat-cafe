export default function Button({
  onClick,
  variant,
  disabled,
  children,
}: {
  onClick: () => void;
  variant: "primary" | "secondary";
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={
        "px-2 py-1 rounded-md active:shadow-none active:translate-y-px shadow-md" +
        (variant == "primary" && !disabled
          ? " bg-orange-500 text-white hover:cursor-pointer"
          : "") +
        (variant == "secondary" && !disabled
          ? " bg-orange-100 hover:cursor-pointer"
          : "") +
        (disabled ? " bg-gray-200 hover:cursor-not-allowed" : "")
      }
    >
      {children}
    </button>
  );
}
