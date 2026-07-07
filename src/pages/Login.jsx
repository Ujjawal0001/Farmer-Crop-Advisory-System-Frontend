import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import { FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { login } = useAuth();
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
    const isHardcodedAdmin = formData.email === 'shiv' || formData.email === 'ujjawal';

    if (!formData.email.trim()) {
      newErrors.email = 'Email or Username is required';
    } else if (!isHardcodedAdmin && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await login(formData);
      if (response && response.user && response.user.role === 'admin') {
        toast.success('Admin login successful! Welcome back! 🛠️');
        navigate('/admin/dashboard');
      } else {
        toast.success('Login successful! Welcome back! 🌿');
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" id="login-page">
      {/* Left Panel - Immersive Decorative */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #059669 0%, #10b981 30%, #0d9488 60%, #047857 100%)',
      }}>
        {/* Layered gradient overlays for depth */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 20% 80%, rgba(16, 185, 129, 0.6) 0%, transparent 60%)',
        }} />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 80% 20%, rgba(13, 148, 136, 0.4) 0%, transparent 50%)',
        }} />

        {/* Animated floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[8%] text-7xl opacity-15 animate-float" style={{ animationDuration: '6s' }}>🌿</div>
          <div className="absolute top-[25%] right-[12%] text-6xl opacity-15 animate-float" style={{ animationDelay: '1s', animationDuration: '7s' }}>🌱</div>
          <div className="absolute bottom-[25%] left-[20%] text-8xl opacity-10 animate-float" style={{ animationDelay: '2s', animationDuration: '8s' }}>🍃</div>
          <div className="absolute bottom-[12%] right-[8%] text-7xl opacity-12 animate-float" style={{ animationDelay: '0.5s', animationDuration: '5s' }}>🌻</div>
          <div className="absolute top-[55%] left-[60%] text-5xl opacity-10 animate-float" style={{ animationDelay: '3s', animationDuration: '9s' }}>🌾</div>
          <div className="absolute top-[75%] left-[45%] text-6xl opacity-8 animate-float" style={{ animationDelay: '1.5s', animationDuration: '7.5s' }}>🪴</div>

          {/* Soft glow orbs */}
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-white/8 rounded-full blur-[100px]" />
          <div className="absolute -bottom-48 -left-32 w-[400px] h-[400px] bg-emerald-300/10 rounded-full blur-[80px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/5 rounded-full blur-[120px]" />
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
              Welcome Back,
              <br />
              <span className="text-emerald-100">Farmer!</span> 👋
            </h2>
            <p className="text-lg xl:text-xl text-emerald-50/85 max-w-lg leading-relaxed mb-10">
              Sign in to access your dashboard, check weather updates,
              and get the latest crop recommendations for your farm.
            </p>

            {/* Feature highlights */}
            <div className="space-y-4 mb-10">
              {[
                { icon: '📊', text: 'Personalized Dashboard' },
                { icon: '🌤️', text: 'Live Weather Insights' },
                { icon: '🌾', text: 'Smart Crop Advisory' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-emerald-50/90 animate-fadeInUp" style={{ animationDelay: `${i * 0.15}s` }}>
                  <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl text-lg"
                    style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
                    {item.icon}
                  </span>
                  <span className="text-base xl:text-lg font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom - Stats glass cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '50+', label: 'Crop Types' },
              { value: 'Live', label: 'Weather' },
              { value: 'Free', label: 'Forever' },
            ].map((stat, i) => (
              <div key={i} className="text-center py-4 px-3 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                }}>
                <div className="text-2xl xl:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs xl:text-sm text-emerald-100/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-12 bg-white dark:bg-gray-950">
        <div className="w-full max-w-md xl:max-w-lg animate-fadeInUp">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-10">
            <Link to="/" className="text-2xl font-bold text-green-600 dark:text-green-400 inline-flex items-center gap-2">
              🌿 CropAdvisor
            </Link>
          </div>

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl xl:text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight" id="login-heading">
              Sign In
            </h1>
            <p className="text-base xl:text-lg text-gray-500 dark:text-gray-400">
              Enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" id="login-form">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="form-label text-sm xl:text-base">
                Email Address
              </label>
              <div className="relative mt-2">
                <input
                  type="text"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email or Username"
                  className={`form-input pl-4 py-3.5 xl:py-4 text-base ${errors.email ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
                />
              </div>
              {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="form-label text-sm xl:text-base">
                Password
              </label>
              <div className="relative mt-2">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`form-input pl-4 pr-12 py-3.5 xl:py-4 text-base ${errors.password ? 'border-red-500 dark:border-red-500 focus:ring-red-500' : ''}`}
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
              {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              id="login-submit"
              className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing In...
                </span>
              ) : (
                <>
                  Sign In
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 mb-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-sm text-gray-400 dark:text-gray-500">New to CropAdvisor?</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Register Link */}
          <Link
            to="/register"
            id="register-link"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/40 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300"
          >
            Create an Account
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
