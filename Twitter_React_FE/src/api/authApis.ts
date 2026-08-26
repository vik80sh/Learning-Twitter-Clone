import { api } from "./axios";
interface errorResponse {
    response: any;
    message: string;   
    status: number;
    isNetworkError: boolean;
}

export const LoginApi = async (username:string, password:string) => {
    try{
        const response= await api.post('/auth/login', {username, password});
        return { ...response.data, user: response.data.data };
    } catch (error: unknown) {
         const err = error as errorResponse;
         throw {
            message: err.response?.data?.message || 'Login failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}

export const RegisterApi = async (username:string,  password:string, name:string, dateOfBirth:string | undefined) => {
    try{
        const response= await api.post('/auth/register', {username, password, name, dateOfBirth});  
        return response.data;
    } catch (error: unknown) {
         const err = error as errorResponse;
         throw {
            message: err.response?.data?.message || 'Registration failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}

export const LogoutApi = async () => {
    try{
        const response= await api.post('/auth/logout'); 
        return response.data;    
    }
    catch (error: unknown) {
         const err = error as errorResponse;
         throw {
            message: err.response?.data?.message || 'Logout failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}

export const CurrentUserApi = async () => {
    try {
        const response = await api.get('/auth/me');
        return response.data.data;
    } catch (error: unknown) {
        const err = error as errorResponse;
        throw {
            message: err.response?.data?.message || 'Session restore failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}

export const refreshToken = async () => {
    try {
        await api.post('/auth/refresh');
    } catch (error: unknown) {
        const err = error as errorResponse;
        throw {
            message: err.response?.data?.message || 'Token refresh failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}

export const testApi=async () => {
    try {
        const response = await api.get('/test');

        return response.data;
    } catch (error: unknown) {
        const err = error as errorResponse;
        throw {
            message: err.response?.data?.message || 'Test API failed',
            status: err.response?.status || 500,
            isNetworkError: !err.response
        };
    }
}