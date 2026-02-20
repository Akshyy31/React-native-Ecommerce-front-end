export interface ProductImage {
  id: number;
  image: string;
  is_primary: boolean;
}

export interface Review {
  id: number;
  product: number;
  rating: number;
  comment: string;
  created_at: string;
}

export interface ProductDetail {
  id: number;
  name: string;
  description: string;
  price: string;
  discount_price: string;
  stock_quantity: number;
  category: string;
  seller: number;
  rating: number;
  review_count: number;
  images: ProductImage[];
  reviews: Review[];
  created_at: string;
}
