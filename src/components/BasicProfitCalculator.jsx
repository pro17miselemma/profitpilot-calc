import { useState, useEffect } from 'react';
import { FiDollarSign, FiInfo, FiRefreshCw, FiDownload } from 'react-icons/fi';
import { trackEvent } from '../utils/analytics';
import { loadStoredJson } from '../utils/storage';
import PremiumModal from './PremiumModal';

const DEFAULT_VALUES = { productCost: 0, sellingPrice: 0, shippingCost: 0 };

const BasicProfitCalculator = () => {
  const [values, setValues] = useState(() =>
    loadStoredJson('basic_calculator_values', DEFAULT_VALUES)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('basic_calculator_values', JSON.stringify(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = value === '' ? '' : parseFloat(value);
    const safe = typeof parsed === 'number' && (Number.isNaN(parsed) || !Number.isFinite(parsed)) ? '' : parsed;
    setValues((prev) => ({ ...prev, [name]: safe }));
    trackEvent('basic_profit_calculation', { field: name });
  };

  const resetDefaults = () => {
    setValues({ ...DEFAULT_VALUES });
    trackEvent('basic_profit_reset');
  };

  const productCost = Math.max(0, parseFloat(values.productCost) || 0);
  const sellingPrice = Math.max(0, parseFloat(values.sellingPrice) || 0);
  const shippingCost = Math.max(0, parseFloat(values.shippingCost) || 0);

  const grossProfit = sellingPrice - productCost - shippingCost;
  const profitMargin = sellingPrice > 0 ? (grossProfit / sellingPrice) * 100 : 0;

  // Markup calculated on product cost per QA requirement
  const totalCost = productCost + shippingCost;
  const markup = totalCost > 0 ? (grossProfit / totalCost) * 100 : 0;

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const reportData = {
    productCost,
    sellingPrice,
    shippingCost,
    grossProfit,
    profitMargin,
    markup
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            trackEvent('pdf_download_attempt', { tab: 'basic' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition-all shadow-lg active:scale-95"
        >
          <FiDownload className="text-lg" />
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Inputs Card */}
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FiDollarSign className="text-blue-600" />
              Enter Your Numbers
            </h2>
            <button
              onClick={resetDefaults}
              className="text-slate-400 hover:text-blue-600 transition-colors p-2"
              title="Reset to defaults"
            >
              <FiRefreshCw />
            </button>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="productCost" className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Product Cost
                <FiInfo className="text-xs cursor-help" title="What you paid for the item (per unit)" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  id="productCost"
                  name="productCost"
                  type="number"
                  step="0.01"
                  value={values.productCost}
                  onChange={handleChange}
                  className="input-field pl-8"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="sellingPrice" className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Selling Price
                <FiInfo className="text-xs cursor-help" title="The price you charge customers" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  id="sellingPrice"
                  name="sellingPrice"
                  type="number"
                  step="0.01"
                  value={values.sellingPrice}
                  onChange={handleChange}
                  className="input-field pl-8"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="shippingCost" className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                Shipping Cost
                <FiInfo className="text-xs cursor-help" title="Total cost to ship the product to the customer" />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  id="shippingCost"
                  name="shippingCost"
                  type="number"
                  step="0.01"
                  value={values.shippingCost}
                  onChange={handleChange}
                  className="input-field pl-8"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="space-y-4">
          <div className={`card ${grossProfit < 0 ? 'bg-red-500' : 'bg-blue-600'} text-white border-none transition-colors duration-500`}>
            <p className="text-white/80 text-sm font-semibold uppercase tracking-wider">Gross Profit</p>
            <h3 className="text-5xl font-black mt-2">
              {formatCurrency(grossProfit)}
            </h3>
            <p className="text-white/60 text-xs mt-2 italic">Money left after costs</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="card">
              <div className="flex items-center gap-1 mb-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase">Margin</p>
                <FiInfo className="text-xs cursor-help text-slate-400" title="Percentage of selling price that is profit" />
              </div>
              <p className={`text-2xl font-bold mt-1 ${profitMargin < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                {profitMargin.toFixed(2)}%
              </p>
            </div>
            <div className="card">
              <div className="flex items-center gap-1 mb-1">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase">Markup</p>
                <FiInfo className="text-xs cursor-help text-slate-400" title="Percentage added to your cost to set the price" />
              </div>
              <p className={`text-2xl font-bold mt-1 ${markup < 0 ? 'text-red-500' : 'text-blue-500'}`}>
                {markup.toFixed(2)}%
              </p>
            </div>
          </div>

          <div className="card bg-slate-100/50 dark:bg-slate-800/50 border-dashed">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Total Cost (Product + Shipping)</span>
              <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(totalCost)}</span>
            </div>
          </div>
        </div>
      </div>

      <PremiumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab="basic"
        data={reportData}
      />
    </div>
  );
};

export default BasicProfitCalculator;
