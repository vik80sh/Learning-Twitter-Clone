import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, LoginCredentials, LoginResponse, User } from '../types';
import { CurrentUserApi, LoginApi, LogoutApi } from '../../api/authApis';
import { api } from '../../api/axios';


// Initial state
const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isInitialized: false,
    error: null,
};

// Async thunk for login
export const loginUser = createAsyncThunk<LoginResponse,LoginCredentials,{ rejectValue: string }>(
    'auth/login',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await LoginApi(credentials.username, credentials.password);
            return response;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || 
                error.message || 
                'Login failed'
            );
        }
    }
);

export const restoreSession = createAsyncThunk<User, void, { rejectValue: string }>(
    'auth/restore-session',
    async (_, { rejectWithValue }) => {
        try {
            return await CurrentUserApi();
        } catch (error: any) {
            return rejectWithValue(error.message || 'Session restore failed');
        }
    }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk<void, void, { rejectValue: string }>(
    'auth/logout',
    async (_, { rejectWithValue }) => {
      try   {
        await LogoutApi();
        return;
      } catch (error: any) {
        return rejectWithValue(
            error.response?.data?.message || 
            error.message || 
            'Logout failed'
        );
      }
    }
);

export const refreshToken = createAsyncThunk<void, void, { rejectValue: string }>(
    'auth/refresh-token',
    async (_, { rejectWithValue }) => {
        try {
            await api.post('/auth/refresh');
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Token refresh failed'
            );
        }
    }
);

// Create slice
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(restoreSession.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(restoreSession.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isInitialized = true;
                state.isAuthenticated = true;
                state.user = action.payload;
                state.error = null;
            })
            .addCase(restoreSession.rejected, (state) => {
                state.isLoading = false;
                state.isInitialized = true;
                state.isAuthenticated = false;
                state.user = null;
            })
            // Login
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = false;
                state.user = null;
                state.error = action.payload || 'Login failed';
            })
            // Logout
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.error = null;
                state.isLoading = false;
            })
            // Check logout
             .addCase(logoutUser.rejected, (state) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.error = null;
            })

            //refresh token
            .addCase(refreshToken.pending, (state) => {
                state.isLoading = true;   
                state.error = null;  
            })
            .addCase(refreshToken.fulfilled, (state) => {
                state.isLoading = false;    
                state.isAuthenticated = true;
                state.error = null;
            })
    },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer;