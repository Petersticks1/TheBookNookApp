export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  price: number;
  stock: number;
  isFavorite: boolean;
}

export interface CartItem extends Book {
  quantity: number;
}
