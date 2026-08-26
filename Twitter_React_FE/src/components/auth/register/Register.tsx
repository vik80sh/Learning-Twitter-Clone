import React, { useState } from 'react';
import './Register.css';
import { useAppDispatch } from '../../../store';
import { registerUser } from '../../../store/slices/registrationSlice';

type RegisterForm = {
    name: string;
    username: string;
    password: string;
    dateOfBirth: string;
};

const initialForm: RegisterForm = {
    name: '',
    username: '',
    password: '',
    dateOfBirth: '',
};

export const Register: React.FC = () => {
    const dispatch = useAppDispatch();
    const [formData, setFormData] = useState<RegisterForm>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!formData.name || !formData.username || !formData.password) {
            setError('Name, username, and password are required.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setSubmitted(false);

        try {
            await dispatch(registerUser(formData)).unwrap();
            setSubmitted(true);
            setFormData(initialForm);
        } catch (registrationError) {
            setError(typeof registrationError === 'string'
                ? registrationError
                : 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="register-page">
            <div className="register-card">
                <div className="register-header">
                    <p className="register-badge">Join Today</p>
                    <h1>Create your account</h1>
                    <p className="register-subtitle">Fill in the minimum details to register.</p>
                </div>

                <form className="register-form" onSubmit={handleSubmit}>
                    <label>
                        <span>Name</span>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        <span>Username</span>
                        <input
                            type="text"
                            name="username"
                            placeholder="Choose a username"
                            value={formData.username}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        <span>Password</span>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        <span>Date of Birth</span>
                        <input
                            type="date"
                            name="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                        />
                    </label>

                    <button type="submit" className="register-button" disabled={isLoading}>
                        {isLoading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                {error && <div className="error">{error}</div>}
                {submitted && (
                    <div className="register-success">
                        Registration successful. You can now log in.
                    </div>
                )}
            </div>
        </section>
    );
};
