import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../../src/redux/slices/cartSlice';
import CheckoutScreen from '../../src/app/checkout';
import { AppThemeProvider } from '../../src/context/ThemeContext';

// Mock Expo Router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    back: jest.fn(),
    push: jest.fn(),
    replace: jest.fn(),
    dismissAll: jest.fn(),
  }),
  Stack: {
    Screen: () => null,
  },
}));

// Mock react-native-iconify
jest.mock('react-native-iconify', () => ({
  Iconify: () => 'Iconify',
}));

// Create a test store with an item in the cart
const createTestStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: {
      cart: {
        items: [
          {
            id: '1',
            title: 'Test Book',
            author: 'Author',
            description: 'Desc',
            image: '',
            category: 'Cat',
            rating: 5,
            reviewCount: 10,
            price: 10.99,
            stock: 5,
            isFavorite: false,
            quantity: 1,
          },
        ],
        totalQuantity: 1,
        totalPrice: 10.99,
      },
    },
  });

describe('Checkout Component', () => {
  it('validates empty fields and shows errors', async () => {
    const store = createTestStore();
    const { getByText, getByPlaceholderText, queryByText } = render(
      <Provider store={store}>
        <AppThemeProvider>
          <CheckoutScreen />
        </AppThemeProvider>
      </Provider>
    );

    // Mock Alert
    jest.spyOn(require('react-native').Alert, 'alert');

    // Submit form without filling fields
    fireEvent.press(getByText('Place Order'));

    // Errors should appear as an alert
    await waitFor(() => {
      expect(require('react-native').Alert.alert).toHaveBeenCalledWith('Missing Fields', 'Please fill in all checkout details.');
    });
  });

  it('handles successful checkout simulation', async () => {
    const store = createTestStore();
    const { getByText, getByPlaceholderText, queryByText } = render(
      <Provider store={store}>
        <AppThemeProvider>
          <CheckoutScreen />
        </AppThemeProvider>
      </Provider>
    );

    jest.useFakeTimers();
    
    // Fill the form
    fireEvent.changeText(getByPlaceholderText('Full Name'), 'John Doe');
    fireEvent.changeText(getByPlaceholderText('Shipping Address'), '123 Test St');
    fireEvent.changeText(getByPlaceholderText('Card Number'), '1234123412341234'); // Added card number since it's required

    // Submit
    fireEvent.press(getByText('Place Order'));

    // Fast forward the initial API timeout
    await act(async () => {
      jest.advanceTimersByTime(1500);
    });

    // Verify success screen
    expect(getByText('Order Confirmed!')).toBeTruthy();

    // Fast forward the navigation timeout to clear open handles
    await act(async () => {
      jest.advanceTimersByTime(3000);
    });

    jest.useRealTimers();
  });
});
