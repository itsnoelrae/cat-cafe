export type TabInfo = {
  subtitle: string;
  confirmation: (name: string) => string;
};

export type MenuItem = {
  id: number;
  name: string;
  type: string;
  base_price: number;
  img?: string;
  joined?: Date;
  adopted?: Date;
};
