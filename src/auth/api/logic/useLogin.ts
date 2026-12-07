// src/pages/Login/useLogin.ts
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../authService';
import type { LoginRequest } from '../../types/index';

export const useLogin = () => {
    const [formData, setFormData] = useState<LoginRequest>({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleChange = (field: keyof LoginRequest, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await loginUser(formData);
            localStorage.setItem('token', response.token);
            navigate('/inventory');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return {
        formData,
        loading,
        error,
        handleLogin,
        handleChange
    };
};