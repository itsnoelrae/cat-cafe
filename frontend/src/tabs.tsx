function Tab({
  name,
  isCurrentTab,
  onClick,
}: {
  name: string;
  isCurrentTab: boolean;
  onClick: () => void;
}) {
  console.log(name, isCurrentTab);
  return (
    <span
      className={
        "outline outline-orange-400 w-full hover:cursor-pointer" +
        (isCurrentTab ? " bg-orange-500" : "")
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
    <div className="flex justify-around bg-orange-200">
      {tabs.map((tab) => (
        <Tab
          name={tab.charAt(0).toUpperCase() + tab.slice(1)}
          isCurrentTab={currentTab === tab}
          onClick={() => setCurrentTab(tab)}
        />
      ))}
    </div>
  );
}
