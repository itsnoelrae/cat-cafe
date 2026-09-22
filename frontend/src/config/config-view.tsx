import { useEffect, useState } from "react";
import "../index.css";
import { CheckInput, NumberInput, Select, TextInput } from "../../prime/input";
import { ThemeProvider, THEMES, type ThemeName } from "../themes";
import Button from "../../prime/button";
import { createRoot } from "react-dom/client";
import { type TwitchAuth, type BroadcasterSettings } from "../../auth/types";
import { useCafeConfig } from "../twitch-ext-config";
import {
  getDisabledItems,
  getItems,
  getSettings,
  saveSettings,
} from "../api/settings";
import type { MenuItem } from "../../types";

export default function ConfigView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  // Usually it should be useState<ThemeName>, but then passing the setter
  // gets complicated for the Select component.
  const [cafeTheme, setCafeTheme] = useState(config.cafeTheme as string);
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [disabledItemIds, setDisabledItemIds] = useState<number[]>([]);
  const [authData, setAuthData] = useState<TwitchAuth | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCafeName(config.cafeName);
    setCafeTheme(config.cafeTheme);
  }, [config.cafeName, config.cafeTheme]);

  useEffect(() => {
    if (Twitch.ext && window.location.ancestorOrigins?.length > 0) {
      Twitch.ext.onAuthorized((auth: any) => setAuthData(auth));
    } else {
      setAuthData({
        channelId: "12345678",
        clientId: "123",
        token: "token",
        userId: "mock_viewer",
        helixToken: "helix_token",
      });
    }
  }, []);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      try {
        const items = await getItems(authData);
        setItems(items);
        const disabledIds = await getDisabledItems(authData);
        setDisabledItemIds(disabledIds);
        const data = await getSettings(authData);
        if (data) {
          setDrinkPrice(data.base_drink_price);
          setToyPrice(data.base_toy_price);
        }
        setLoaded(true);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [authData]);

  if (!authData) return <div style={{ color: "white" }}>Loading Panel...</div>;

  const settings: BroadcasterSettings = {
    id: authData.channelId,
    cafeName: cafeName,
    cafeTheme: cafeTheme as ThemeName,
    baseDrinkPrice: drinkPrice,
    baseToyPrice: toyPrice,
    animalIds: [],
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
                    <span className={checked ? "" : "text-secondary"}>
                      {item.base_price + (item.name == "water" ? 0 : addPrice)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <Button
          variant="primary"
          disabled={!loaded}
          onClick={() => saveSettings(authData, settings)}
        >
          Save
        </Button>
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<ConfigView />);
