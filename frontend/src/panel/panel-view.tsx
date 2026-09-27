import { useEffect, useState } from "react";

import "../index.css";
import Menu from "./menu";
import Tabs from "./tabs";
import { type TwitchAuth } from "../../auth/types";
import { createRoot } from "react-dom/client";
import { ThemeProvider, type ThemeName } from "../themes";
import { useCafeConfig } from "../twitch-ext-config";
import { getSettings } from "../api/settings";
import type { Item, Animal } from "../types";
import { tabInfoByTab, type TabName } from "./types";
import { getTestAuth } from "../api/test-auth";
import { getItems } from "../api/items";
import { generateCat } from "../config/generate-cat";

export default function PanelView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  const [cafeTheme, setCafeTheme] = useState<ThemeName>(config.cafeName);
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  const [items, setItems] = useState<Item[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [disabledItemIds, setDisabledItemIds] = useState<string[]>([]);
  const [currentTabName, setCurrentTab] = useState<TabName>("drink");
  const [authData, setAuthData] = useState<TwitchAuth | null>(null);

  useEffect(() => {
    setCafeName(config.cafeName);
    setCafeTheme(config.cafeTheme);
  }, [config.cafeName, config.cafeTheme]);

  useEffect(() => {
    if (Twitch?.ext && window.location.ancestorOrigins?.length > 0) {
      Twitch.ext.onAuthorized((auth: any) => setAuthData(auth));
    } else {
      (async () => {
        const testAuth = await getTestAuth("viewer");
        setAuthData(testAuth);
      })();
    }
  }, []);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      const items =
        currentTabName == "adopt" ? animals : await getItems(authData);
      setItems(items);
    })();
  }, [authData, currentTabName]);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      try {
        const settings = await getSettings(authData);
        if (settings) {
          setDisabledItemIds(settings.disabledItemIds);
          setDrinkPrice(settings.baseDrinkPrice);
          setToyPrice(settings.baseToyPrice);
        }
        const animals = [...(settings?.animals ?? [])];
        while (animals.length < 5) {
          const newCat = generateCat(authData.channelId);
          const namedCat = {
            ...newCat,
            price: 0,
            name: `Cat ${animals.length}`,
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

  return (
    <ThemeProvider theme={cafeTheme}>
      <div className="relative flex flex-col w-79.5 h-125 bg-background">
        <div className="bg-primary p-2 flex flex-col text-background">
          <span className="font-semibold text-2xl">{cafeName}</span>
          <span>{tabInfoByTab[currentTabName]?.subtitle}</span>
        </div>
        <Tabs currentTab={currentTabName} setCurrentTab={setCurrentTab} />
        <Menu
          baseDrinkPrice={drinkPrice}
          baseToyPrice={toyPrice}
          items={items.filter(
            (item) =>
              !disabledItemIds.includes(item.id) && item.type == currentTabName,
          )}
        />
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<PanelView />);
