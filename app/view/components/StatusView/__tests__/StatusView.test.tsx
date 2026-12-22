import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';

// Components
import StatusView from '@view/components/StatusView';

describe('StatusView', () => {
  it('shows a spinner while loading', async () => {
    await render(<StatusView loading message="hidden while loading" />);

    expect(screen.queryByText('hidden while loading')).not.toBeOnTheScreen();
    expect(screen.getByLabelText('Loading')).toBeOnTheScreen();
  });

  it('shows the message and a retry button', async () => {
    const onRetry = jest.fn();
    await render(<StatusView message="Something went wrong" onRetry={onRetry} />);

    expect(screen.getByText('Something went wrong')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('TRY AGAIN'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('hides the retry button when there is no onRetry', async () => {
    await render(<StatusView message="Not available" />);

    expect(screen.queryByText('TRY AGAIN')).not.toBeOnTheScreen();
  });
});
