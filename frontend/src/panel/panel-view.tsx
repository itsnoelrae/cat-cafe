import { useEffect, useState } from "react";

import "../index.css";
import Menu from "./menu";
import Tabs from "./tabs";
import { menuItemByType, menuTypes } from "./menu-items";
import { type TwitchAuth } from "../../auth/types";
import { createRoot } from "react-dom/client";
import { ThemeProvider, type ThemeName } from "../themes";
import { useCafeConfig } from "../twitch-ext-config";

export default function PanelView() {
  const config = useCafeConfig();
  const [cafeName, setCafeName] = useState(config.cafeName);
  const [cafeTheme, setCafeTheme] = useState<ThemeName>(config.cafeName);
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
      setAuthData({
        channelId: "12345678",
        clientId: "123",
        token: "token",
        userId: "mock_viewer",
      });
    }
  }, []);
  if (!authData) return <div style={{ color: "white" }}>Loading Panel...</div>;

  return (
    <ThemeProvider theme={cafeTheme}>
      <div className="relative flex flex-col w-79.5 h-125 bg-background">
        <div className="bg-primary p-2 flex flex-col text-background">
          <span className="font-semibold text-2xl">{cafeName}</span>
          <span>
            {menuTypes[currentTabName as keyof typeof menuTypes]?.subtitle}
          </span>
        </div>
        <Tabs
          tabs={Object.keys(menuTypes)}
          currentTab={currentTabName}
          setCurrentTab={setCurrentTab}
        />
        <Menu
          items={menuItemByType[currentTabName as keyof typeof menuTypes] || []}
        />
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<PanelView />);
