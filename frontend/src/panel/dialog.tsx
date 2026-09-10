import { MdArrowBack } from "react-icons/md";

import type { MenuItem } from "./types";

export default function Dialog({
  isOpen,
  onBack,
  title,
}: {
  isOpen: boolean;
  onBack: () => void;
  item: MenuItem;
  title: string;
}) {
  return (
    <div
      className={
        "flex flex-col gap-4 absolute z-10 bg-white cursor-default border top-0 left-px w-80 h-150" +
        (isOpen ? "" : " hidden")
      }
    >
      <MdArrowBack
        className="cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}
      />
      {title}
    </div>
  );
}
