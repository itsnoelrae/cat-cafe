import { useState } from "react";

import Menu from "./menu";
import Tabs from "./tabs";
import { menuItemByType, menuTypes } from "./menu-items";

window.Twitch.ext.onAuthorized((auth) => {
  console.log("hm", auth.channelId);
});

export default function PanelView() {
  const [currentTabName, setCurrentTab] = useState("drink");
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
