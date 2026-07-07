// =============================================================================
// Footer.jsx - Site footer with green gradient, 3-column grid, and social links
// Features: About, Quick Links, Contact columns, copyright bar, dark mode
// =============================================================================

import { Link } from 'react-router-dom';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiTwitter,
  FiLinkedin,
  FiHeart,
} from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  // Don't show Footer on dashboard routes
  if (location.pathname.startsWith('/dashboard')) return null;

  return (
    <footer className="bg-gradient-to-br from-green-800 via-green-900 to-green-950 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 text-white">
      {/* ==================== MAIN FOOTER CONTENT ==================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* ---------- Column 1: About ---------- */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-2xl">🌾</span>
              </div>
              <h3 className="text-xl font-bold">Farmer Advisory</h3>
            </div>
            <p className="text-green-200/80 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Empowering farmers with AI-driven crop recommendations, real-time
              weather data, and soil analysis tools. Make smarter farming
              decisions and maximize your yield with our comprehensive advisory
              system.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <SocialLink href="https://github.com" icon={FiGithub} label="GitHub" />
              <SocialLink href="https://twitter.com" icon={FiTwitter} label="Twitter" />
              <SocialLink href="https://linkedin.com" icon={FiLinkedin} label="LinkedIn" />
            </div>
          </div>

          {/* ---------- Column 2: Quick Links ---------- */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-green-400 rounded-full"></span>
            </h3>
            <ul className="space-y-3 mt-2">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/login" label="Login" />
              <FooterLink to="/register" label="Register" />
              <FooterLink to="/dashboard" label="Dashboard" />
              <FooterLink to="/dashboard/weather" label="Weather" />
              <FooterLink to="/dashboard/recommend" label="Crop Recommendations" />
            </ul>
          </div>

          {/* ---------- Column 3: Contact ---------- */}
          <div>
            <h3 className="text-lg font-semibold mb-4 relative">
              Contact Us
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-green-400 rounded-full"></span>
            </h3>
            <ul className="space-y-4 mt-2">
              <ContactItem
                icon={FiMapPin}
                text="123 Farm Road, Agriculture City, IN 456001"
              />
              <ContactItem icon={FiPhone} text="+91 98765 43210" />
              <ContactItem icon={FiMail} text="support@farmeradvisory.com" />
            </ul>

            {/* Newsletter mini form */}
            <div className="mt-6">
              <p className="text-sm text-green-200/80 dark:text-slate-400 mb-3">
                Subscribe for farming tips
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-green-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-transparent"
                />
                <button className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-400 text-white text-sm font-medium transition-colors shadow-lg shadow-green-900/30">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== BOTTOM BAR ==================== */}
      <div className="border-t border-green-700/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-green-300/70 dark:text-slate-500">
              © {currentYear} Farmer Advisory System. All rights reserved.
            </p>
            <p className="text-sm text-green-300/70 dark:text-slate-500 flex items-center gap-1">
              Made with{' '}
              <FiHeart className="w-4 h-4 text-red-400 fill-red-400" /> for
              Farmers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// =============================================================================
// Sub-components
// =============================================================================

const SocialLink = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110"
  >
    <Icon className="w-5 h-5" />
  </a>
);

const FooterLink = ({ to, label }) => (
  <li>
    <Link
      to={to}
      className="text-sm text-green-200/70 dark:text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-green-500/50 group-hover:bg-green-400 transition-colors" />
      {label}
    </Link>
  </li>
);

const ContactItem = ({ icon: Icon, text }) => (
  <li className="flex items-start gap-3">
    <div className="p-2 rounded-lg bg-white/10 mt-0.5">
      <Icon className="w-4 h-4 text-green-300" />
    </div>
    <span className="text-sm text-green-200/80 dark:text-slate-400 leading-relaxed">
      {text}
    </span>
  </li>
);

export default Footer;
