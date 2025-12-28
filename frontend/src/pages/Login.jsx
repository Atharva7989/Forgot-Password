import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import Alert from '../components/Alert';
import { Mail, Lock } from 'lucide-react';
import authService from '../services/authService';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await authService.login(email, password);
      if (result.success) {
        alert('Login successful!');
      } else {
        setError(result.message || 'Login failed');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Welcome Back
        </h1>

        {error && <Alert type="error" message={error} />}

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={Mail}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={Lock}
          required
        />

        <Button onClick={handleLogin} loading={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>

        <button
          onClick={() => navigate('/forgot-password')}
          className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
};

export default Login;
