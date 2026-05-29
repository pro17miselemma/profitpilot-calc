import { FiPieChart, FiSun, FiMoon } from 'react-icons/fi';

const Header = ({ onDarkModeToggle, isDarkMode }) => {
  return (
    <header className="py-6 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <FiPieChart className="text-xl" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              Profit<span className="text-blue-600">Pilot</span>
            </h1>
            <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">
              Smart Pricing Strategy
            </p>
          </div>
        </div>

        <button
          onClick={onDarkModeToggle}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDarkMode}
        >
          {isDarkMode ? <FiSun className="text-lg" aria-hidden /> : <FiMoon className="text-lg" aria-hidden />}
        </button>
      </div>
    </header>
  );
};

export default Header;
