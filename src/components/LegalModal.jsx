import { FiX } from 'react-icons/fi';

const CONTENT = {
  terms: {
    title: 'Terms of Service',
    body:
      'Terms of Service and Privacy Policy placeholder – update with real text before launch. ProfitPilot is provided as-is for informational estimates only.',
  },
  privacy: {
    title: 'Privacy Policy',
    body:
      'Terms of Service and Privacy Policy placeholder – update with real text before launch. We store calculator inputs in your browser via localStorage and optional analytics only after cookie consent.',
  },
};

const LegalModal = ({ type, onClose }) => {
  if (!type) return null;
  const { title, body } = CONTENT[type] || CONTENT.terms;

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="card max-w-lg w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 id="legal-modal-title" className="text-xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            aria-label="Close"
          >
            <FiX className="text-xl" />
          </button>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{body}</p>
      </div>
    </div>
  );
};

export default LegalModal;
