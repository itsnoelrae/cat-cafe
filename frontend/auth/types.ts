import type { ThemeName } from "../src/themes";
import type { Animal, Cat } from "../src/types";

export interface TwitchAuth {
  channelId: string;
  clientId: string;
  token: string;
  userId: string;
  helixToken?: string;
}

export interface DatabaseSettings {
  baseDrinkPrice: number;
  baseToyPrice: number;
  disabledItemIds: string[];
  animals?: (Animal | Cat)[];
}

export interface BroadcasterSettings extends DatabaseSettings {
  id: string;
  cafeName: string;
  cafeTheme: ThemeName;
  updatedAt?: Date;
}
