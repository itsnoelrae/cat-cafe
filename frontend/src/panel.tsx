import { useState } from "react";

import Menu from "./menu";
import Tabs from "./tabs";
import { tabs } from "./items";

export default function PanelView() {
  const [currentTabName, setCurrentTab] = useState("Adopt");
  return (
    <div className="flex flex-col w-80 h-150 bg-orange-50">
      <div className="bg-orange-100 p-2 flex flex-col">
        <span className="font-semibold text-2xl">Twitch Cat Cafe</span>
        <span>{tabs[currentTabName as keyof typeof tabs]?.subtitle}</span>
      </div>
      <Tabs
        tabs={Object.keys(tabs)}
        currentTab={currentTabName}
        setCurrentTab={setCurrentTab}
      />
      <Menu items={tabs[currentTabName as keyof typeof tabs]?.items || []} />
    </div>
  );
}
