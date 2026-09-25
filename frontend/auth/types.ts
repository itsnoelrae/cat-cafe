import type { ThemeName } from "../src/themes";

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
  disabledItemIds: number[];
  animalIds?: number[];
}

export interface BroadcasterSettings extends DatabaseSettings {
  id: string;
  cafeName: string;
  cafeTheme: ThemeName;
  updatedAt?: Date;
}
