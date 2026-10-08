import { useEffect, useState } from "react";

import "../index.css";
import Menu from "./menu";
import Tabs from "./tabs";
import { type TwitchAuth } from "../../auth/types";
import { createRoot } from "react-dom/client";
import { ThemeProvider, type ThemeName } from "../themes";
import { useCafeConfig } from "../twitch-ext-config";
import { getSettings } from "../api/settings";
import type { Item, Animal } from "../../../types";
import { tabInfoByTab, type TabName } from "./types";
import { getTestAuth } from "../api/test-auth";
import { getItems } from "../api/items";
import { AuthContext } from "../authContext";
import { supabase } from "../lib/supabase-client";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";
import { getAnimal, type animalJson } from "../api/animal";

export default function PanelView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  const [cafeTheme, setCafeTheme] = useState<ThemeName>(config.cafeName);
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  const [items, setItems] = useState<Item[]>([]);
  const [cafeAnimals, setCafeAnimals] = useState<Animal[]>([]);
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
        currentTabName == "adopt" ? cafeAnimals : await getItems(authData);
      setItems(items);
    })();
  }, [authData, currentTabName, cafeAnimals]);

  useEffect(() => {
    const channel = supabase
      .channel("placed-animals-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "placed-animals",
          filter: `broadcaster_id=eq.${authData?.channelId}`,
        },
        (payload: RealtimePostgresChangesPayload<animalJson>) => {
          if (!authData) return;
          if (payload.eventType === "DELETE") return;
          (async () => {
            let animal;
            try {
              animal = await getAnimal(authData, payload.new.id);
            } catch {
              await new Promise((r) => setTimeout(r, 300));
              animal = await getAnimal(authData, payload.new.id);
            }
            setCafeAnimals((prev) =>
              [...prev.filter((a) => a.id !== animal.id), animal].filter(
                (a) => a.userId === null,
              ),
            );
          })();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [authData?.channelId]);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      try {
        const settings = await getSettings(authData);
        if (settings) {
          setDisabledItemIds(settings.disabledItemIds);
          setDrinkPrice(settings.baseDrinkPrice);
          setToyPrice(settings.baseToyPrice);
          setCafeAnimals(settings.animals ?? []);
        }
      } catch (err) {
        console.error(err);
      }
    })();
  }, [authData]);

  if (!authData) return <div>Loading...</div>;

  return (
    <AuthContext value={authData}>
      <ThemeProvider theme={cafeTheme}>
        <div className="relative flex flex-col w-79.5 h-125 bg-background transform-gpu">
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
                !disabledItemIds.includes(item.id) &&
                item.type == currentTabName,
            )}
            cafeAnimals={cafeAnimals}
          />
        </div>
      </ThemeProvider>
    </AuthContext>
  );
}

createRoot(document.getElementById("root")!).render(<PanelView />);
