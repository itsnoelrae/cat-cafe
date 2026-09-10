import { MdArrowBack } from "react-icons/md";

import type { MenuItem } from "./types";

export default function Dialog({
  isOpen,
  onBack,
  title,
  children,
}: {
  isOpen: boolean;
  onBack: () => void;
  item: MenuItem;
  title: string;
  children: React.ReactElement;
}) {
  return (
    <div
      className={
        "flex flex-col gap-4 absolute z-10 bg-orange-50 cursor-default top-0 left-px w-80 h-150 overflow-auto" +
        (isOpen ? "" : " hidden")
      }
    >
      <div className="p-2 grid grid-cols-[1fr_auto_1fr]">
        <MdArrowBack
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onBack();
          }}
        />
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}
