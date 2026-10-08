import { toast } from "sonner";
import type { Item } from "../../../types";
import type { TwitchAuth } from "../../auth/types";
import { request } from "./request";

export async function handlePurchase(
  authData: TwitchAuth,
  item: Item,
  animalId: string,
) {
  const id = crypto.randomUUID();
  const toastId = toast.loading("Processing your purchase...");
  try {
    await request("api/bits-transaction", authData, {
      method: "POST",
      body: JSON.stringify({
        id,
        animal_id: animalId,
        item_id: item.id,
        sku: item.name,
        amount: item.price,
        createdAt: new Date(),
      }),
    });
    toast.success("Purchase successful!", { id: toastId });
  } catch (err) {
    const error = err as Error;
    toast.error("Purchase failed", { id: toastId, description: error.message });
  }
}
