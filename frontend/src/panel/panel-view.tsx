import { useEffect, useState } from "react";

import "../index.css";
import Menu from "./menu";
import Tabs from "./tabs";
import { animals, tabTypes } from "./menu-items";
import { type TwitchAuth } from "../../auth/types";
import { createRoot } from "react-dom/client";
import { ThemeProvider, type ThemeName } from "../themes";
import { useCafeConfig } from "../twitch-ext-config";
import { getItems, getSettings, getTestAuth } from "../api/settings";
import type { MenuItem } from "../../types";

export default function PanelView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  const [cafeTheme, setCafeTheme] = useState<ThemeName>(config.cafeName);
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [disabledItemIds, setDisabledItemIds] = useState<number[]>([]);
  const [currentTabName, setCurrentTab] = useState("drink");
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
      try {
        const items =
          currentTabName == "animals" ? animals : await getItems(authData);
        setItems(items);
        const settings = await getSettings(authData);
        if (settings) {
          setDisabledItemIds(settings.disabledItemIds);
          setDrinkPrice(settings.baseDrinkPrice);
          setToyPrice(settings.baseToyPrice);
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, [authData, currentTabName]);

  if (!authData) return <div style={{ color: "white" }}>Loading Panel...</div>;

  return (
    <ThemeProvider theme={cafeTheme}>
      <div className="relative flex flex-col w-79.5 h-125 bg-background">
        <div className="bg-primary p-2 flex flex-col text-background">
          <span className="font-semibold text-2xl">{cafeName}</span>
          <span>
            {tabTypes[currentTabName as keyof typeof tabTypes]?.subtitle}
          </span>
        </div>
        <Tabs
          tabs={Object.keys(tabTypes)}
          currentTab={currentTabName}
          setCurrentTab={setCurrentTab}
        />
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
