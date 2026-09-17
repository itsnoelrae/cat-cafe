import { useEffect, useState } from "react";

import "../index.css";
import Menu from "./menu";
import Tabs from "./tabs";
import { menuItemByType, menuTypes } from "./menu-items";
import { type TwitchAuth } from "../../auth/types";
import { createRoot } from "react-dom/client";

export default function PanelView() {
  const [currentTabName, setCurrentTab] = useState("drink");
  const [authData, setAuthData] = useState<TwitchAuth | null>(null);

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
    <div className="relative flex flex-col w-79.5 h-125 bg-orange-50">
      <div className="bg-orange-100 p-2 flex flex-col">
        <span className="font-semibold text-2xl">Twitch Cat Cafe</span>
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
  );
}

createRoot(document.getElementById("root")!).render(<PanelView />);
