import { AuthCard } from "../components/AuthCard";
import { IconInput } from "../components/IconInput";
import { Helmet } from "react-helmet-async";
import backgroundImage from '../../assets/Login-background.jpg';
import { Mail, Lock } from "lucide-react";
import { useRegister } from "../api/logic/useRegister";


export function SignupPage() {

    const { formData, loading, error, handleRegister, handleChange } = useRegister();

    return (
        <div className='login-page' style={{ backgroundImage: `url(${backgroundImage})` }}>
            <Helmet>
                <title>Sign Up | SuShef</title>
                <meta name="description" content="Create an account to access your inventory management dashboard." />
            </Helmet>
            <AuthCard title="Create Account">
                <form onSubmit={handleRegister}>
                    <IconInput
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(value) => handleChange('email', value)}
                        Icon={Mail}
                    />
                    <IconInput
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(value) => handleChange('password', value)}
                        Icon={Lock}
                    />
                    <IconInput
                        type="password"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={(value) => handleChange('confirmPassword', value)}
                        Icon={Lock}
                    />
                    {error && <div className='error-message'>{error}</div>}
                    <button type="submit" disabled={loading} className='login-button'>
                        {loading ? 'Signing up...' : 'Sign Up'}
                    </button>
                </form>
                <p className='signup-text'>
                    Already have an account? <a href="/login" className='signup-link'>Login</a>
                </p>
            </AuthCard>
        </div>
    );
}