import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Core
import { RICK_AND_MORTY_URL } from '@config';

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
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${RICK_AND_MORTY_URL}/character/${CURRENT_USER_ID}`);
      if (!response.ok) {
        return rejectWithValue(`Request failed with status ${response.status}`);
      }
      return (await response.json()) as Character;
    } catch {
      return rejectWithValue('Please check your internet connection and try again.');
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
