import { fireEvent, screen } from '@testing-library/react-native';

// Utils
import { products } from '@test/fixtures';
import { mockApis } from '@test/apiMocks';
import { renderApp } from '@test/render';

const openApp = async () => {
  mockApis();
  await renderApp();
  await screen.findByText('Tiger Medium Red');
};

const search = async (text: string) => {
  const input = screen.getByPlaceholderText('SEARCH');
  await fireEvent.changeText(input, text);
  await fireEvent(input, 'submitEditing');
};

describe('ProductListScreen', () => {
  it('shows only the products of the pressed category', async () => {
    await openApp();

    await fireEvent.press(screen.getByText('WOMEN'));

    expect(await screen.findByRole('header', { name: 'WOMEN' })).toBeOnTheScreen();
    const women = products.filter((p) => p.category === 'women');
    const others = products.filter((p) => p.category !== 'women');
    women.forEach((p) => expect(screen.getByText(p.title)).toBeOnTheScreen());
    others.forEach((p) => expect(screen.queryByText(p.title)).not.toBeOnTheScreen());
  });

  it('shows products whose title matches the search, ignoring case', async () => {
    await openApp();

    await search('cap');

    expect(await screen.findByRole('header', { name: 'Results for "cap"' })).toBeOnTheScreen();
    expect(screen.getByText('Tiger Cap')).toBeOnTheScreen();
    expect(screen.getByText('AED 160')).toBeOnTheScreen();
    expect(screen.queryByText('Tiger Runner Sneakers')).not.toBeOnTheScreen();
  });

  it('does not search for empty text', async () => {
    await openApp();

    await search('   ');

    expect(screen.queryByText(/Results for/)).not.toBeOnTheScreen();
  });

  it('shows an empty state when nothing matches', async () => {
    await openApp();

    await search('jacket');

    expect(await screen.findByText('No products found')).toBeOnTheScreen();
  });

  it('opens the product details from the list', async () => {
    await openApp();
    await fireEvent.press(screen.getByText('ACCESSORIES'));

    await fireEvent.press(await screen.findByLabelText('Tiger Cap'));

    expect(
      await screen.findByText('Cotton baseball cap with an embroidered tiger on the front.'),
    ).toBeOnTheScreen();
  });

  it('goes back to the first product when the logo is pressed', async () => {
    await openApp();
    await fireEvent.press(screen.getByText('KIDS'));
    await screen.findByText('Kids Tiger Tee');

    await fireEvent.press(screen.getByText('LOGO'));

    expect(await screen.findByText('SEE MORE PRODUCTS')).toBeOnTheScreen();
  });

  it('does nothing when the logo is pressed on the first screen', async () => {
    const errorSpy = jest.spyOn(console, 'error');
    await openApp();

    await fireEvent.press(screen.getByText('LOGO'));

    const messages = errorSpy.mock.calls.map(([message]) => String(message));
    expect(messages).not.toContainEqual(expect.stringContaining('POP_TO_TOP'));
    expect(screen.getByText('Tiger Medium Red')).toBeOnTheScreen();
  });

  it('replaces the list when switching category instead of stacking screens', async () => {
    await openApp();
    await fireEvent.press(screen.getByText('WOMEN'));
    await screen.findByRole('header', { name: 'WOMEN' });

    await fireEvent.press(screen.getByText('MEN'));
    await screen.findByRole('header', { name: 'MEN' });
    await search('tiger');
    await screen.findByRole('header', { name: 'Results for "tiger"' });

    // screens below in the stack stay mounted but hidden, so include them
    const lists = screen.queryAllByRole('header', { includeHiddenElements: true });
    expect(lists).toHaveLength(1);
  });
});
