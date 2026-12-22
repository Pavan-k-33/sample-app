import { Alert } from 'react-native';
import { fireEvent, screen } from '@testing-library/react-native';

// Core
import { PRODUCTS_PATH } from '@config';

// Utils
import { getProduct } from '@test/fixtures';
import { mockApis } from '@test/apiMocks';
import { mockFetch } from '@test/mockFetch';
import { renderApp } from '@test/render';

const red = getProduct('tiger-medium-red');

// expo-image keeps the source as an array
const mainImageUri = () => [screen.getByTestId('product-image').props.source].flat()[0]?.uri;

const openApp = async () => {
  mockApis();
  const result = await renderApp();
  await screen.findByText(red.title);
  return result;
};

describe('ProductDetailsScreen', () => {
  it('shows the default product from the api', async () => {
    await openApp();

    expect(screen.getByText('AED 250')).toBeOnTheScreen();
    expect(screen.getByText(red.description)).toBeOnTheScreen();
    red.highlights.forEach((line) => expect(screen.getByText(line)).toBeOnTheScreen());
    red.sizes.forEach((size) => expect(screen.getByRole('button', { name: size })).toBeOnTheScreen());
  });

  it('shows the related products from relatedProductIds', async () => {
    await openApp();

    expect(screen.getByText('SEE MORE PRODUCTS')).toBeOnTheScreen();
    red.relatedProductIds.forEach((id) => {
      expect(screen.getByLabelText(getProduct(id).title)).toBeOnTheScreen();
    });
  });

  it('asks for a size before the product can be added', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert');
    await openApp();

    await fireEvent.press(screen.getByText('SELECT A SIZE'));

    expect(alertSpy).not.toHaveBeenCalled();
    expect(screen.queryByTestId('bag-count')).not.toBeOnTheScreen();
  });

  it('adds the selected size and color to the bag', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert');
    const { store } = await openApp();

    await fireEvent.press(screen.getByRole('button', { name: 'L' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Black' }));
    await fireEvent.press(screen.getByText('ADD TO BAG'));

    expect(alertSpy).toHaveBeenCalledWith('Added to bag', 'Tiger Medium Red - L, Black', expect.any(Array));
    expect(screen.getByTestId('bag-count')).toHaveTextContent('1');
    expect(store.getState().cart.items[0]).toEqual(
      expect.objectContaining({ productId: red.id, size: 'L', colorName: 'Black' }),
    );
  });

  it('increases the bag count when the same item is added again', async () => {
    jest.spyOn(Alert, 'alert');
    await openApp();

    await fireEvent.press(screen.getByRole('button', { name: 'M' }));
    await fireEvent.press(screen.getByText('ADD TO BAG'));
    await fireEvent.press(screen.getByText('ADD TO BAG'));

    expect(screen.getByTestId('bag-count')).toHaveTextContent('2');
  });

  it('changes the main image when another color is selected', async () => {
    await openApp();
    const green = red.colors.find((c) => c.id === 'green')!;

    expect(mainImageUri()).toBe(red.colors[0].image);
    await fireEvent.press(screen.getByRole('button', { name: 'Green' }));

    expect(mainImageUri()).toBe(green.image);
    expect(screen.getByText('Green', { exact: false })).toBeOnTheScreen();
  });

  it('opens and closes the fullscreen image preview', async () => {
    await openApp();

    await fireEvent.press(screen.getByLabelText('Open image preview'));
    expect(screen.getByLabelText('Close preview')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Close preview'));
    expect(screen.queryByLabelText('Close preview')).not.toBeOnTheScreen();
  });

  it('opens a related product when it is pressed', async () => {
    await openApp();
    const green = getProduct('tiger-medium-green');

    await fireEvent.press(screen.getByLabelText(green.title));

    expect(await screen.findByText(green.title)).toBeOnTheScreen();
    expect(screen.getByText(green.description)).toBeOnTheScreen();
  });

  it('still shows the product from the bundled json when the remote file fails', async () => {
    mockFetch([{ match: PRODUCTS_PATH, status: 500 }]);
    await renderApp();

    expect(await screen.findByText(red.title)).toBeOnTheScreen();
    expect(screen.getByText('AED 250')).toBeOnTheScreen();
    expect(screen.queryByText("We couldn't load this product.")).not.toBeOnTheScreen();
  });
});
