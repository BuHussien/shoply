export type Categories = {
  _id: string;
  main: string;
  subs: string[];
};

export type OptionType = {
  name: string;
  values: string[];
};

export type VariantType = {
  combination: Record<string, string>;
  price: string;
  stock: string;
  images: string[];
};
export type ProductFormData = {
  name: string;
  description: string;
  deliveryInDays: string;
  mainCategory: string;
  subCategory: string;
  options: OptionType[];
  variants: VariantType[];
  allImages: string[];
};