import { useState } from 'react';
import { FiX, FiDownload, FiMail, FiCheckCircle, FiLoader } from 'react-icons/fi';
import { pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import BasicProfitPDF from '../pdf/BasicProfitPDF';
import PlatformComparePDF from '../pdf/PlatformComparePDF';
import BusinessHealthPDF from '../pdf/BusinessHealthPDF';
import BreakEvenPDF from '../pdf/BreakEvenPDF';
import { trackEvent } from '../utils/analytics';
import { loadStoredString } from '../utils/storage';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PremiumModal = ({ isOpen, onClose, activeTab, data }) => {
  const [email, setEmail] = useState(() => loadStoredString('profitPilotEmail', '') || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const sendEmailToSheet = async (emailToSend) => {
    const url = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK;
    if (!url) return;

    try {
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToSend, tab: activeTab, timestamp: new Date().toISOString() }),
      });
    } catch (err) {
      console.warn('Google Sheets webhook failed', err);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email');
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email');
      return;
    }

    setIsSubmitting(true);
    trackEvent('pdf_download_attempt', { tab: activeTab });

    try {
      localStorage.setItem('profitPilotEmail', trimmed);
      console.log(`[Mock API] Subscribing email: ${trimmed}`);

      // Send the email to the configured Google Sheets webhook (optional)
      await sendEmailToSheet(trimmed);

      await new Promise((resolve) => setTimeout(resolve, 800));

      let pdfDoc;
      const timestamp = new Date().toLocaleString();

      switch (activeTab) {
        case 'basic':
          pdfDoc = <BasicProfitPDF data={data} timestamp={timestamp} />;
          break;
        case 'platform':
          pdfDoc = <PlatformComparePDF data={data} timestamp={timestamp} />;
          break;
        case 'business':
          pdfDoc = <BusinessHealthPDF data={data} timestamp={timestamp} />;
          break;
        case 'break-even':
          pdfDoc = <BreakEvenPDF data={data} timestamp={timestamp} />;
          break;
        default:
          pdfDoc = <BasicProfitPDF data={data} timestamp={timestamp} />;
      }

      const pdfBlob = await pdf(pdfDoc).toBlob();
      saveAs(pdfBlob, `ProfitPilot-Report-${activeTab}-${Date.now()}.pdf`);

      setIsSuccess(true);
      trackEvent('pdf_download_success', { tab: activeTab });
    } catch (err) {
      setError('Could not create PDF. Please try again.');
      console.error(err);
      trackEvent('pdf_download_error', { tab: activeTab });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
      <div className="card max-w-md w-full !p-0 overflow-hidden shadow-2xl border-none">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FiDownload className="text-blue-600" />
            Download report
          </h3>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 transition-colors"
            aria-label="Close"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        <div className="p-8">
          {!isSuccess ? (
            <div className="space-y-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                    <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed text-center">
                      Enter your email to receive a professional PDF summary of your calculations.
                    </p>
                  </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="report-email" className="text-xs font-black uppercase tracking-widest text-slate-500">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="report-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="input-field pl-11"
                      autoComplete="email"
                    />
                  </div>
                  {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <FiLoader className="animate-spin text-xl" />
                      Creating report…
                    </>
                  ) : (
                    <>
                      <FiDownload className="text-xl" />
                      Download report
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="mx-auto mb-6 w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                <FiCheckCircle className="text-4xl text-emerald-600 dark:text-emerald-400" />
              </div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Done!</h4>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Your report has been downloaded.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-12 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
