import { useEffect, useState } from "react";
import "../index.css";
import { CheckInput, NumberInput, Select, TextInput } from "../../prime/input";
import { ThemeProvider, THEMES, type ThemeName } from "../themes";
import Button from "../../prime/button";
import { createRoot } from "react-dom/client";
import type {
  TwitchAuth,
  BroadcasterSettings,
  DatabaseSettings,
} from "../../auth/types";
import { useCafeConfig } from "../twitch-ext-config";
import { getSettings, saveSettings } from "../api/settings";
import { isCat, type Animal, type Item } from "../../../types";
import { getTestAuth } from "../api/test-auth";
import { getItems } from "../api/items";
import Cat, { generateCat } from "../cat";
import { toast } from "sonner";

const defaultSettings: DatabaseSettings = {
  baseDrinkPrice: 50,
  baseToyPrice: 150,
  disabledItemIds: [],
};

export default function ConfigView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  // Usually it should be useState<ThemeName>, but then passing the setter
  // gets complicated for the Select component.
  const [cafeTheme, setCafeTheme] = useState(config.cafeTheme as string);
  const [items, setItems] = useState<Item[]>([]);
  const [settings, setSettings] = useState<DatabaseSettings>(defaultSettings);
  const [drinkPrice, setDrinkPrice] = useState(settings.baseDrinkPrice);
  const [toyPrice, setToyPrice] = useState(settings.baseToyPrice);
  const [disabledItemIds, setDisabledItemIds] = useState<string[]>(
    settings.disabledItemIds,
  );
  const [cafeAnimals, setAnimals] = useState<Animal[] | undefined>(
    settings.animals,
  );
  const [authData, setAuthData] = useState<TwitchAuth | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCafeName(config.cafeName);
    setCafeTheme(config.cafeTheme);
  }, [config.cafeName, config.cafeTheme]);

  useEffect(() => {
    if (Twitch.ext && window.location.ancestorOrigins?.length > 0) {
      Twitch.ext.onAuthorized((auth: Twitch.ext.Authorized) =>
        setAuthData(auth),
      );
    } else {
      (async () => {
        const testAuth = await getTestAuth("broadcaster");
        setAuthData(testAuth);
      })();
    }
  }, []);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      try {
        const items = await getItems(authData);
        setItems(items);
        const settings = await getSettings(authData);
        if (settings) {
          setSettings(settings);
          setDisabledItemIds(settings.disabledItemIds);
          setDrinkPrice(settings.baseDrinkPrice);
          setToyPrice(settings.baseToyPrice);
        }
        setLoaded(true);
        const animals = [...(settings?.animals ?? [])];
        while (animals.length < 5) {
          const newCat = generateCat(authData.channelId);
          const namedCat = {
            ...newCat,
            price: 0,
            name: `Cat ${animals.length + 1}`,
          };
          animals.push(namedCat);
        }
        setAnimals(animals);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [authData]);

  if (!authData) return <div>Loading...</div>;

  const reset = () => {
    setCafeName(config.cafeName);
    setCafeTheme(config.cafeTheme);
    setDrinkPrice(settings.baseDrinkPrice);
    setToyPrice(settings.baseToyPrice);
    setDisabledItemIds(settings.disabledItemIds);
    toast.info("Settings reset to last save");
  };

  const draftSettings: BroadcasterSettings = {
    id: authData.channelId,
    cafeName: cafeName,
    cafeTheme: cafeTheme as ThemeName,
    baseDrinkPrice: drinkPrice,
    baseToyPrice: toyPrice,
    animals: cafeAnimals,
    disabledItemIds: disabledItemIds,
  };

  return (
    <ThemeProvider theme={cafeTheme as ThemeName}>
      <div className="h-125 flex flex-col items-start gap-4 bg-background p-4">
        <span className="font-semibold text-2xl">Open your own cafe!</span>

        <div className="flex gap-8">
          <div className="flex flex-col gap-2">
            <TextInput
              name="cafe-name"
              value={cafeName}
              onChange={setCafeName}
            />

            <Select
              name="theme"
              value={cafeTheme}
              options={Object.keys(THEMES)}
              onChange={setCafeTheme}
            />
            <NumberInput
              name="Base Drink Price"
              value={drinkPrice}
              onChange={setDrinkPrice}
            />
            <NumberInput
              name="Base Toy Price"
              value={toyPrice}
              onChange={setToyPrice}
            />

            <div className="flex gap-1">
              {cafeAnimals?.map((animal) => (
                <div
                  className="bg-white p-2 w-18 h-30 rounded-md"
                  key={animal.id}
                >
                  {animal.name}
                  {isCat(animal) && <Cat cat={animal} variant="small" />}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-start">
            <span>Menu</span>
            <div className="flex flex-col bg-white border border-accent p-2 rounded-md">
              {items.map((item) => {
                const addPrice = item.type == "drink" ? drinkPrice : toyPrice;
                const checked = !disabledItemIds.includes(item.id);
                return (
                  <div key={item.id} className="grid grid-cols-[3fr_1fr]">
                    <CheckInput
                      name={item.name}
                      checked={checked}
                      onChange={() => {
                        setDisabledItemIds(
                          checked
                            ? [...disabledItemIds, item.id]
                            : disabledItemIds.filter((id) => id != item.id),
                        );
                      }}
                    />
                    <span className={checked ? "" : "text-primary"}>
                      {item.price + (item.name == "water" ? 0 : addPrice)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={reset}>
            Reset
          </Button>
          <Button
            variant="primary"
            disabled={!loaded}
            onClick={() => saveSettings(authData, draftSettings)}
          >
            Save
          </Button>
        </div>
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<ConfigView />);
