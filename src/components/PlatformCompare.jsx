import { useState, useEffect } from 'react';
import { FiRepeat, FiInfo, FiStar, FiRefreshCw, FiExternalLink, FiShoppingBag, FiTruck, FiDownload } from 'react-icons/fi';
import { platformFees, roundMoney } from '../data/platformFees';
import { trackEvent } from '../utils/analytics';
import { loadStoredJson } from '../utils/storage';
import PremiumModal from './PremiumModal';

const DEFAULT_VALUES = { productCost: 0, sellingPrice: 0, shippingCost: 0 };

const PlatformCompare = () => {
  const [values, setValues] = useState(() =>
    loadStoredJson('platform_compare_values', DEFAULT_VALUES)
  );

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('platform_compare_values', JSON.stringify(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = value === '' ? '' : parseFloat(value);
    const safe = typeof parsed === 'number' && (Number.isNaN(parsed) || !Number.isFinite(parsed)) ? '' : parsed;
    setValues((prev) => ({ ...prev, [name]: safe }));
    trackEvent('platform_compare_calculation');
  };

  const resetDefaults = () => {
    setValues({ ...DEFAULT_VALUES });
  };

  const productCost = Math.max(0, parseFloat(values.productCost) || 0);
  const sellingPrice = Math.max(0, parseFloat(values.sellingPrice) || 0);
  const shippingCost = Math.max(0, parseFloat(values.shippingCost) || 0);

  const results = platformFees.map((platform) => {
    const fee = roundMoney(platform.feeFunction(sellingPrice, shippingCost));
    const netProfit = roundMoney(sellingPrice - productCost - shippingCost - fee);
    return { ...platform, fee, netProfit };
  });

  const bestProfit = Math.max(...results.map(r => r.netProfit));
  const worstProfit = Math.min(...results.map(r => r.netProfit));
  const bestPlatform = results.find(r => r.netProfit === bestProfit);

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const reportData = {
    productCost,
    sellingPrice,
    shippingCost,
    platformResults: results.map(r => ({ ...r, isBest: r.netProfit === bestProfit })),
    bestPlatform
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Update Notification Banner */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
        <FiInfo className="text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
        <div>
          <h3 className="font-bold text-amber-900 dark:text-amber-100 text-sm">Page Under Update</h3>
          <p className="text-amber-700 dark:text-amber-300 text-xs mt-1">This page is currently being edited and updated. Come back when it's ready!</p>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            trackEvent('pdf_download_attempt', { tab: 'platform' });
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg"
        >
          <FiDownload />
          Download Report
        </button>
      </div>

      {/* Inputs Card */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FiRepeat className="text-blue-600" />
            Enter Your Numbers
          </h2>
          <button
            onClick={resetDefaults}
            className="text-slate-400 hover:text-blue-600 transition-colors p-2"
          >
            <FiRefreshCw />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Product Cost</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
              <input
                name="productCost"
                type="number"
                value={values.productCost}
                onChange={handleChange}
                className="input-field pl-8"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Selling Price</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
              <input
                name="sellingPrice"
                type="number"
                value={values.sellingPrice}
                onChange={handleChange}
                className="input-field pl-8"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">Shipping Cost</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
              <input
                name="shippingCost"
                type="number"
                value={values.shippingCost}
                onChange={handleChange}
                className="input-field pl-8"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 sticky left-0 bg-slate-50 dark:bg-slate-800 z-10 border-r border-slate-200 dark:border-slate-700">Platform</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">How Fee Is Calculated</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Fee Amount</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Your Profit</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {results.map((platform, i) => (
                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-800 z-10 border-r border-slate-200 dark:border-slate-700">
                    {platform.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 flex items-center gap-2">
                    {platform.formula}
                    <FiInfo className="cursor-help" title={platform.formula} />
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-right text-slate-700 dark:text-slate-300">
                    {formatCurrency(platform.fee)}
                  </td>
                  <td className={`px-6 py-4 font-bold text-right ${platform.netProfit < 0 ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                    {formatCurrency(platform.netProfit)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {platform.netProfit === bestProfit && results.length > 1 && (
                      <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-sm">
                        <FiStar className="fill-current" /> Best
                      </span>
                    )}
                    {platform.netProfit === worstProfit && results.length > 1 && bestProfit !== worstProfit && (
                      <span className="inline-flex items-center gap-1 bg-red-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-sm">
                        Lowest
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Affiliate Section */}
      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">
          Helpful Tools for Your Business
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-slate-100/50 dark:bg-slate-800/50 border-none p-6">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <FiShoppingBag className="text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider">Inventory Source</h4>
          </div>
          <p className="text-xs text-slate-500 mb-4">Find high-margin inventory for your resale business.</p>
          <a
            href={import.meta.env.VITE_AFFILIATE_AMAZON || "#"}
            rel="sponsored nofollow"
            target="_blank"
            className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 hover:text-blue-600 transition-colors"
            onClick={() => trackEvent('affiliate_click', { partner: 'Amazon', source: 'platform_compare' })}
          >
            Browse Amazon Resale <FiExternalLink />
          </a>
        </div>

        <div className="card bg-slate-100/50 dark:bg-slate-800/50 border-none p-6">
          <div className="flex items-center gap-3 mb-4 text-emerald-600">
            <FiRepeat className="text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider">Bulk Sourcing</h4>
          </div>
          <p className="text-xs text-slate-500 mb-4">Source profitable products directly from eBay sellers.</p>
          <a
            href={import.meta.env.VITE_AFFILIATE_EBAY || "#"}
            rel="sponsored nofollow"
            target="_blank"
            className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 hover:text-emerald-600 transition-colors"
            onClick={() => trackEvent('affiliate_click', { partner: 'eBay', source: 'platform_compare' })}
          >
            Source on eBay <FiExternalLink />
          </a>
        </div>

        <div className="card bg-slate-100/50 dark:bg-slate-800/50 border-none p-6">
          <div className="flex items-center gap-3 mb-4 text-orange-600">
            <FiTruck className="text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider">Shipping Savings</h4>
          </div>
          <p className="text-xs text-slate-500 mb-4">Lower your overhead costs with discounted shipping labels.</p>
          <a
            href={import.meta.env.VITE_AFFILIATE_SHIPSTATION || "#"}
            rel="sponsored nofollow"
            target="_blank"
            className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2 hover:text-orange-600 transition-colors"
            onClick={() => trackEvent('affiliate_click', { partner: 'ShipStation', source: 'platform_compare' })}
          >
            Save on ShipStation <FiExternalLink />
          </a>
        </div>
        </div>
      </div>

      <PremiumModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activeTab="platform"
        data={reportData}
      />
    </div>
  );
};

export default PlatformCompare;
