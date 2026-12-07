// src/pages/Login/LoginPage.tsx
import { Helmet } from 'react-helmet-async';
import { Mail, Lock } from 'lucide-react';
import { useLogin } from '../api/logic/useLogin'; // Import your logic
import backgroundImage from '../../assets/Login-background.jpg';
import "./loginPage.css";
import { AuthCard } from '../components/AuthCard';
import { IconInput } from '../components/IconInput';

export function LoginPage() {
    // Destructure everything we need from our custom hook
    const { formData, loading, error, handleLogin, handleChange } = useLogin();

    return (
       <div className='login-page' style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Helmet>
                <title>Login | SuShef</title>
                <meta name="description" content="Login to access your inventory management dashboard." />
            </Helmet>
            <AuthCard title="Login">
                <form onSubmit={handleLogin}>
                    <IconInput
                        type="email"
                        placeholder='email@SuShef.com'
                        value ={formData.email}
                        onChange={(value) => handleChange('email', value)}
                        Icon={Mail}
                    />
                    <IconInput
                        type="password"
                        placeholder='••••••••'
                        value={formData.password}
                        onChange={(value) => handleChange('password', value)}
                        Icon={Lock}
                    />
                    {error && <div className='error-message'>{error}</div>}
                    <button type="submit" disabled={loading} className='login-button'>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p className='signup-text'>
                    Don't have an account? <a href="/signup" className='signup-link'>Sign up</a>
                </p>
            </AuthCard>
       </div>
    );
}