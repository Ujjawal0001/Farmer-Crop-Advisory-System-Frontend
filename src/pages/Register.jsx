import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      toast.success('Registration successful! Welcome aboard! 🎉');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" id="register-page">
      {/* Left Panel - Immersive Decorative */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #047857 0%, #059669 30%, #10b981 60%, #0d9488 100%)',
      }}>
        {/* Layered gradient overlays */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 30% 70%, rgba(16, 185, 129, 0.5) 0%, transparent 55%)',
        }} />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 70% 30%, rgba(13, 148, 136, 0.4) 0%, transparent 50%)',
        }} />

        {/* Animated floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[8%] left-[12%] text-7xl opacity-15 animate-float" style={{ animationDuration: '7s' }}>🌱</div>
          <div className="absolute top-[30%] right-[10%] text-6xl opacity-15 animate-float" style={{ animationDelay: '1.5s', animationDuration: '6s' }}>🌿</div>
          <div className="absolute bottom-[20%] left-[25%] text-8xl opacity-10 animate-float" style={{ animationDelay: '2.5s', animationDuration: '8s' }}>🍃</div>
          <div className="absolute bottom-[10%] right-[15%] text-6xl opacity-12 animate-float" style={{ animationDelay: '0.8s', animationDuration: '5.5s' }}>🌾</div>
          <div className="absolute top-[60%] left-[55%] text-5xl opacity-10 animate-float" style={{ animationDelay: '3s', animationDuration: '9s' }}>🪴</div>
          <div className="absolute top-[45%] left-[10%] text-5xl opacity-8 animate-float" style={{ animationDelay: '1s', animationDuration: '7.5s' }}>🌻</div>

          {/* Soft glow orbs */}
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-white/8 rounded-full blur-[100px]" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-emerald-300/10 rounded-full blur-[80px]" />
          <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-teal-400/5 rounded-full blur-[120px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between px-12 xl:px-20 2xl:px-24 py-12 w-full">
          {/* Top - Logo */}
          <Link to="/" className="text-white text-2xl font-bold hover:opacity-80 transition-opacity inline-flex items-center gap-2 w-fit">
            🌿 CropAdvisor
          </Link>

          {/* Center - Hero text */}
          <div className="my-auto">
            <h2 className="text-4xl xl:text-5xl 2xl:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Start Your Smart
              <br />
              <span className="text-emerald-100">Farming Journey</span>
            </h2>
            <p className="text-lg xl:text-xl text-emerald-50/85 max-w-lg leading-relaxed mb-10">
              Join our community of data-driven farmers. Get personalized crop recommendations,
              track soil health, and maximize your harvest potential.
            </p>

            {/* Feature highlights */}
            <div className="space-y-4 mb-10">
              {[
                { icon: '🤖', text: 'AI-powered crop suggestions' },
                { icon: '⛅', text: 'Real-time weather insights' },
                { icon: '🧪', text: 'Soil health tracking' },
                { icon: '📈', text: 'Season-over-season analytics' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-emerald-50/90 animate-fadeInUp" style={{ animationDelay: `${i * 0.12}s` }}>
                  <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl text-lg"
                    style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
                    {item.icon}
                  </span>
                  <span className="text-base xl:text-lg font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom - Trust indicator */}
          <div className="flex items-center gap-3 py-4 px-5 rounded-2xl w-fit"
            style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}>
            <span className="text-2xl">🔒</span>
            <div>
              <div className="text-sm font-semibold text-white">Enterprise-grade Security</div>
              <div className="text-xs text-emerald-100/70">Your data is encrypted and protected</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Registration Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-10 bg-white dark:bg-gray-950 overflow-y-auto">
        <div className="w-full max-w-md xl:max-w-lg animate-fadeInUp">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-10">
            <Link to="/" className="text-2xl font-bold text-green-600 dark:text-green-400 inline-flex items-center gap-2">
              🌿 CropAdvisor
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl xl:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight" id="register-heading">
              Create Account
            </h1>
            <p className="text-base xl:text-lg text-gray-500 dark:text-gray-400">
              Fill in your details to get started
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="register-form">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="form-label text-sm xl:text-base">
                Full Name
              </label>
              <div className="relative mt-1.5">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`form-input pl-12 py-3.5 xl:py-4 text-base ${errors.name ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
                />
              </div>
              {errors.name && <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="form-label text-sm xl:text-base">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`form-input pl-12 py-3.5 xl:py-4 text-base ${errors.email ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
                />
              </div>
              {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="form-label text-sm xl:text-base">
                Password
              </label>
              <div className="relative mt-1.5">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                  className={`form-input pl-12 pr-12 py-3.5 xl:py-4 text-base ${errors.password ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-sm text-red-500">{errors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="form-label text-sm xl:text-base">
                Confirm Password
              </label>
              <div className="relative mt-1.5">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                  className={`form-input pl-12 pr-12 py-3.5 xl:py-4 text-base ${errors.confirmPassword ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-sm text-red-500">{errors.confirmPassword}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              id="register-submit"
              className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating Account...
                </span>
              ) : (
                <>
                  Create Account
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 mb-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-sm text-gray-400 dark:text-gray-500">Already have an account?</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Login Link */}
          <Link
            to="/login"
            id="login-link"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/40 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300"
          >
            Sign In Instead
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
