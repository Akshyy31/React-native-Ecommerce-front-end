export interface Product {
  id: number;
  name: string;
  price: string;
  discount_price: string;
  rating: number;
  primary_image: string | null;
}

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}
