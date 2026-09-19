import { useEffect, useState } from "react";
import "../index.css";
import { NumberInput, Select, TextInput } from "../../prime/input";
import { ThemeProvider, THEMES, type ThemeName } from "../themes";
import Button from "../../prime/button";
import { createRoot } from "react-dom/client";
import { type TwitchAuth } from "../../auth/types";
import { type BroadcasterSettings } from "../../auth/broadcaster";
import { useCafeConfig, writeConfig } from "../twitch-ext-config";

async function handleSave(
  authData: TwitchAuth,
  broadcaster: BroadcasterSettings,
) {
  writeConfig({
    cafeName: broadcaster.cafeName,
    cafeTheme: broadcaster.cafeTheme,
  });
  fetch("https://localhost:8080/api/save-config", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${authData.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(broadcaster),
  });
}

export default function ConfigView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  // Usually it should be useState<ThemeName>, but then passing the setter
  // gets complicated for the Select component.
  const [cafeTheme, setCafeTheme] = useState(config.cafeTheme as string);
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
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
        const res = await fetch("https://localhost:8080/api/get-config", {
          headers: {
            Authorization: `Bearer ${authData.token}`,
          },
        });
        if (!res.ok) throw new Error(`get-config failed ${res.status}`);
        const { data } = await res.json();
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

  const broadcaster: BroadcasterSettings = {
    id: authData.userId,
    cafeName: cafeName,
    cafeTheme: cafeTheme as ThemeName,
    itemIds: [],
    baseDrinkPrice: drinkPrice,
    baseToyPrice: toyPrice,
    animalIds: [],
  };

  return (
    <ThemeProvider theme={cafeTheme as ThemeName}>
      <div className="h-125 flex flex-col items-start gap-4 bg-background p-4">
        <span className="font-semibold text-2xl">Open your own cafe!</span>

        <TextInput name="cafe-name" value={cafeName} onChange={setCafeName} />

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
        <Button
          variant="primary"
          disabled={!loaded}
          onClick={() => handleSave(authData, broadcaster)}
        >
          Save
        </Button>
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<ConfigView />);
