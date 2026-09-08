export type MenuItemType = {
  key: number;
  name: string;
  img?: string;
  price: number;
};

function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div
      key={item.key}
      className="border rounded-xl w-32 h-38 flex flex-col items-center"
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
      <div className="border rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item) => (
          <MenuItem item={item} />
        ))}
      </div>
    </div>
  );
}
