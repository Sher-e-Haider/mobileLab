export const categories = [
  "Mobiles",
  "Accessories",
  "Laptops",
  "Electronics",
] as const;

export type Category =
  (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
};

export const PRODUCTS: Product[] = Array.from(
  { length: 10000 },
  (_, index) => ({
    id: String(index + 1),

    name: `Product ${index + 1}`,

    category:
      categories[index % categories.length]
      ?? "Mobiles",

    price: 500 + (index % 500) * 100,

    stock: index % 100,
  })
);