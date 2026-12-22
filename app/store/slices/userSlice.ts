import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Core
import { REQUEST_TIMEOUT, RICK_AND_MORTY_URL } from '@config';
import { characterSchema } from '@services/schemas';

// Types
import { Character } from '@app-types/user';

// No auth in this app, so the "logged in" user is just a fixed character id
export const CURRENT_USER_ID = 1;

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

interface UserState {
  profile: Character | null;
  status: Status;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  status: 'idle',
  error: null,
};

export const fetchCurrentUser = createAsyncThunk<Character, void, { rejectValue: string }>(
  'user/fetchCurrentUser',
  async (_, { rejectWithValue, signal }) => {
    // fetch has no timeout of its own, so abort it after REQUEST_TIMEOUT
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT);
    signal.addEventListener('abort', () => controller.abort());

    try {
      const response = await fetch(`${RICK_AND_MORTY_URL}/character/${CURRENT_USER_ID}`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        return rejectWithValue(`Request failed with status ${response.status}`);
      }

      const user = characterSchema.safeParse(await response.json());
      if (!user.success) {
        return rejectWithValue('We received unexpected data. Please try again later.');
      }
      return user.data;
    } catch {
      if (timedOut) return rejectWithValue('The request timed out. Please try again.');
      return rejectWithValue('Please check your internet connection and try again.');
    } finally {
      clearTimeout(timer);
    }
  },
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message ?? 'Something went wrong';
      });
  },
});

export default userSlice.reducer;
