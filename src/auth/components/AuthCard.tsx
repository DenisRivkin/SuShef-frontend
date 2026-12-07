interface AuthCardProps {
    title: string;
    children: React.ReactNode;
}

export function AuthCard({ title, children} : AuthCardProps) {
    return (
        <div className='login-box'>
            <h1 className='login-title'>{title}</h1>
            <h2 className='login-text'>Welcome back to SuShef</h2>
            <h3 className='login-text'>please enter your credentials</h3>
            {children}
        </div>
    );
}