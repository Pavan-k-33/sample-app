import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

// Components
import ProductCard from '@view/components/ProductCard';

// Utils
import { getProduct } from '@test/fixtures';

const product = getProduct('tiger-cap');

describe('ProductCard', () => {
  it('shows only the image by default', async () => {
    await render(<ProductCard product={product} onPress={jest.fn()} />);

    expect(screen.queryByText(product.title)).not.toBeOnTheScreen();
  });

  it('shows title and price when showInfo is set', async () => {
    await render(<ProductCard product={product} onPress={jest.fn()} showInfo />);

    expect(screen.getByText(product.title)).toBeOnTheScreen();
    expect(screen.getByText('AED 160')).toBeOnTheScreen();
  });

  it('calls onPress with the product', async () => {
    const onPress = jest.fn();
    await render(<ProductCard product={product} onPress={onPress} />);

    await fireEvent.press(screen.getByLabelText(product.title));

    expect(onPress).toHaveBeenCalledWith(product);
  });
});
