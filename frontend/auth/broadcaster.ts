export interface BroadcasterSettings {
  id: string;
  cafeName: string;
  itemIds: number[];
  baseDrinkPrice: number;
  baseToyPrice: number;
  joinedAt?: Date;
  animalIds: number[];
}

export interface BroadcasterSettingsJSON {
  id: string;
  cafe_name: string;
  item_ids: number[];
  base_drink_price: number;
  base_toy_price: number;
  joined_at?: Date;
  animal_ids: number[];
}

export function BroadcasterSettingsToJson(
  settings: BroadcasterSettings,
): BroadcasterSettingsJSON {
  return {
    id: settings.id,
    cafe_name: settings.cafeName,
    item_ids: settings.itemIds,
    base_drink_price: settings.baseDrinkPrice,
    base_toy_price: settings.baseToyPrice,
    joined_at: settings.joinedAt,
    animal_ids: settings.animalIds,
  };
}

export function BroadcasterSettingsFromJson(
  settings: BroadcasterSettingsJSON,
): BroadcasterSettings {
  return {
    id: settings.id,
    cafeName: settings.cafe_name,
    itemIds: settings.item_ids,
    baseDrinkPrice: settings.base_drink_price,
    baseToyPrice: settings.base_toy_price,
    joinedAt: settings.joined_at,
    animalIds: settings.animal_ids,
  };
}
