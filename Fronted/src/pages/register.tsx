import React, { useState } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { Diamond, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsSubmitting(true);

    try {
      await axiosInstance.post('/register', { name, email, password });
      navigate('/login', { state: { message: 'Registration successful. Please sign in.' } });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
          Create Account
        </h2>
        <p className="text-center text-[#B0B0B0] text-sm uppercase tracking-[0.12em]">Join Shiv Gems</p>
      </div>

      <div className="mt-8 mx-auto w-full max-w-md">
        <div className="luxury-card py-8 px-6 sm:px-8">
          {error && (
            <div className="mb-4 bg-[#2A1616] border border-[#4A2A2A] text-red-300 px-4 py-3 rounded-xl relative flex items-center" role="alert">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="luxury-input"
              />
            </div>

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
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="luxury-input"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6">
            <p className="text-center text-sm text-[#B0B0B0]">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="font-semibold text-[#D4AF37] hover:text-[#F1C40F]"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
