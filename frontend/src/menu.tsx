export type MenuItemType = {
  key: number;
  type: string;
  name: string;
  img?: string;
  price: number;
};

function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div
      key={item.key}
      className="border border-orange-500 cursor-pointer rounded-xl w-32 h-38 flex flex-col items-center bg-white"
    >
      <span className="flex-1 flex items-center">{item.name}</span>
      <img src={item.img} alt={item.name} className="w-20 h-20" />
      <span>{item.price}</span>
    </div>
  );
}

export default function Menu({ items }: { items: MenuItemType[] }) {
  return (
    <div className="overflow-auto">
      <div className="border border-orange-500 rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item) => (
          <MenuItem item={item} />
        ))}
      </div>
    </div>
  );
}
