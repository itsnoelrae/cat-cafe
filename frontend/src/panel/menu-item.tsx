import { isCat, type MenuItem } from "../../../types";
import type { DialogSize } from "./dialog";
import { normalize } from "../../utils";
import Dialog from "./dialog";
import Cat from "../cat";

export function MenuItemButton({
  item,
  addPrice,
  dialogOptions,
  onClick,
  closeDialog,
  children,
}: {
  item: MenuItem;
  addPrice?: number;
  dialogOptions: { isOpen: boolean; size: DialogSize; title: string };
  onClick: () => void;
  closeDialog: () => void;
  children: React.ReactElement;
}) {
  return (
    <>
      <div
        key={item.id}
        className="border border-accent cursor-pointer rounded-xl w-32 h-38 flex flex-col gap-1 items-center bg-white shadow-md active:shadow-none p-2"
        onClick={onClick}
      >
        <span className="inline-flex shrink-0 h-10 items-center">
          {normalize(item.name)}
        </span>
        {isCat(item) ? (
          <Cat cat={item} variant="small" />
        ) : (
          <img
            src={`${item.type}/${item.name}.png`}
            alt={item.name}
            className="min-h-0"
          />
        )}

        {addPrice != undefined && (
          <span className="text-sm">
            {addPrice == 0 ? "FREE" : item.price + addPrice}
          </span>
        )}
      </div>
      <Dialog
        isOpen={dialogOptions.isOpen}
        onBack={closeDialog}
        size={dialogOptions.size}
        title={dialogOptions.title}
      >
        {children}
      </Dialog>
    </>
  );
}
