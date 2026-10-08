import type { TwitchAuth } from "../../auth/types";
import type { Item } from "../../../types";
import { request } from "./request";

export async function getItems(authData: TwitchAuth) {
  const data = await request("api/get-items", authData);
  return data.map(
    (item: any) =>
      ({
        id: item.id,
        name: item.name,
        type: item.type,
        price: item.base_price,
      }) as Item,
  );
}
