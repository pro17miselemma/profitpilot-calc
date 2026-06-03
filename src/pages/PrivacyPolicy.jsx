import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Helmet>
        <title>Privacy Policy | ProfitPilot</title>
        <meta name="description" content="Privacy Policy for ProfitPilot outlining our use of analytics, cookies, and AdSense." />
      </Helmet>

      <div className="glass p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800">
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">
          Privacy Policy
        </h1>
        <p className="text-slate-500 mb-8">Effective Date: June 2026</p>
        
        <div className="prose prose-slate dark:prose-invert max-w-none text-base leading-relaxed">
          <p>
            Welcome to ProfitPilot. Your privacy is critically important to us. This Privacy Policy explains 
            how we collect, use, and protect your information when you visit and use our web application.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            1. Information We Collect
          </h2>
          <p>
            <strong>We do not store personal user data.</strong> Because ProfitPilot operates without a user login system, 
            we do not collect, ask for, or store any personally identifiable information such as names, email addresses, 
            or phone numbers. Your calculator inputs are processed entirely within your browser or stored locally 
            on your device via `localStorage` for your convenience.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            2. Analytics and Performance Tracking
          </h2>
          <p>
            To improve the functionality and user experience of ProfitPilot, we use tools such as Google Analytics 
            and Google Tag Manager (GTM-MTWN4VSN). These tools use cookies to monitor how users interact with our site.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Google Analytics:</strong> Helps us understand page views, feature usage, and traffic patterns.</li>
            <li><strong>Google Tag Manager:</strong> Used to manage and deploy the scripts that collect these analytics.</li>
          </ul>
          <p>
            The data collected is aggregated and anonymized. It includes information such as your browser type, 
            device type, operating system, and general geographic region. You can opt-out of Google Analytics by 
            installing the Google Analytics Opt-out Browser Add-on.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            3. Third-Party Advertising (Google AdSense)
          </h2>
          <p>
            We use third-party advertising companies to serve ads when you visit our website. These companies may 
            use information about your visits to this and other websites to provide advertisements about goods and 
            services of interest to you.
          </p>
          <p>
            Google, as a third-party vendor, uses cookies (such as the DoubleClick cookie) to serve ads based on 
            a user's prior visits to our website or other websites on the Internet. Users may opt-out of the use 
            of the DoubleClick cookie for interest-based advertising by visiting the Google Ads Settings page.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            4. Cookies
          </h2>
          <p>
            Cookies are small text files placed on your device to help the site provide a better user experience. 
            We use cookies for analytics and targeted advertising as described above. By using ProfitPilot, you consent 
            to our use of cookies in accordance with this policy. You may disable cookies through your browser settings, 
            though this may affect the availability of certain features on our site.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            5. Data Subject Rights
          </h2>
          <p>
            Depending on your location (e.g., if you are covered by the GDPR or CCPA), you may have certain rights 
            regarding your data, including the right to access, correct, delete, or restrict the processing of any 
            personal data we may hold. Since we do not collect personal data directly, these requests primarily relate 
            to data collected by our third-party partners (like Google).
          </p>
          <p>
            If you have questions about exercising these rights, you may contact us using the information below.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4 border-b pb-2 border-slate-200 dark:border-slate-800">
            6. Business Location & Contact Information
          </h2>
          <p>
            ProfitPilot is operated as a solo entrepreneur endeavor based in <strong>Addis Ababa, Ethiopia</strong>.
          </p>
          <p>
            If you have any questions or concerns regarding this Privacy Policy, please contact us at:
            <br />
            <strong>Email:</strong> <a href="mailto:pro17miselemma@gmail.com" className="text-blue-600 hover:underline">pro17miselemma@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
