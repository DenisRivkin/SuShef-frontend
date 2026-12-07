import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../authService";
import type { RegisterRequest } from "../../types/index";

export const useRegister = () => {
    const [formData, setFormData] = useState<RegisterRequest>({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const handleChange = (field: keyof RegisterRequest, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            setLoading(false);
            return;
        }
        try {
            const response = await registerUser(formData);
            localStorage.setItem('token', response.token);
            navigate('/inventory');
        }
        catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        }
        finally {
            setLoading(false);
        }
    };

    return {
        formData,
        loading,
        error,
        handleRegister,
        handleChange
    };
}
