import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { auth } from '../../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import type { User } from 'firebase/auth';

type AuthState = {
  user: User | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  initialized: false
};

export const registerUser = createAsyncThunk('auth/register', async ({ email, password }: { email: string; password: string }) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  return cred.user;
});

export const loginUser = createAsyncThunk('auth/login', async ({ email, password }: { email: string; password: string }) => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await signOut(auth);
  return null;
});

export const initAuth = createAsyncThunk('auth/init', async (_, { dispatch }) => {
  await new Promise<void>(resolve => {
    onAuthStateChanged(auth, user => {
      dispatch(authSlice.actions.setUser(user));
      resolve();
    });
  });
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload as User | null;
      state.initialized = true;
      state.error = null;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(registerUser.pending, state => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state, action) => { state.user = action.payload; state.loading = false; })
      .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message ?? 'Sikertelen regisztráció'; })
      .addCase(loginUser.pending, state => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => { state.user = action.payload; state.loading = false; })
      .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message ?? 'Sikertelen bejelentkezés'; })
      .addCase(logoutUser.fulfilled, state => { state.user = null; })
      .addCase(initAuth.fulfilled, state => { state.initialized = true; });
  }
});

export default authSlice.reducer;
export const { setUser } = authSlice.actions;
