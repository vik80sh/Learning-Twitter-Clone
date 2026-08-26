import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RegisterApi } from '../../api/authApis';
import type { RegistrationData, RegistrationState, User } from '../types';


const initialState: RegistrationState = {
    isLoading: false,
    error: null,
    success: false,
    registeredUser: null,
};

// Async thunk for registration
export const registerUser = createAsyncThunk<
    User, // Return type - the registered user
    RegistrationData, // Argument type
    { rejectValue: string }
>(
    'registration/register',
    async (registrationData, { rejectWithValue }) => {
        try {
            const { name, password, username, dateOfBirth } = registrationData;
            const response = await RegisterApi(username, password, name, dateOfBirth);
            
            if (!response.success) {
                return rejectWithValue(response.message || 'Registration failed');
            }
            
            if (!response.data) {
                return rejectWithValue('No user data received');
            }
            
            return response.data;
        } catch (error: any) {
            return rejectWithValue(
                error.response?.data?.message || 
                error.message || 
                'Registration failed. Please try again.'
            );
        }
    }
);

const registrationSlice = createSlice({
    name: 'registration',
    initialState,
    reducers: {
        resetRegistration: (state) => {
            state.isLoading = false;
            state.error = null;
            state.success = false;
            state.registeredUser = null;
        },
        clearRegistrationError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.success = true;
                state.registeredUser = action.payload;
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.success = false;
                state.error = action.payload || 'Registration failed';
                state.registeredUser = null;
            });
    },
});

export const { resetRegistration, clearRegistrationError } = registrationSlice.actions;
export default registrationSlice.reducer;