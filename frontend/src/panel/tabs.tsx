import { ALL_TABS, type TabName } from "./types";

function TabName({
  name,
  isCurrentTab,
  onClick,
}: {
  name: string;
  isCurrentTab: boolean;
  onClick: () => void;
}) {
  return (
    <span
      className={
        "border border-secondary w-full hover:cursor-pointer" +
        (isCurrentTab ? " bg-primary text-background" : "")
      }
      onClick={onClick}
    >
      {name}
    </span>
  );
}

export default function Tabs({
  currentTab,
  setCurrentTab,
}: {
  currentTab: TabName;
  setCurrentTab: (tab: TabName) => void;
}) {
  return (
    <div className="flex justify-around bg-secondary">
      {ALL_TABS.map((tab, idx) => (
        <TabName
          key={idx}
          name={tab.charAt(0).toUpperCase() + tab.slice(1)}
          isCurrentTab={currentTab === tab}
          onClick={() => setCurrentTab(tab)}
        />
      ))}
    </div>
  );
}
