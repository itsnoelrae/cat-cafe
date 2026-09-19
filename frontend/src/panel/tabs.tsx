function Tab({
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
        "border border-primary border-t-secondary w-full hover:cursor-pointer" +
        (isCurrentTab ? " bg-primary text-background" : "")
      }
      onClick={onClick}
    >
      {name}
    </span>
  );
}

export default function Tabs({
  tabs,
  currentTab,
  setCurrentTab,
}: {
  tabs: string[];
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}) {
  return (
    <div className="flex justify-around bg-secondary">
      {tabs.map((tab, idx) => (
        <Tab
          key={idx}
          name={tab.charAt(0).toUpperCase() + tab.slice(1)}
          isCurrentTab={currentTab === tab}
          onClick={() => setCurrentTab(tab)}
        />
      ))}
    </div>
  );
}
