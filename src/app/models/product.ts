export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  material: string;
  image: string;
  shortDescription: string;
  description: string;
  featured?: boolean;
}
