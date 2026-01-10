import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import Alert from '../components/Alert';
import { Mail, Lock } from 'lucide-react';
import authService from '../services/authService';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email && !password) {
      setError('Please enter both email and password');
      return;
    }
    else if(!email) {
      setError('Please enter your email');
      return;
    }
    else if(!password) {
      setError('Please enter your password');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const result = await authService.login(email, password);
      if (result.success) {
        toast.success('Login successful!');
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
          placeholder="your@gmail.com"
          icon={Mail}
          required
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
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
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/register')}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
