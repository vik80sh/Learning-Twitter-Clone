// User type (single source of truth)
export interface User {
    id: string;
    username: string;
    email: string;
    name?: string; // Optional as per your definition
    createdAt?: string;
}

// Auth State
export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isInitialized: boolean;
    error: string | null;
}

// Login
export interface LoginCredentials {
    username: string;
    password: string;
}

export interface LoginResponse {
    user: User | null;
}

// Registration
export interface RegistrationData {
    name: string;
    username: string;
    password: string;
    dateOfBirth?: string; // Added dateOfBirth field
}

export interface RegistrationResponse {
    success: boolean;
    message: string;
    user?: User;
}

export interface RegistrationState {
    isLoading: boolean;
    error: string | null;
    success: boolean;
    registeredUser: User | null;
}

// Form validation errors
export interface RegistrationErrors {
    name?: string;
    email?: string;
    username?: string;
    password?: string;
    general?: string;
}