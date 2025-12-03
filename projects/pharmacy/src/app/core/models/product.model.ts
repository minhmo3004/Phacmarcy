export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  description?: string;
  categoryId: string;
  inStock: boolean;
  discount?: number;
}
