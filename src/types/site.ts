export type ProductItem = {
  id: string;
  name: string;
  price?: string;
  description?: string;
  image?: string;
  note?: string;
  category: "main" | "info";
};

export type ProductSection = {
  title: string;
  items: ProductItem[];
};

export type StoreInfo = {
  name: string;
  address: string;
  area: string[];
  openHours: string;
  reservation: {
    isRequired: true;
    lineUrl?: string;
    note: string;
  };
  instagramUrl: string;
  tel?: string;
};
