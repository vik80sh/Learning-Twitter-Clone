import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from '../../store';
import { clearError, loginUser } from '../../store/slices/authSlice';
import { testApi } from '../../api/authApis';

export const Login: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);
    
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const test= async () => {
        try {
            const response = await testApi();
            console.log('API Test successful:', response);
        } catch (error) {
            console.error('API Test failed:', error);
        }
    }
    useEffect(() => {
        test();
    }, []);

    if(isAuthenticated){
        navigate('/');
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(clearError());
        if (!username || !password) {
            return;
        }

        try {
            const result = await dispatch(loginUser({ username, password })).unwrap();
            console.log('Login successful:', result);
            // Navigate to dashboard
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
            // Error is already in state
        }
    };

    const handleClearError = () => {
        dispatch(clearError());
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={isLoading}
                />
            </div>
            <div>
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                />
            </div>
            
            {error && (
                <div className="error">
                    {error}
                    <button type="button" onClick={handleClearError}>
                        Dismiss
                    </button>
                </div>
            )}
            
            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
            </button>
        </form>
    );
};