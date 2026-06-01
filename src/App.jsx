import { useState, useEffect, Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiDollarSign, FiRepeat, FiActivity, FiTarget, FiCoffee } from 'react-icons/fi';
import Header from './components/Header';
import Footer from './components/Footer';
import { trackEvent, enableAnalytics } from './utils/analytics';
import { loadStoredString } from './utils/storage';
import { applyTheme, getInitialDarkMode, persistTheme } from './utils/theme';

const BasicProfitCalculator = lazy(() => import('./components/BasicProfitCalculator'));
const PlatformCompare = lazy(() => import('./components/PlatformCompare'));
const BusinessHealth = lazy(() => import('./components/BusinessHealth'));
const BreakEven = lazy(() => import('./components/BreakEven'));

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    return loadStoredString('lastActiveTab', 'basic');
  });

  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);

  const [cookieConsent, setCookieConsent] = useState(() => {
    return loadStoredString('cookie-consent', null);
  });

  useEffect(() => {
    applyTheme(isDarkMode);
    persistTheme(isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('lastActiveTab', activeTab);
    const tabEvents = {
      basic: 'basic_tab_view',
      platform: 'platform_compare_view',
      business: 'business_tab_view',
      'break-even': 'break_even_tab_view',
    };
    trackEvent(tabEvents[activeTab] || `${activeTab}_tab_view`);
  }, [activeTab]);

  const tabs = [
    { id: 'basic', label: 'Basic Profit', icon: <FiDollarSign /> },
    { id: 'platform', label: 'Platform Compare', icon: <FiRepeat /> },
    { id: 'business', label: 'Business Health', icon: <FiActivity /> },
    { id: 'break-even', label: 'Break-Even', icon: <FiTarget /> },
  ];

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setCookieConsent('accepted');
    enableAnalytics();
    trackEvent('cookie_consent_accepted');
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setCookieConsent('declined');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Helmet>
        <title>ProfitPilot – Real Profit Calculator for Resellers & Freelancers</title>
        <meta name="description" content="Calculate true profit after eBay, Amazon, Etsy fees. Free multi-platform profit margin tool for resellers and small businesses." />
        <meta name="keywords" content="profit margin calculator, eBay fee calculator, Amazon profit calculator, reseller tools, business health dashboard" />
        <meta property="og:title" content="ProfitPilot – Smart Pricing Strategy Tool" />
        <meta property="og:description" content="Stop guessing your profits. Calculate platform fees and margins instantly." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Header onDarkModeToggle={() => setIsDarkMode(!isDarkMode)} isDarkMode={isDarkMode} />

      <main className="flex-grow container mx-auto px-4 py-6 md:py-10 max-w-6xl">
        {/* AdSense Top Placeholder */}
        <div className="mb-8 flex justify-center">
          <div
            id="adsense-container"
            className="min-h-[250px] md:min-h-[90px] w-full max-w-[728px] bg-slate-200/50 dark:bg-slate-800/50 rounded-lg flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700"
          >
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Advertisement</span>
            {/* AdSense code will be inserted here */}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 sticky top-[80px] z-40">
          <nav className="glass p-1.5 rounded-2xl flex overflow-x-auto no-scrollbar scroll-smooth gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap flex-1 justify-center ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="relative min-h-[500px]">
          <Suspense fallback={<SkeletonLoader />}>
            {activeTab === 'basic' && <BasicProfitCalculator />}
            {activeTab === 'platform' && <PlatformCompare />}
            {activeTab === 'business' && <BusinessHealth />}
            {activeTab === 'break-even' && <BreakEven />}
          </Suspense>
        </div>

        {/* AdSense Bottom Placeholder (Mobile) */}
        <div className="mt-12 md:hidden flex justify-center">
          <div className="min-h-[250px] w-full max-w-[300px] bg-slate-200/50 dark:bg-slate-800/50 rounded-lg flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Advertisement</span>
          </div>
        </div>
      </main>

      <Footer />

      {/* Floating Coffee Button */}
      <a
        href={import.meta.env.VITE_PAYPAL_DONATION_URL || 'https://paypal.me/yourusername'}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#FFDD00] text-black rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform z-50 group"
        title="Support this free tool"
        onClick={() => trackEvent('tip_jar_click')}
      >
        <FiCoffee />
        <span className="absolute right-full mr-3 px-3 py-1 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Support this free tool
        </span>
      </a>

      {/* Cookie Consent Banner */}
      {!cookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 animate-in slide-in-from-bottom duration-500">
          <div className="max-w-4xl mx-auto glass p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border-blue-500/20">
            <div className="text-center md:text-left">
              <h4 className="font-bold text-slate-900 dark:text-white">Cookies & Privacy</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                We use localStorage to save your inputs and basic analytics to improve the tool. No personal data is stored without your consent.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={declineCookies}
                className="flex-1 md:flex-none px-6 py-2 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                Decline
              </button>
              <button
                onClick={acceptCookies}
                className="flex-1 md:flex-none px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/30 hover:opacity-90 transition-opacity"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SkeletonLoader() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="h-[400px] bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
        <div className="h-[400px] bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
      </div>
    </div>
  );
}

export default App;
