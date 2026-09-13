export type MenuInfo = {
  subtitle: string;
  confirmation: (name: string) => string;
};

export type MenuItem = {
  key: number;
  type: string;
  name: string;
  img?: string;
  price: number;
  joined?: Date;
  adopted?: Date;
};
