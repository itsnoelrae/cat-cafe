import { useEffect, useState } from "react";
import "../index.css";
import { NumberInput, Select, TextInput } from "../../prime/input";
import { ThemeProvider, THEMES, type ThemeName } from "../themes";
import Button from "../../prime/button";
import { createRoot } from "react-dom/client";
import { type TwitchAuth } from "../../auth/types";
import { type BroadcasterSettings } from "../../auth/broadcaster";

async function handleSave(
  authData: TwitchAuth,
  broadcaster: BroadcasterSettings,
) {
  fetch("https://localhost:8080/api/save-config", {
    method: "POST",
    headers: { Authorization: `Bearer ${authData.token}` },
    body: JSON.stringify(broadcaster),
  });
}

export default function ConfigView() {
  const [cafeName, setCafeName] = useState("Cafe");
  const [theme, setTheme] = useState("winter");
  const [drinkPrice, setDrinkPrice] = useState(50);
  const [toyPrice, setToyPrice] = useState(200);
  const [authData, setAuthData] = useState<TwitchAuth | null>(null);

  useEffect(() => {
    if (Twitch.ext && window.location.ancestorOrigins?.length > 0) {
      Twitch.ext.onAuthorized((auth: any) => setAuthData(auth));
    } else {
      setAuthData({
        channelId: "12345678",
        clientId: "123",
        token: "token",
        userId: "mock_viewer",
      });
    }
  }, []);
  if (!authData) return <div style={{ color: "white" }}>Loading Panel...</div>;

  const broadcaster: BroadcasterSettings = {
    id: authData.userId,
    cafeName: cafeName,
    itemIds: [],
    baseDrinkPrice: drinkPrice,
    baseToyPrice: toyPrice,
    animalIds: [],
  };

  return (
    <ThemeProvider theme={theme as ThemeName}>
      <div className="h-125 flex flex-col items-start gap-4 bg-gray-100 p-4">
        <span className="font-semibold text-2xl">Open your own cafe!</span>

        <TextInput name="cafe-name" value={cafeName} onChange={setCafeName} />

        <Select
          name="theme"
          options={Object.keys(THEMES)}
          onChange={setTheme}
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
          onClick={() => handleSave(authData, broadcaster)}
        >
          Save
        </Button>
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<ConfigView />);
