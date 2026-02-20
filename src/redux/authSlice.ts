import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from './authType';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeAuth, loginUser, registerUser } from './authThunk';

const initialState: AuthState = {
  token: null,
  user: null,
  isInitializing: true,
  isAuthLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout: state => {
      state.token = null;
      state.user = null;
      state.error = null;
      AsyncStorage.removeItem('access');
      AsyncStorage.removeItem('refresh');
      AsyncStorage.removeItem('user');
    },
  },

  extraReducers: builder => {
    builder

      // LOGIN
      .addCase(loginUser.pending, state => {
        state.isAuthLoading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.access;
        state.user = action.payload.user;
        state.isAuthLoading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        state.error = action.payload as string;
      })
      .addCase(initializeAuth.pending, state => {
        state.isInitializing = true;
      })

      .addCase(initializeAuth.fulfilled, (state, action) => {
        if (action.payload) {
          state.token = action.payload.access;
          state.user = action.payload.user;
        }
        state.isInitializing = false;
      })

      .addCase(initializeAuth.rejected, state => {
        state.isInitializing = false;
      })
      .addCase(registerUser.pending, state => {
        state.isAuthLoading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, state => {
        state.isAuthLoading = false;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.isAuthLoading = false;
        state.error = JSON.stringify(action.payload);
      });
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
