import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { QuantitySelector } from '@/components/cart/QuantitySelector';

describe('QuantitySelector Component', () => {
  it('renders the correct quantity', async () => {
    const { getByText } = await render(
      <QuantitySelector quantity={3} onIncrement={jest.fn()} onDecrement={jest.fn()} />
    );
    expect(getByText('3')).toBeTruthy();
  });

  it('calls onIncrement when + is pressed', async () => {
    const onIncrement = jest.fn();
    const { getByText } = await render(
      <QuantitySelector quantity={1} onIncrement={onIncrement} onDecrement={jest.fn()} />
    );
    fireEvent.press(getByText('+'));
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });

  it('calls onDecrement when - is pressed', async () => {
    const onDecrement = jest.fn();
    const { getByText } = await render(
      <QuantitySelector quantity={2} onIncrement={jest.fn()} onDecrement={onDecrement} />
    );
    fireEvent.press(getByText('-'));
    expect(onDecrement).toHaveBeenCalledTimes(1);
  });
});
