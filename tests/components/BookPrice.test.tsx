import React from 'react';
import { render } from '@testing-library/react-native';
import { BookPrice } from '@/components/common/BookPrice';

describe('BookPrice Component', () => {
  it('renders the price correctly formatted to 2 decimal places', async () => {
    const { getByText } = await render(<BookPrice price={19.9} />);
    expect(getByText('19.90')).toBeTruthy();
    expect(getByText('$')).toBeTruthy();
  });

  it('renders large size when specified', async () => {
    const { getByText } = await render(<BookPrice price={9.99} size="lg" />);
    expect(getByText('9.99')).toBeTruthy();
  });
});
