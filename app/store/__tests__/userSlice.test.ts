// Core
import { RICK_AND_MORTY_URL } from '@config';
import { setupStore } from '@store';
import { CURRENT_USER_ID, fetchCurrentUser } from '@store/slices/userSlice';

// Utils
import { rick } from '@test/fixtures';
import { mockFetch } from '@test/mockFetch';

describe('fetchCurrentUser thunk', () => {
  it('starts in idle state', () => {
    expect(setupStore().getState().user).toEqual({ profile: null, status: 'idle', error: null });
  });

  it('loads the character and stores it as the profile', async () => {
    const fetchSpy = mockFetch([{ match: '/character/', body: rick }]);
    const store = setupStore();

    const promise = store.dispatch(fetchCurrentUser());
    expect(store.getState().user.status).toBe('loading');
    await promise;

    expect(fetchSpy).toHaveBeenCalledWith(`${RICK_AND_MORTY_URL}/character/${CURRENT_USER_ID}`);
    expect(store.getState().user).toEqual({ profile: rick, status: 'succeeded', error: null });
  });

  it('saves an error when the api returns a bad status', async () => {
    mockFetch([{ match: '/character/', status: 500 }]);
    const store = setupStore();

    await store.dispatch(fetchCurrentUser());

    expect(store.getState().user).toEqual({
      profile: null,
      status: 'failed',
      error: 'Request failed with status 500',
    });
  });

  it('saves a friendly error when the request fails', async () => {
    mockFetch([{ match: '/character/', error: new TypeError('Network request failed') }]);
    const store = setupStore();

    await store.dispatch(fetchCurrentUser());

    expect(store.getState().user.status).toBe('failed');
    expect(store.getState().user.error).toMatch(/internet connection/);
  });

  it('keeps the old profile while it reloads', async () => {
    mockFetch([{ match: '/character/', body: rick }]);
    const store = setupStore({ user: { profile: rick, status: 'succeeded', error: null } });

    const promise = store.dispatch(fetchCurrentUser());
    expect(store.getState().user.profile).toEqual(rick);
    await promise;
  });
});
