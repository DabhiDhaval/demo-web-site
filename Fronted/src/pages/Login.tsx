import React, { useState } from 'react';
import { Diamond, AlertCircle, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/';
  const successMessage = (location.state as any)?.message || '';

  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate(from, { replace: true });
      } else {
        setError('Invalid email or password');
      }
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please try again.');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col justify-center py-12 px-4">
      <div className="mx-auto w-full max-w-md">
        <div className="flex justify-center mb-4">
          <div className="h-14 w-14 rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] flex items-center justify-center">
            <Diamond className="h-8 w-8 text-[#D4AF37]" />
          </div>
        </div>
        <h2 className="text-center font-serif text-4xl font-semibold tracking-[0.08em] text-white mb-2">
          Sign In
        </h2>
        <p className="text-center text-[#B0B0B0] text-sm uppercase tracking-[0.12em]">Luxury account access</p>
      </div>

      <div className="mt-8 mx-auto w-full max-w-md">
        <div className="luxury-card py-8 px-6 sm:px-8">
          {successMessage && (
            <div className="mb-4 bg-[#1A1A1A] border border-[#2A2A2A] text-[#D4AF37] px-4 py-3 rounded-xl flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {error && (
            <div className="mb-4 bg-[#2A1616] border border-[#4A2A2A] text-red-300 px-4 py-3 rounded-xl relative flex items-center" role="alert">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="luxury-input"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="luxury-input"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex justify-center py-3 px-4 rounded-full text-xs uppercase tracking-[0.12em] font-semibold transition-all ${
                isSubmitting
                  ? 'bg-[#2A2A2A] text-[#777777] cursor-not-allowed'
                  : 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F]'
              }`}
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <p className="text-center text-sm text-[#B0B0B0]">
              Do not have an account?{' '}
              <button
                onClick={() => navigate('/register')}
                className="font-semibold text-[#D4AF37] hover:text-[#F1C40F]"
              >
                Create one
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
