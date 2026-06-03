import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiGlobe, FiSend, FiExternalLink } from 'react-icons/fi';
import { trackEvent } from '../utils/analytics';
import LegalModal from './LegalModal';
import logo from '../assets/profitpilot_logo.svg';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalType, setLegalType] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    console.log(`[Mock API] Subscribing email: ${email.trim()}`);
    trackEvent('newsletter_subscribe_attempt');

    localStorage.setItem('subscribed_email', email.trim());
    setSubscribed(true);
    setEmail('');
  };

  const openLegal = (type) => {
    setLegalType(type);
    trackEvent('legal_view', { type });
  };

  return (
    <footer className="mt-20 pb-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-4 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src={logo} alt="ProfitPilot Logo" className="h-12 w-auto" />

              <div className="flex flex-col leading-tight">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">ProfitPilot</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 rounded-full">v1.0</span>
                </div>
                <p className="text-sm text-slate-500 -mt-0.5">Profit margin calculator</p>
              </div>
            </div>

            <p className="text-sm text-slate-500 mt-4 leading-relaxed">
              Simple pricing calculators for sellers, freelancers, and small businesses.
            </p>

            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 transition-colors" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-400 transition-colors" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-emerald-500 transition-colors" aria-label="Website">
                <FiGlobe />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Resources & Guides</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Latest Fee Updates</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Selling Guide</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Platform Comparison</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Integrations</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li>
                <a
                  href={import.meta.env.VITE_AFFILIATE_AMAZON || '#'}
                  rel="sponsored nofollow"
                  target="_blank"
                  className="hover:text-blue-600 transition-colors flex items-center justify-between group"
                  onClick={() => trackEvent('affiliate_click', { partner: 'Amazon' })}
                >
                  Find Products on Amazon <FiExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={import.meta.env.VITE_AFFILIATE_EBAY || '#'}
                  rel="sponsored nofollow"
                  target="_blank"
                  className="hover:text-blue-600 transition-colors flex items-center justify-between group"
                  onClick={() => trackEvent('affiliate_click', { partner: 'eBay' })}
                >
                  Source Inventory on eBay <FiExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href={import.meta.env.VITE_AFFILIATE_SHIPSTATION || '#'}
                  rel="sponsored nofollow"
                  target="_blank"
                  className="hover:text-blue-600 transition-colors flex items-center justify-between group"
                  onClick={() => trackEvent('affiliate_click', { partner: 'ShipStation' })}
                >
                  Discounted Shipping Labels <FiExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white mb-6">Newsletter</h4>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <p className="text-xs text-slate-500">Get pricing tips and fee updates.</p>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full h-10 px-4 pr-10 rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    required
                  />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-blue-600" aria-label="Subscribe">
                    <FiSend />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <p className="text-xs font-bold text-emerald-600 text-center">You&apos;re on the list!</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
            <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-100 dark:border-yellow-800 text-xs text-yellow-800 dark:text-yellow-200">
              <strong className="font-bold">Note:</strong> Some links in this footer are placeholders. Core calculator functionality is unaffected.
            </div>
        </div>

        <div className="pt-10 border-t border-slate-100 dark:border-slate-900">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <p className="text-xs text-slate-400 text-center lg:text-left max-w-3xl leading-relaxed">
              Fee data as of January 2026. Platform fees may change. Always check with the platform directly. This tool provides estimates only.
            </p>

            <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-slate-400 flex-wrap justify-center lg:justify-start">
              <Link
                to="/about"
                className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                Contact
              </Link>
              <Link
                to="/privacy"
                className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </Link>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  openLegal('terms');
                }}
                className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                Terms
              </a>
            </div>
          </div>

            <div className="mt-10 text-center text-[10px] font-medium text-slate-400 uppercase tracking-[0.2em]">
              © 2026 ProfitPilot. Estimates provided for planning purposes only.
            </div>
        </div>
      </div>

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </footer>
  );
};

export default Footer;
