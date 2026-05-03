import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Zap, Target, MessageSquare, TrendingUp, Cpu, Globe } from "lucide-react";
import GlowIcon from "../components/GlowIcon";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_bg_ai_agency_1777014890491.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-transparent to-bg-dark" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span> Now in Beta 2.0
            </div>
            <h1 className="text-6xl md:text-7xl font-display font-extrabold leading-[1.1] mb-6 tracking-tight">
              Autonomous <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                SocioxAI
              </span> 
            </h1>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-md">
              We Get You Clients Automatically. Content, Leads, and Sales — Fully Automated for <span className="text-brand-primary font-bold">YouTube, TikTok, and Facebook.</span>
            </p>
            <div className="flex items-center gap-6">
              <Link to="/pricing" className="px-8 py-4 bg-brand-primary text-black rounded-xl font-bold text-lg shadow-lg shadow-brand-primary/20 hover:bg-cyan-400 transition-all">
                Launch Your Engine
              </Link>
              <div className="hidden sm:flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&h=120&auto=format&fit=crop" alt="Agency Partner" className="w-10 h-10 rounded-full border-2 border-black object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&h=120&auto=format&fit=crop" alt="Agency Partner" className="w-10 h-10 rounded-full border-2 border-black object-cover" />
                  <div className="w-10 h-10 rounded-full border-2 border-black bg-white/10 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white/60">+250</div>
                </div>
                <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Trusted by 250+ Agencies</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Proof */}
      <section className="py-20 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-16">
            {[
              { label: "AI Posts Generated", val: "1.2M+" },
              { label: "Leads Sourced", val: "450k+" },
              { label: "Sales Closed", val: "$15M+" },
              { label: "Active Agencies", val: "200+" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-display font-bold text-brand-primary">{stat.val}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mt-2">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-6 md:h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" alt="Meta" className="h-6 md:h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg" alt="TikTok" className="h-6 md:h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-6 md:h-8" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className="h-6 md:h-8" />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">How Sociox Works</h2>
            <p className="text-white/40 max-w-2xl mx-auto">Three simple steps to fully automate your agency's pipeline.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 hidden md:block" />
            {[
              { 
                step: "01", 
                title: "Choose a Plan", 
                desc: "Select the automation power that fits your business goals.",
                icon: <GlowIcon icon={Zap} />
              },
              { 
                step: "02", 
                title: "Rapid Onboarding", 
                desc: "Tell our AI about your business, audience, and goals.",
                icon: <GlowIcon icon={Target} />
              },
              { 
                step: "03", 
                title: "Go Autonomous", 
                desc: "Our engines start generating content, finding leads, and closing sales.",
                icon: <GlowIcon icon={TrendingUp} />
              },
            ].map((s, i) => (
              <div key={i} className="relative z-10 bg-bg-dark flex flex-col gap-6 group">
                <div className="group">
                  {s.icon}
                </div>
                <div>
                  <span className="text-xs font-mono text-brand-primary mb-2 block">{s.step}</span>
                  <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                  <p className="text-white/40 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section className="py-32 px-6 bg-white/2">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Is the content custom to my brand?", a: "Yes. Our AI Content Engine learns your brand voice, industry trends, and audience preferences to create bespoke content." },
              { q: "How do you source leads?", a: "We use AI-driven scrapers and database integrations to identify high-intent prospects based on your target personas." },
              { q: "Can I cancel at any time?", a: "Absolutely. All our plans are month-to-month with no long-term commitments." },
              { q: "Do you integrate with CRM?", a: "Yes, our Sales Engine integrates with major CRMs via Zapier and API hooks." }
            ].map((faq, i) => (
              <details key={i} className="glass-panel p-6 group cursor-pointer">
                <summary className="text-lg font-semibold flex justify-between items-center list-none">
                  {faq.q}
                  <span className="text-brand-primary group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <p className="mt-4 text-white/60 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
