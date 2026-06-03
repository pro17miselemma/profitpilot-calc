import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Helmet>
        <title>About ProfitPilot | The Story Behind the Tool</title>
        <meta name="description" content="Learn about the origins of ProfitPilot, built by a Software Engineering student and solo entrepreneur to bring transparency to the resale and freelance market." />
      </Helmet>

      <div className="glass p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">ProfitPilot</span>
        </h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none text-lg leading-relaxed">
          <p className="text-xl text-slate-600 dark:text-slate-300 font-medium mb-8">
            Bringing transparency and clarity to the resale and freelance market.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">The Story</h2>
          <p>
            Hello! I am a Software Engineering student and a solo entrepreneur with a passion for building practical,
            impactful solutions for specific niche problems. ProfitPilot was born out of a simple observation: navigating the complex 
            web of seller fees, hidden costs, and shifting platform rules is incredibly frustrating for independent 
            sellers and freelancers.
          </p>
          <p>
            Whether you are selling on eBay, Amazon, Etsy, or running your own small business, understanding your 
            true net margin is crucial. I realized that many existing tools were either outdated, overly complex, 
            or hidden behind expensive paywalls. I wanted to build something better.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4">The Mission</h2>
          <p>
            My goal with ProfitPilot is to provide a clean, fast, and completely transparent financial utility for resellers 
            and freelancers. I believe that anyone trying to build a business—no matter how small—deserves access to 
            professional-grade tools that help them make informed pricing decisions.
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 p-6 rounded-r-xl my-8">
            <p className="m-0 text-blue-900 dark:text-blue-100 font-medium">
              "ProfitPilot is designed to stop the guesswork. I want you to know exactly what you'll make before you ever list an item or quote a client."
            </p>
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4">Looking Forward</h2>
          <p>
            As a student and solo developer, I am constantly learning and iterating. ProfitPilot is a living project, and 
            I am always looking for ways to improve it based on real-world feedback from users like you. Thank you for 
            using the tool, and here's to a more profitable journey ahead!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
