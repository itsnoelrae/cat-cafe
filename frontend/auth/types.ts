import type { ThemeName } from "../src/themes";

export interface TwitchAuth {
  channelId: string;
  clientId: string;
  token: string;
  userId: string;
  helixToken?: string;
}

export interface BroadcasterSettings {
  id: string;
  cafeName: string;
  cafeTheme: ThemeName;
  baseDrinkPrice: number;
  baseToyPrice: number;
  updatedAt?: Date;
  animalIds: number[];
  disabledItemIds: number[];
}
