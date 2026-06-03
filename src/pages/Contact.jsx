import { Helmet } from 'react-helmet-async';
import { FiMail, FiMessageCircle, FiTwitter, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Helmet>
        <title>Contact ProfitPilot | Feedback & Support</title>
        <meta name="description" content="Get in touch with the creator of ProfitPilot. Send feedback, bug reports, or feature requests via email, Telegram, or X." />
      </Helmet>

      <div className="glass p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">Touch</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            I am always looking to improve ProfitPilot. I welcome all feedback, bug reports, and feature requests!
          </p>
        </div>

        <div className="space-y-6 mt-12">
          {/* Email */}
          <a 
            href="mailto:pro17miselemma@gmail.com"
            className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-900/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/50 rounded-2xl transition-all group"
          >
            <div className="flex-shrink-0 w-14 h-14 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <FiMail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Email</h3>
              <p className="text-lg font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                pro17miselemma@gmail.com
              </p>
            </div>
          </a>

          {/* Telegram */}
          <a 
            href="https://t.me/kaleablemma"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-900/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/50 rounded-2xl transition-all group"
          >
            <div className="flex-shrink-0 w-14 h-14 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <FiMessageCircle className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Telegram</h3>
              <p className="text-lg font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                @kaleablemma
              </p>
            </div>
          </a>

          {/* X (Twitter) */}
          <a 
            href="https://x.com/Agi31108Izo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-900/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/50 rounded-2xl transition-all group"
          >
            <div className="flex-shrink-0 w-14 h-14 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <FiTwitter className="w-6 h-6 text-slate-900 dark:text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">X (formerly Twitter)</h3>
              <p className="text-lg font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                @Agi31108Izo
              </p>
            </div>
          </a>
        </div>
        
        <div className="mt-12 text-center bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 p-6 rounded-2xl">
          <p className="text-emerald-800 dark:text-emerald-200 font-medium">
            Thank you for helping me make ProfitPilot the best it can be. As a solo developer, I deeply appreciate your support and feedback!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
