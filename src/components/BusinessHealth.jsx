import { useState, useEffect } from 'react';
import { FiActivity, FiClock, FiDollarSign, FiTrendingUp, FiRefreshCw, FiInfo, FiDownload } from 'react-icons/fi';
import { trackEvent } from '../utils/analytics';
import { loadStoredJson } from '../utils/storage';
import { roundMoney } from '../data/platformFees';
import PremiumModal from './PremiumModal';

const DEFAULT_VALUES = {
  hourlyRate: 0,
  hoursPerWeek: 0,
  monthlyExpenses: 0,
  taxRate: 0,
};

const BusinessHealth = () => {
  const [values, setValues] = useState(() =>
    loadStoredJson('business_health_values', DEFAULT_VALUES)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('business_health_values', JSON.stringify(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = value === '' ? '' : parseFloat(value);
    const safe = typeof parsed === 'number' && (Number.isNaN(parsed) || !Number.isFinite(parsed)) ? '' : parsed;
    setValues((prev) => ({ ...prev, [name]: safe }));
    trackEvent('business_health_calculation', { field: name });
  };

  const resetDefaults = () => {
    setValues({ ...DEFAULT_VALUES });
    trackEvent('business_health_reset');
  };

  const rate = Math.max(0, parseFloat(values.hourlyRate) || 0);
  const hours = Math.max(0, parseFloat(values.hoursPerWeek) || 0);
  const expenses = Math.max(0, parseFloat(values.monthlyExpenses) || 0);
  const tax = Math.min(100, Math.max(0, parseFloat(values.taxRate) || 0));

  const grossMonthlyIncome = roundMoney(rate * hours * 4.33);
  const taxLiability = roundMoney(grossMonthlyIncome * (tax / 100));
  const netMonthlyProfit = roundMoney(grossMonthlyIncome - expenses - taxLiability);
  const monthlyHours = hours * 4.33;
  const trueHourlyRate = monthlyHours > 0 ? roundMoney(netMonthlyProfit / monthlyHours) : 0;

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const reportData = {
    hourlyRate: values.hourlyRate,
    hoursPerWeek: values.hoursPerWeek,
    monthlyExpenses: values.monthlyExpenses,
    taxRate: values.taxRate,
    grossMonthlyIncome,
    taxLiability,
    netMonthlyProfit,
    trueHourlyRate
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            trackEvent('pdf_download_attempt', { tab: 'business' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg"
        >
          <FiDownload />
          Download Report
        </button>
      </div>

      {/* Input Grid */}
      <div className="card">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FiActivity className="text-emerald-500" />
            Enter Your Numbers
          </h2>
          <button
            onClick={resetDefaults}
            className="text-slate-400 hover:text-emerald-500 transition-colors p-2"
          >
            <FiRefreshCw />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
              Hourly Rate
              <FiInfo className="text-xs cursor-help" title="What you charge clients per hour before expenses" />
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
              <input
                name="hourlyRate"
                type="number"
                value={values.hourlyRate}
                onChange={handleChange}
                className="input-field pl-8"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
              Hours / Week
              <FiInfo className="text-xs cursor-help" title="How many hours you work each week on average" />
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium"><FiClock /></span>
              <input
                name="hoursPerWeek"
                type="number"
                value={values.hoursPerWeek}
                onChange={handleChange}
                className="input-field pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
              Monthly Expenses
              <FiInfo className="text-xs cursor-help" title="Business costs like software, tools, insurance, and other monthly expenses" />
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
              <input
                name="monthlyExpenses"
                type="number"
                value={values.monthlyExpenses}
                onChange={handleChange}
                className="input-field pl-8"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
              Tax Rate (%)
              <FiInfo className="text-xs cursor-help" title="Estimated tax rate (check with a tax professional for your actual rate)" />
            </label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">%</span>
              <input
                name="taxRate"
                type="number"
                value={values.taxRate}
                onChange={handleChange}
                className="input-field pr-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3 text-blue-500 mb-2">
            <FiTrendingUp className="text-xl" />
            <span className="text-xs font-black uppercase tracking-widest">Gross Income</span>
          </div>
          <p className="text-3xl font-black">{formatCurrency(grossMonthlyIncome)}</p>
          <p className="text-slate-500 text-xs mt-1 italic">Before taxes and expenses</p>
        </div>

        <div className="card border-l-4 border-l-red-500">
          <div className="flex items-center gap-3 text-red-500 mb-2">
            <FiDollarSign className="text-xl" />
            <span className="text-xs font-black uppercase tracking-widest">Estimated Tax</span>
          </div>
          <p className="text-3xl font-black">{formatCurrency(taxLiability)}</p>
          <p className="text-slate-500 text-xs mt-1 italic">Based on {tax}% rate</p>
        </div>

        <div className="card border-l-4 border-l-emerald-500 bg-emerald-500/5">
          <div className="flex items-center gap-3 text-emerald-500 mb-2">
            <FiActivity className="text-xl" />
            <span className="text-xs font-black uppercase tracking-widest">Take Home Pay</span>
          </div>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(netMonthlyProfit)}</p>
          <p className="text-slate-500 text-xs mt-1 italic">Money you actually keep</p>
        </div>

        <div className="card md:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900 text-white border-none shadow-blue-500/10">
          <div>
            <h3 className="text-lg font-bold">True Hourly Rate</h3>
            <p className="text-slate-400 text-sm max-w-md mt-1">
              What you actually earn per hour after all business costs and taxes
            </p>
          </div>
          <div className="text-right">
            <span className="text-4xl md:text-5xl font-black text-blue-400">
              {formatCurrency(trueHourlyRate)}
              <span className="text-xl text-slate-500">/hr</span>
            </span>
          </div>
        </div>
      </div>

      <PremiumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab="business"
        data={reportData}
      />
    </div>
  );
};

export default BusinessHealth;
