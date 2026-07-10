/**
 * Base data model for a Book in the application.
 */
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

/**
 * Extension of the Book model used within the Redux Cart slice.
 * Includes the selected quantity.
 */
export interface CartItem extends Book {
  quantity: number;
}
