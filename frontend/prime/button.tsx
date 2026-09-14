export default function Button({
  onClick,
  variant,
  children,
}: {
  onClick: () => void;
  variant: "primary" | "secondary";
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "px-2 py-1 rounded-md hover:cursor-pointer active:shadow-none active:translate-y-px shadow-md" +
        (variant == "primary" ? " bg-orange-500 text-white" : "") +
        (variant == "secondary" ? " bg-orange-100" : "")
      }
    >
      {children}
    </button>
  );
}
