import { useState, useEffect } from 'react';
import {
  FiRepeat, FiInfo, FiStar, FiRefreshCw, FiExternalLink,
  FiShoppingBag, FiTruck, FiDownload, FiChevronDown, FiChevronUp,
  FiAlertCircle, FiToggleLeft, FiToggleRight,
} from 'react-icons/fi';
import { platformFees, roundMoney } from '../data/platformFees';
import { trackEvent } from '../utils/analytics';
import { loadStoredJson } from '../utils/storage';
import PremiumModal from './PremiumModal';

const DEFAULT_VALUES = { productCost: 0, sellingPrice: 0, shippingCost: 0 };

/** Build initial per-platform options from platformFees defaultOptions */
const buildDefaultPlatformOptions = () =>
  Object.fromEntries(platformFees.map((p) => [p.name, { ...p.defaultOptions }]));

const PlatformCompare = () => {
  const [values, setValues] = useState(() =>
    loadStoredJson('platform_compare_values', DEFAULT_VALUES)
  );

  const [platformOptions, setPlatformOptions] = useState(() =>
    loadStoredJson('platform_compare_options', buildDefaultPlatformOptions())
  );

  const [expandedPlatform, setExpandedPlatform] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('platform_compare_values', JSON.stringify(values));
  }, [values]);

  useEffect(() => {
    localStorage.setItem('platform_compare_options', JSON.stringify(platformOptions));
  }, [platformOptions]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const parsed = value === '' ? '' : parseFloat(value);
    const safe =
      typeof parsed === 'number' && (Number.isNaN(parsed) || !Number.isFinite(parsed))
        ? ''
        : parsed;
    setValues((prev) => ({ ...prev, [name]: safe }));
    trackEvent('platform_compare_calculation');
  };

  const handleOptionChange = (platformName, key, value) => {
    setPlatformOptions((prev) => ({
      ...prev,
      [platformName]: { ...prev[platformName], [key]: value },
    }));
    trackEvent('platform_option_change', { platform: platformName, key });
  };

  const resetDefaults = () => {
    setValues({ ...DEFAULT_VALUES });
    setPlatformOptions(buildDefaultPlatformOptions());
  };

  const S = Math.max(0, parseFloat(values.sellingPrice) || 0);
  const H = Math.max(0, parseFloat(values.shippingCost) || 0);
  const C = Math.max(0, parseFloat(values.productCost) || 0);

  const results = platformFees.map((platform) => {
    const opts = platformOptions[platform.name] || platform.defaultOptions;
    const fee = platform.feeFunction(S, H, opts);
    const netProfit = platform.profitFunction(S, H, C, opts);
    return { ...platform, fee, netProfit, opts };
  });

  const bestProfit = Math.max(...results.map((r) => r.netProfit));
  const worstProfit = Math.min(...results.map((r) => r.netProfit));

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const reportData = {
    productCost: C,
    sellingPrice: S,
    shippingCost: H,
    platformResults: results.map((r) => ({ ...r, isBest: r.netProfit === bestProfit })),
    bestPlatform: results.find((r) => r.netProfit === bestProfit),
  };

  /** Render per-platform option controls */
  const renderOptionControls = (platform) => {
    const opts = platformOptions[platform.name] || platform.defaultOptions;
    const defs = platform.optionDefs;
    if (!defs || defs.length === 0) return null;

    return (
      <div className="space-y-4">
        {defs.map((def) => {
          if (def.type === 'number') {
            return (
              <div key={def.key} className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {def.label}
                  </label>
                  <span className="text-xs font-bold text-blue-600">
                    {opts[def.key] ?? def.min}{def.suffix}
                  </span>
                </div>
                <input
                  type="range"
                  min={def.min}
                  max={def.max}
                  step={def.step}
                  value={opts[def.key] ?? def.min}
                  onChange={(e) =>
                    handleOptionChange(platform.name, def.key, parseFloat(e.target.value))
                  }
                  className="w-full accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{def.min}{def.suffix}</span>
                  <span>{def.max}{def.suffix}</span>
                </div>
                {def.hint && (
                  <p className="text-[11px] text-slate-400 italic">{def.hint}</p>
                )}
              </div>
            );
          }

          if (def.type === 'select') {
            return (
              <div key={def.key} className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                  {def.label}
                </label>
                <select
                  value={opts[def.key] ?? def.choices[0].value}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const parsed = isNaN(Number(raw)) ? raw : Number(raw);
                    handleOptionChange(platform.name, def.key, parsed);
                  }}
                  className="w-full text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {def.choices.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {def.hint && (
                  <p className="text-[11px] text-slate-400 italic">{def.hint}</p>
                )}
              </div>
            );
          }

          if (def.type === 'toggle') {
            const isOn = !!(opts[def.key]);
            return (
              <div key={def.key} className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleOptionChange(platform.name, def.key, !isOn)}
                  className="flex items-center justify-between w-full group"
                >
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-blue-600 transition-colors">
                    {def.label}
                  </span>
                  <span className={`transition-colors ${isOn ? 'text-blue-600' : 'text-slate-400'}`}>
                    {isOn ? <FiToggleRight className="text-2xl" /> : <FiToggleLeft className="text-2xl" />}
                  </span>
                </button>
                {def.hint && (
                  <p className="text-[11px] text-slate-400 italic">{def.hint}</p>
                )}
              </div>
            );
          }

          return null;
        })}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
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
          Download report
        </button>
      </div>

      {/* Inputs Card */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FiRepeat className="text-blue-600" />
            Compare Platforms & Fees
          </h2>
          <button
            onClick={resetDefaults}
            className="text-slate-400 hover:text-blue-600 transition-colors p-2"
            title="Reset all inputs and options"
          >
            <FiRefreshCw />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { id: 'productCost', label: 'Product Cost (C)', hint: 'What you paid for the item' },
            { id: 'sellingPrice', label: 'Selling Price (S)', hint: 'Item price charged to buyer' },
            { id: 'shippingCost', label: 'Shipping Cost (H)', hint: 'Amount collected from buyer = label cost' },
          ].map(({ id, label, hint }) => (
            <div key={id} className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                {label}
                <FiInfo className="text-xs cursor-help text-slate-400" title={hint} />
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">$</span>
                <input
                  id={id}
                  name={id}
                  type="number"
                  step="0.01"
                  value={values[id]}
                  onChange={handleChange}
                  className="input-field pl-8"
                  placeholder="0.00"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Results Table */}
      <div className="card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 sticky left-0 bg-slate-50 dark:bg-slate-800 z-10 border-r border-slate-200 dark:border-slate-700">
                  Platform
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Fee Formula
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
                  Fee Amt
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
                  Net Profit
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">
                  Options
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {results.map((platform, i) => (
                <>
                  <tr
                    key={platform.name}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white sticky left-0 bg-white dark:bg-slate-800 z-10 border-r border-slate-200 dark:border-slate-700 whitespace-nowrap">
                      {platform.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      <span
                        className="flex items-center gap-1 cursor-help"
                        title={platform.formula}
                      >
                        <code className="text-[11px] bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded font-mono">
                          {platform.formula}
                        </code>
                        <FiInfo className="shrink-0 text-slate-400" />
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-right text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatCurrency(platform.fee)}
                    </td>
                    <td
                      className={`px-6 py-4 font-bold text-right whitespace-nowrap ${
                        platform.netProfit < 0 ? 'text-red-500' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {formatCurrency(platform.netProfit)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        {platform.netProfit === bestProfit && results.length > 1 && (
                          <span className="inline-flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-sm">
                            <FiStar className="fill-current" /> Best
                          </span>
                        )}
                        {platform.netProfit === worstProfit &&
                          results.length > 1 &&
                          bestProfit !== worstProfit && (
                            <span className="inline-flex items-center gap-1 bg-red-500 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-sm">
                              Lowest
                            </span>
                          )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {platform.optionDefs && platform.optionDefs.length > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPlatform(
                              expandedPlatform === platform.name ? null : platform.name
                            )
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            expandedPlatform === platform.name
                              ? 'bg-blue-600 text-white shadow-md'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-600'
                          }`}
                          aria-expanded={expandedPlatform === platform.name}
                        >
                          Configure
                          {expandedPlatform === platform.name ? (
                            <FiChevronUp className="text-xs" />
                          ) : (
                            <FiChevronDown className="text-xs" />
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Fixed</span>
                      )}
                    </td>
                  </tr>

                  {/* Expandable options row */}
                  {expandedPlatform === platform.name && (
                    <tr key={`${platform.name}-options`} className="bg-blue-50/50 dark:bg-blue-950/20">
                      <td
                        colSpan={6}
                        className="px-6 py-5 border-t-2 border-blue-200 dark:border-blue-800"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-blue-600 mb-3">
                              {platform.name} Options
                            </h4>
                            {renderOptionControls(platform)}
                          </div>
                          {platform.note && (
                            <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                              <FiAlertCircle className="text-amber-500 shrink-0 mt-0.5" />
                              <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
                                {platform.note}
                              </p>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}

                  {/* Note row for platforms with notes but no expandable options (e.g. Facebook) */}
                  {(!platform.optionDefs || platform.optionDefs.length === 0) &&
                    platform.note && (
                      <tr key={`${platform.name}-note`} className="bg-amber-50/30 dark:bg-amber-950/10">
                        <td colSpan={6} className="px-6 py-2">
                          <span className="flex items-center gap-2 text-[11px] text-amber-600 dark:text-amber-400">
                            <FiAlertCircle className="shrink-0" />
                            {platform.note}
                          </span>
                        </td>
                      </tr>
                    )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Formula Legend */}
      <div className="card bg-slate-50/80 dark:bg-slate-800/50 border-dashed">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3">
          Formula Key
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-500">
          <div><span className="font-bold text-slate-700 dark:text-white">S</span> = Selling Price (item price)</div>
          <div><span className="font-bold text-slate-700 dark:text-white">H</span> = Shipping collected from buyer</div>
          <div><span className="font-bold text-slate-700 dark:text-white">C</span> = Product Cost</div>
          <div className="italic">All fees are applied to S+H (total buyer payment)</div>
        </div>
      </div>

      {/* Affiliate Section */}
      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white mb-4">
          Recommended tools for resellers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-slate-100/50 dark:bg-slate-800/50 border-none p-6">
            <div className="flex items-center gap-3 mb-4 text-blue-600">
              <FiShoppingBag className="text-xl" />
              <h4 className="font-bold text-sm uppercase tracking-wider">Inventory Source</h4>
            </div>
            <p className="text-xs text-slate-500 mb-4">Find high-margin inventory for your resale business.</p>
            <a
              href={import.meta.env.VITE_AFFILIATE_AMAZON || '#'}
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
              href={import.meta.env.VITE_AFFILIATE_EBAY || '#'}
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
              href={import.meta.env.VITE_AFFILIATE_SHIPSTATION || '#'}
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
