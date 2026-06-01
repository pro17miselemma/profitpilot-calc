import { FiSun, FiMoon } from 'react-icons/fi';
import logo from '../assets/profitpilot_logo.svg';

const Header = ({ onDarkModeToggle, isDarkMode }) => {
  return (
    <header className="py-6 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="ProfitPilot Logo" className="h-12 md:h-14 w-auto" />

          <div className="flex flex-col leading-tight">
            <h1 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-slate-100">ProfitPilot</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 -mt-0.5">Calculate margins, fees & profitability</p>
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
