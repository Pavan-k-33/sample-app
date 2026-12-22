import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

// Components
import ColorPicker from '@view/components/ColorPicker';

// Utils
import { getProduct } from '@test/fixtures';

const { colors } = getProduct('tiger-medium-red');

describe('ColorPicker', () => {
  it('renders a swatch for every color', async () => {
    await render(<ColorPicker options={colors} selectedId="red" onSelect={jest.fn()} />);

    colors.forEach((color) => {
      expect(screen.getByRole('button', { name: color.name })).toBeOnTheScreen();
    });
  });

  it('shows the name of the selected color', async () => {
    await render(<ColorPicker options={colors} selectedId="black" onSelect={jest.fn()} />);

    expect(screen.getByText('Black', { exact: false })).toBeOnTheScreen();
  });

  it('calls onSelect with the pressed color', async () => {
    const onSelect = jest.fn();
    await render(<ColorPicker options={colors} selectedId="red" onSelect={onSelect} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Green' }));

    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'green' }));
  });
});
