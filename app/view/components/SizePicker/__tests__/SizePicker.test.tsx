import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

// Components
import SizePicker from '@view/components/SizePicker';

describe('SizePicker', () => {
  it('renders every size as a button', async () => {
    await render(<SizePicker sizes={['S', 'M', 'L']} selected={null} onSelect={jest.fn()} />);

    expect(screen.getByText('Available Sizes:')).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('calls onSelect with the pressed size', async () => {
    const onSelect = jest.fn();
    await render(<SizePicker sizes={['S', 'M', 'L']} selected={null} onSelect={onSelect} />);

    await fireEvent.press(screen.getByRole('button', { name: 'M' }));

    expect(onSelect).toHaveBeenCalledWith('M');
  });

  it('marks only the selected size as selected', async () => {
    await render(<SizePicker sizes={['S', 'M', 'L']} selected="L" onSelect={jest.fn()} />);

    expect(screen.getByRole('button', { name: 'L' })).toBeSelected();
    expect(screen.getByRole('button', { name: 'S' })).not.toBeSelected();
  });
});
