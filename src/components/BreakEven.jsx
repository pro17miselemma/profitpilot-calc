import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { FiTarget, FiRefreshCw, FiDownload, FiInfo } from 'react-icons/fi';
import { trackEvent } from '../utils/analytics';
import { loadStoredJson } from '../utils/storage';
import PremiumModal from './PremiumModal';

const BreakEvenChart = lazy(() => import('./BreakEvenChart'));

const DEFAULT_VALUES = {
  fixedCosts: 0,
  variableCost: 0,
  sellingPrice: 0,
  maxUnits: 0,
};

const BreakEven = () => {
  const [values, setValues] = useState(() =>
    loadStoredJson('break_even_values', DEFAULT_VALUES)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('break_even_values', JSON.stringify(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = value === '' ? '' : parseFloat(value);
    const safe = typeof parsed === 'number' && (Number.isNaN(parsed) || !Number.isFinite(parsed)) ? '' : parsed;
    setValues((prev) => ({ ...prev, [name]: safe }));
    trackEvent('break_even_calculation', { field: name });
  };

  const resetDefaults = () => {
    setValues({ ...DEFAULT_VALUES });
    trackEvent('break_even_reset');
  };

  const fixed = Math.max(0, parseFloat(values.fixedCosts) || 0);
  const variable = Math.max(0, parseFloat(values.variableCost) || 0);
  const price = Math.max(0, parseFloat(values.sellingPrice) || 0);
  const max = Math.min(Math.max(1, parseInt(values.maxUnits, 10) || 100), 10000);

  const contributionMargin = price - variable;
  const breakEvenQuantity = contributionMargin > 0 ? Math.ceil(fixed / contributionMargin) : 0;
  const breakEvenRevenue = breakEvenQuantity * price;
  const marginPerUnit = price > 0 ? (contributionMargin / price) * 100 : 0;

  const chartData = useMemo(() => {
    const data = [];
    const step = Math.max(1, Math.floor(max / 10));
    for (let i = 0; i <= max; i += step) {
      const revenue = i * price;
      const totalCost = fixed + i * variable;
      data.push({
        units: i,
        revenue,
        costs: totalCost,
        profit: revenue - totalCost,
      });
    }
    return data;
  }, [fixed, variable, price, max]);

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  const reportData = {
    fixedCosts: fixed,
    variableCost: variable,
    sellingPrice: price,
    breakEvenQuantity,
    contributionMargin,
    breakEvenRevenue,
    marginPerUnit,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            trackEvent('pdf_download_attempt', { tab: 'break-even' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg"
        >
          <FiDownload />
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FiTarget className="text-orange-500" />
              Enter Your Numbers
            </h2>
            <button
              type="button"
              onClick={resetDefaults}
              className="text-slate-400 hover:text-orange-500 transition-colors p-2"
              title="Reset to defaults"
            >
              <FiRefreshCw />
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Total Fixed Costs
                <FiInfo className="text-xs cursor-help" title="Costs that stay the same regardless of how many items you sell (e.g., rent, insurance, software subscriptions)" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  name="fixedCosts"
                  type="number"
                  min="0"
                  step="0.01"
                  value={values.fixedCosts}
                  onChange={handleChange}
                  className="input-field pl-8"
                  placeholder="e.g. 1000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Variable Cost / Unit
                <FiInfo className="text-xs cursor-help" title="Costs that change with each item sold (e.g., materials, packaging, shipping per item)" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  name="variableCost"
                  type="number"
                  min="0"
                  step="0.01"
                  value={values.variableCost}
                  onChange={handleChange}
                  className="input-field pl-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Selling Price / Unit
                <FiInfo className="text-xs cursor-help" title="The price you charge customers for each item" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  name="sellingPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={values.sellingPrice}
                  onChange={handleChange}
                  className="input-field pl-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Projection Range (Units)
                <FiInfo className="text-xs cursor-help" title="How many units to project in the chart (1-10,000)" />
              </label>
              <input
                name="maxUnits"
                type="number"
                min="1"
                max="10000"
                value={values.maxUnits}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. 100"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`card ${breakEvenQuantity > 0 ? 'bg-orange-500 text-white' : 'bg-slate-100 dark:bg-slate-800'} border-none`}>
              <p className={`${breakEvenQuantity > 0 ? 'text-orange-100' : 'text-slate-500'} text-xs font-black uppercase tracking-widest`}>
                Break-Even Point
              </p>
              <h3 className="text-4xl font-black mt-1">
                {breakEvenQuantity > 0 ? `${breakEvenQuantity} Units` : 'N/A'}
              </h3>
              <p className={`text-xs mt-2 ${breakEvenQuantity > 0 ? 'text-orange-100' : 'text-slate-400'}`}>
                {breakEvenQuantity > 0 ? `Sales needed to cover all costs: ${formatCurrency(breakEvenRevenue)}` : 'Adjust price or costs'}
              </p>
            </div>

            <div className="card">
              <div className="flex items-center gap-1 mb-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-widest">Profit Per Unit</p>
                <FiInfo className="text-xs cursor-help text-slate-400" title="How much money you make from selling one item after variable costs" />
              </div>
              <h3 className={`text-4xl font-black mt-1 ${contributionMargin > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {formatCurrency(contributionMargin)}
              </h3>
              <p className="text-slate-400 text-xs mt-2 italic">After variable costs</p>
            </div>
          </div>

          <div className="card h-[350px] relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Profit Projection</h3>
              <div className="flex gap-4 text-[10px] font-bold">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500" /> Revenue
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-400" /> Costs
                </span>
              </div>
            </div>
            <Suspense
              fallback={
                <div className="h-[85%] flex items-center justify-center text-sm text-slate-400">Loading chart…</div>
              }
            >
              <BreakEvenChart chartData={chartData} />
            </Suspense>
          </div>
        </div>
      </div>

      <PremiumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab="break-even"
        data={reportData}
      />
    </div>
  );
};

export default BreakEven;
