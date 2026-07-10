import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { QuantitySelector } from '@/components/cart/QuantitySelector';
import { AppThemeProvider } from '@/context/ThemeContext';

describe('QuantitySelector Component', () => {
  it('renders the correct quantity', async () => {
    const { getByText } = await render(
      <QuantitySelector quantity={3} onIncrement={jest.fn()} onDecrement={jest.fn()} />,
      { wrapper: AppThemeProvider }
    );
    expect(getByText('3')).toBeTruthy();
  });

  it('calls onIncrement when + is pressed', async () => {
    const onIncrement = jest.fn();
    const { getByText } = await render(
      <QuantitySelector quantity={1} onIncrement={onIncrement} onDecrement={jest.fn()} />,
      { wrapper: AppThemeProvider }
    );
    fireEvent.press(getByText('+'));
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });

  it('calls onDecrement when - is pressed', async () => {
    const onDecrement = jest.fn();
    const { getByText } = await render(
      <QuantitySelector quantity={2} onIncrement={jest.fn()} onDecrement={onDecrement} />,
      { wrapper: AppThemeProvider }
    );
    fireEvent.press(getByText('-'));
    expect(onDecrement).toHaveBeenCalledTimes(1);
  });
});
