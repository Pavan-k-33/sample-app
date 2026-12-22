import { Alert } from 'react-native';
import { fireEvent, screen } from '@testing-library/react-native';

// Core
import { MAX_QUANTITY } from '@store/slices/cartSlice';

// Utils
import { mockApis } from '@test/apiMocks';
import { renderApp } from '@test/render';

const addRedTeeAndOpenBag = async () => {
  mockApis();
  const alertSpy = jest.spyOn(Alert, 'alert');
  const result = await renderApp();
  await screen.findByText('Tiger Medium Red');

  await fireEvent.press(screen.getByRole('button', { name: 'M' }));
  await fireEvent.press(screen.getByText('ADD TO BAG'));
  await fireEvent.press(screen.getByLabelText('Open bag'));
  await screen.findByText('MY BAG');

  return { ...result, alertSpy };
};

describe('BagScreen', () => {
  it('shows an empty bag', async () => {
    mockApis();
    await renderApp();
    await screen.findByText('Tiger Medium Red');

    await fireEvent.press(screen.getByLabelText('Open bag'));

    expect(await screen.findByText('Your bag is empty')).toBeOnTheScreen();
    expect(screen.queryByText('CHECKOUT')).not.toBeOnTheScreen();
  });

  it('lists the added item with size, color and total', async () => {
    await addRedTeeAndOpenBag();

    expect(screen.getByText('Tiger Medium Red')).toBeOnTheScreen();
    expect(screen.getByText('Size: M  |  Color: Red')).toBeOnTheScreen();
    expect(screen.getAllByText('AED 250')).toHaveLength(2); // line price + total
  });

  it('updates quantity and total with + and -', async () => {
    const { store } = await addRedTeeAndOpenBag();

    await fireEvent.press(screen.getByLabelText('Increase quantity'));
    expect(screen.getByText('2')).toBeOnTheScreen();
    expect(screen.getAllByText('AED 500')).toHaveLength(2);

    await fireEvent.press(screen.getByLabelText('Decrease quantity'));
    expect(store.getState().cart.items[0].quantity).toBe(1);
  });

  it('disables - at 1 and + at the max quantity', async () => {
    await addRedTeeAndOpenBag();

    expect(screen.getByLabelText('Decrease quantity')).toBeDisabled();
    expect(screen.getByLabelText('Increase quantity')).toBeEnabled();

    for (let i = 1; i < MAX_QUANTITY; i++) {
      await fireEvent.press(screen.getByLabelText('Increase quantity'));
    }

    expect(screen.getByText(String(MAX_QUANTITY))).toBeOnTheScreen();
    expect(screen.getByLabelText('Increase quantity')).toBeDisabled();
    expect(screen.getByLabelText('Decrease quantity')).toBeEnabled();
  });

  it('removes an item', async () => {
    await addRedTeeAndOpenBag();

    await fireEvent.press(screen.getByLabelText('Remove item'));

    expect(screen.getByText('Your bag is empty')).toBeOnTheScreen();
  });

  it('clears the bag on checkout', async () => {
    const { store, alertSpy } = await addRedTeeAndOpenBag();

    await fireEvent.press(screen.getByText('CHECKOUT'));

    expect(alertSpy).toHaveBeenLastCalledWith('Order placed', 'Thank you for shopping with us!');
    expect(store.getState().cart.items).toHaveLength(0);
    expect(screen.getByText('Your bag is empty')).toBeOnTheScreen();
  });
});
