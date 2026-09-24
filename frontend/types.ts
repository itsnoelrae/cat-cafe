import type { TabName } from "./src/panel/types";

export type MenuItem = {
  id: number;
  name: string;
  type: TabName;
  base_price: number;
  img?: string;
  joined?: Date;
  adopted?: Date;
};
