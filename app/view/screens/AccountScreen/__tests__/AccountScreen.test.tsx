import { act, fireEvent, screen } from '@testing-library/react-native';

// Core
import { PRODUCTS_PATH } from '@config';
import { fetchCurrentUser } from '@store/slices/userSlice';

// Utils
import { productsResponse, rick } from '@test/fixtures';
import { mockApis } from '@test/apiMocks';
import { mockFetch } from '@test/mockFetch';
import { renderApp } from '@test/render';

const openAccount = async () => {
  const result = await renderApp();
  await fireEvent.press(screen.getByRole('button', { name: /My Account/ }));
  return result;
};

describe('AccountScreen', () => {
  it('shows the logged in user from the Rick and Morty api', async () => {
    mockApis();
    await openAccount();

    expect(await screen.findByText(rick.name)).toBeOnTheScreen();
    expect(screen.getByText('Alive - Human')).toBeOnTheScreen();
    // exact day depends on the timezone of the machine
    expect(screen.getByText(/Member since \d{1,2} November 2017/)).toBeOnTheScreen();
    expect(screen.getByText('#000001')).toBeOnTheScreen();
    expect(screen.getByText(rick.gender)).toBeOnTheScreen();
  });

  it('shows an error and retries', async () => {
    mockFetch([
      { match: PRODUCTS_PATH, body: productsResponse },
      { match: 'rickandmortyapi.com', status: 404 },
    ]);
    await openAccount();

    expect(await screen.findByText('Request failed with status 404')).toBeOnTheScreen();

    mockApis();
    await fireEvent.press(screen.getByText('TRY AGAIN'));

    expect(await screen.findByText(rick.name)).toBeOnTheScreen();
  });

  it('shows a network error message when there is no internet', async () => {
    mockFetch([
      { match: PRODUCTS_PATH, body: productsResponse },
      { match: 'rickandmortyapi.com', error: new TypeError('Network request failed') },
    ]);
    await openAccount();

    expect(await screen.findByText('Please check your internet connection and try again.')).toBeOnTheScreen();
  });

  it('keeps the profile and shows the error when a refresh fails', async () => {
    mockApis();
    const { store } = await openAccount();
    await screen.findByText(rick.name);

    mockFetch([{ match: 'rickandmortyapi.com', error: new TypeError('Network request failed') }]);
    await act(() => store.dispatch(fetchCurrentUser()));

    expect(screen.getByText(rick.name)).toBeOnTheScreen();
    expect(screen.getByText('Please check your internet connection and try again.')).toBeOnTheScreen();
  });
});
