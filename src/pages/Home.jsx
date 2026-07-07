import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiArrowRight,
  FiBarChart2,
  FiCloud,
  FiLayers,
  FiClock,
  FiDownload,
  FiShield,
  FiCheck,
} from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    icon: <FiBarChart2 className="w-10 h-10" />,
    title: 'Smart Crop Recommendations',
    description:
      'Get AI-powered crop suggestions based on your soil composition, weather patterns, and regional data for maximum yield.',
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-green-600 dark:text-green-400',
  },
  {
    icon: <FiCloud className="w-10 h-10" />,
    title: 'Real-time Weather Data',
    description:
      'Access live weather conditions, forecasts, and climate insights for your farm location to plan your activities better.',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    icon: <FiLayers className="w-10 h-10" />,
    title: 'Soil Analysis',
    description:
      'Record and analyze soil nutrients, pH levels, and moisture content to understand your land capabilities.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  {
    icon: <FiClock className="w-10 h-10" />,
    title: 'History & Tracking',
    description:
      'Keep a detailed history of all your crop recommendations and soil analyses for season-over-season comparison.',
    color: 'from-purple-500 to-violet-500',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    icon: <FiDownload className="w-10 h-10" />,
    title: 'PDF Reports',
    description:
      'Download beautifully formatted PDF reports of your recommendations to share with advisors or keep for records.',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
  {
    icon: <FiShield className="w-10 h-10" />,
    title: 'Secure Platform',
    description:
      'Your farm data is protected with enterprise-grade security. JWT authentication and encrypted data storage.',
    color: 'from-teal-500 to-green-500',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    iconColor: 'text-teal-600 dark:text-teal-400',
  },
];

const steps = [
  {
    num: '01',
    title: 'Register',
    description: 'Create your free account in seconds and set up your farm profile.',
    icon: '👤',
  },
  {
    num: '02',
    title: 'Add Soil Data',
    description: 'Enter your soil nutrients, pH, moisture levels and other parameters.',
    icon: '🧪',
  },
  {
    num: '03',
    title: 'Check Weather',
    description: 'Get real-time weather data for your farm location automatically.',
    icon: '🌤️',
  },
  {
    num: '04',
    title: 'Get Recommendations',
    description: 'Receive intelligent crop suggestions tailored to your specific conditions.',
    icon: '🌾',
  },
];

const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) {
    return null; // Prevent flash rendering of landing page content before redirecting
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-600 via-green-500 to-teal-500 pt-24 pb-20 lg:pt-28 lg:pb-24">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-12 left-8 text-6xl animate-bounce opacity-20" style={{ animationDelay: '0s', animationDuration: '3s' }}>🌿</div>
          <div className="absolute top-28 right-12 text-5xl animate-bounce opacity-20" style={{ animationDelay: '0.5s', animationDuration: '4s' }}>🌱</div>
          <div className="absolute bottom-28 left-1/4 text-6xl animate-bounce opacity-15" style={{ animationDelay: '1s', animationDuration: '3.5s' }}>🍃</div>
          <div className="absolute bottom-16 right-12 text-6xl animate-bounce opacity-15" style={{ animationDelay: '2s', animationDuration: '3s' }}>🌻</div>
          <div className="absolute top-1/2 right-1/4 text-4xl animate-bounce opacity-10" style={{ animationDelay: '1.2s', animationDuration: '3.8s' }}>🪴</div>
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/12 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-white/8 rounded-full blur-3xl"></div>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08111f] to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-semibold text-green-100 bg-white/15 rounded-full backdrop-blur-sm border border-white/20 shadow-sm">
              🌾 AI-Powered Agriculture Advisory
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight drop-shadow-sm">
              Smart Farming
              <br />
              <span className="text-green-100">Starts Here</span>
            </h1>
            <p className="text-lg sm:text-xl text-green-50/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              Harness the power of data-driven insights to optimize your crop selection.
              Analyze soil health, monitor weather patterns, and receive personalized
              crop recommendations tailored to your farm.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-green-800 bg-white rounded-xl shadow-xl shadow-green-900/20 hover:bg-green-50 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Get Started
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                Sign In
              </Link>
            </div>

            {/* Stats Row */}
            <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-5 text-center backdrop-blur-sm shadow-sm">
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-sm text-green-100/80">Crop Types</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-5 text-center backdrop-blur-sm shadow-sm">
                <div className="text-3xl font-bold text-white">Live</div>
                <div className="text-sm text-green-100/80">Weather Data</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-5 text-center backdrop-blur-sm shadow-sm">
                <div className="text-3xl font-bold text-white">Free</div>
                <div className="text-sm text-green-100/80">To Use</div>
              </div>
            </div>
          </div>
          </div>

        {/* Wave SVG at bottom */}
        <div className="absolute bottom-0 left-0 right-0 text-[#08111f]">
          <svg viewBox="0 0 1440 120" className="w-full h-auto block">
            <path
              fill="currentColor"
              d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,64C960,53,1056,43,1152,42.7C1248,43,1344,53,1392,58.7L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-emerald-400 bg-emerald-950/50 rounded-full mb-4">
              Features
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Everything You Need to
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400"> Farm Smarter</span>
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and insights you need to make informed agricultural decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 p-8 animate-fadeInUp transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 flex flex-col items-center text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-700/60 ${feature.iconColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
              How It Works
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Get Started in
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500"> 4 Simple Steps</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              From registration to personalized recommendations, it only takes a few minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-green-300 to-emerald-300 dark:from-green-700 dark:to-emerald-700"></div>
                )}

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-24 h-24 flex items-center justify-center text-4xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-2xl mb-6 shadow-lg shadow-green-500/10 group-hover:shadow-xl transition-shadow">
                    {step.icon}
                  </div>
                  <span className="inline-block px-3 py-1 text-xs font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-full mb-3">
                    Step {step.num}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slideInLeft">
              <span className="inline-block px-3 py-1 text-sm font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-full mb-4">
                Why Choose Us
              </span>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Data-Driven Decisions for
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500"> Better Harvests</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Stop guessing and start growing with confidence. Our platform combines soil science, 
                meteorology, and agricultural research to give you the best crop recommendations.
              </p>
              <ul className="space-y-4">
                {[
                  'Personalized recommendations based on YOUR soil data',
                  'Real-time weather integration for accurate planning',
                  'Historical tracking to improve season over season',
                  'Free to use with no hidden charges',
                  'Exportable PDF reports for your records',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-green-100 dark:bg-green-900/30 rounded-full mt-0.5">
                      <FiCheck className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                    </span>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-fadeInUp">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl transform rotate-3 opacity-20"></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl">🌾</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Wheat</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Suitability: 95%</div>
                    </div>
                    <div className="ml-auto">
                      <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="w-[95%] h-full bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl">🌾</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Rice</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Suitability: 88%</div>
                    </div>
                    <div className="ml-auto">
                      <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="w-[88%] h-full bg-blue-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                    <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl">🌽</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Maize</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Suitability: 82%</div>
                    </div>
                    <div className="ml-auto">
                      <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="w-[82%] h-full bg-amber-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-sm text-gray-400 dark:text-gray-500 pt-2">
                    Sample recommendation preview
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 p-12 sm:p-16 text-center shadow-2xl animate-fadeInUp">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to Grow Smarter? 🌱
              </h2>
              <p className="text-lg text-green-50/90 max-w-xl mx-auto mb-8 leading-relaxed">
                Join thousands of farmers who are already making data-driven decisions 
                for healthier crops and better harvests.
              </p>
              <Link
                to="/register"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-green-700 bg-white rounded-xl shadow-xl shadow-green-900/20 hover:bg-green-50 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Start For Free
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
