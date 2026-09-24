import { MdArrowBack } from "react-icons/md";

export type DialogSize = "full" | "small";

export default function Dialog({
  isOpen,
  onBack,
  size,
  title,
  children,
}: {
  isOpen: boolean;
  onBack: () => void;
  size: DialogSize;
  title: string;
  children: React.ReactElement;
}) {
  return (
    <div
      className={
        "flex flex-col absolute bg-background cursor-default overflow-auto" +
        (size == "small"
          ? " z-20 top-1/2 left-1/2 -translate-1/2 border border-accent rounded-xl w-60 h-30 p-3 gap-2 shadow-xl"
          : "") +
        (size == "full" ? " z-10 top-0 left-0 w-79.5 h-125" : "") +
        (isOpen ? "" : " hidden")
      }
    >
      <div
        className={
          "p-2 grid grid-cols-[1fr_auto_1fr] items-center" +
          (size == "full" ? " bg-primary text-background" : "")
        }
      >
        {size == "full" ? (
          <MdArrowBack
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
          />
        ) : (
          <div></div>
        )}
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}
