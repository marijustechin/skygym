import { loginUser } from '@/features/auth/login/api/login-user';
import { TUser } from '@/features/auth/login/model/login.types';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface UserState {
  user: TUser | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: UserState = {
  user: null,
  status: 'idle',
  error: null,
};

export const userLogin = createAsyncThunk(
  'user/login',
  async ({ username, password }: { username: string; password: string }) => {
    try {
      const response = await loginUser(username, password);
    } catch (error: unknown) {}
  },
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(userLogin.fulfilled, (state) => {});
  },
});

export default userSlice.reducer;
