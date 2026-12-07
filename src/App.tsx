import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './auth/pages/loginPage';
import { SignupPage } from './auth/pages/signupPage';



function  App() {
  return (
  <Routes>
    <Route path="/" element={<Navigate to="/user/login" replace />} />
    <Route path="/user/login" element={<LoginPage />} />
    <Route path="/user/signup" element={<SignupPage />} />

    {/* optional aliases */}
    <Route path ="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />

    <Route path="*" element={<Navigate to="/user/login" replace />} />
  </Routes>
  );
} 

export default App