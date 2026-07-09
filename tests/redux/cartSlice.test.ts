import cartReducer, { addToCart, removeFromCart, updateQuantity, clearCart } from '@/redux/slices/cartSlice';
import { Book } from '@/types';

describe('cartSlice reducer', () => {
  const initialState = { items: [] };

  const mockBook: Book = {
    id: '1',
    title: 'Test Book',
    author: 'Author',
    description: 'Desc',
    image: '',
    category: 'Fiction',
    rating: 4.5,
    reviewCount: 10,
    price: 15.0,
    stock: 5,
    isFavorite: false,
  };

  it('should handle initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual({ items: [] });
  });

  it('should handle addToCart for new item', () => {
    const actual = cartReducer(initialState, addToCart(mockBook));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0].id).toEqual('1');
    expect(actual.items[0].quantity).toEqual(1);
  });

  it('should handle addToCart for existing item (increment quantity)', () => {
    const stateWithItem = { items: [{ ...mockBook, quantity: 1 }] };
    const actual = cartReducer(stateWithItem, addToCart(mockBook));
    expect(actual.items.length).toEqual(1);
    expect(actual.items[0].quantity).toEqual(2);
  });

  it('should handle removeFromCart', () => {
    const stateWithItem = { items: [{ ...mockBook, quantity: 1 }] };
    const actual = cartReducer(stateWithItem, removeFromCart('1'));
    expect(actual.items.length).toEqual(0);
  });

  it('should handle updateQuantity', () => {
    const stateWithItem = { items: [{ ...mockBook, quantity: 1 }] };
    const actual = cartReducer(stateWithItem, updateQuantity({ id: '1', quantity: 5 }));
    expect(actual.items[0].quantity).toEqual(5);
  });

  it('should handle clearCart', () => {
    const stateWithItem = { items: [{ ...mockBook, quantity: 3 }] };
    const actual = cartReducer(stateWithItem, clearCart());
    expect(actual.items.length).toEqual(0);
  });
});
