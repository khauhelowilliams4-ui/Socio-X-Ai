import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Zap, Rocket, Crown, Loader2, ShieldCheck, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PayPalButton from "../components/PayPalButton";
import GlowIcon from "../components/GlowIcon";

export default function Pricing() {
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<{name: string, price: string} | null>(null);

  const handlePaymentSuccess = useCallback(() => {
    setProcessingPlan(null);
    navigate("/onboarding");
  }, [navigate]);

  const handlePaymentError = useCallback((err: any) => {
    console.error("Payment failed", err);
    alert("Something went wrong with the payment. Please try again.");
  }, []);

  const plans = [
    {
      name: "Starter",
      price: "97",
      icon: <GlowIcon icon={Zap} color="#06b6d4" />,
      features: [
        "AI Content: YouTube OR TikTok",
        "10 AI Video Credits / mo",
        "50 Verified Leads / month",
        "Standard Email Automation",
        "Custom Brand Voice"
      ],
      btnText: "Start Starter Plan"
    },
    {
      name: "Growth",
      price: "297",
      icon: <GlowIcon icon={Rocket} color="#7000ff" />,
      features: [
        "Multi-Platform (YT + TikTok)",
        "30 AI Video Credits / month",
        "250 Verified Leads / month",
        "Facebook Ad Lead Capture",
        "Automated Sales Chatbot",
        "Priority 24/7 Support"
      ],
      popular: true,
      btnText: "Scale with Growth"
    },
    {
      name: "Pro",
      price: "597",
      icon: <GlowIcon icon={Crown} color="#facc15" />,
      features: [
        "Social Mastery (YT+TT+FB)",
        "Unlimited AI Video Content",
        "Unlimited Lead Generation",
        "Facebook & Meta Ad Automation",
        "Whitelabel Client Dashboard",
        "Dedicated Account Manager"
      ],
      btnText: "Go Pro Unlimited"
    }
  ];

  const handlePayment = (name: string, price: string) => {
    setProcessingPlan({ name, price });
  };

  return (
    <div className="py-24 px-6 relative">
      <AnimatePresence>
        {processingPlan && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center"
          >
            <button 
              onClick={() => setProcessingPlan(null)}
              className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={24} className="text-white/60" />
            </button>

            <div className="w-20 h-20 mb-6 relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-t-brand-primary border-white/5 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
              />
              <div className="absolute inset-2 rounded-full bg-black flex items-center justify-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="w-8" />
              </div>
            </div>

            <h2 className="text-2xl font-display font-bold mb-2 tracking-tight">Complete Subscription</h2>
            <p className="text-white/40 max-w-sm mx-auto text-sm leading-relaxed mb-8">
              Securing connection for your <span className="text-white font-bold">{processingPlan.name}</span> plan (${processingPlan.price}/mo).
            </p>

            <div className="w-full max-w-sm bg-white/5 p-8 rounded-3xl border border-white/10 shadow-2xl">
              <PayPalButton 
                amount={processingPlan.price} 
                planName={processingPlan.name}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex items-center gap-2 px-5 py-2 text-[10px] font-bold text-white/40 tracking-widest uppercase">
                <ShieldCheck size={14} className="text-brand-primary" />
                Verified Merchant Service
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">Focus on Scale, Not Billing</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto italic">Everything is real. No hidden fees. Subscription-based growth for YT, TikTok & FB.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl flex flex-col relative transition-all ${
                plan.popular 
                  ? 'border-2 border-brand-primary/50 bg-brand-primary/5' 
                  : 'border border-white/10 bg-black/40'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-4 bg-brand-primary text-black text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                  Popular
                </div>
              )}
              
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-bold">{plan.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold font-display">$</span>
                    <span className="text-5xl font-display font-bold tracking-tight">{plan.price}</span>
                    <span className="text-xs text-gray-500 font-medium">/mo</span>
                  </div>
                  <div className="text-[10px] text-brand-primary font-bold mt-2 uppercase tracking-tight">
                    {plan.name === "Pro" ? "UNLIMITED SYSTEM" : `${plan.features[1].split(' ')[0]} LEADS / MO`}
                  </div>
                </div>
                <div className="group">
                  {plan.icon}
                </div>
              </div>

              <div className="space-y-3 mb-10 flex-grow">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-2 text-[13px] text-gray-400 font-medium">
                    <Check size={14} className="text-brand-primary mt-0.5 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handlePayment(plan.name, plan.price)}
                className={`w-full py-4 px-6 rounded-xl font-bold text-sm tracking-tight transition-all mb-6 ${
                  plan.popular 
                    ? 'bg-brand-primary text-black hover:bg-cyan-400 shadow-lg shadow-brand-primary/20' 
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {plan.btnText}
              </button>
              
              <div className="flex flex-col items-center gap-3">
                 <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner group">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5 drop-shadow-sm group-hover:scale-110 transition-transform" />
                 </div>
                 <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-black">Payments via PayPal</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Testimonials */}
        <section className="mt-32">
          <h2 className="text-center text-3xl font-display font-bold mb-16 text-white/80 italic">Trusted by 200+ Agencies</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                author: "Alex Rivers", 
                role: "CEO, GrowthFlow", 
                text: "SocioxAI literally replaced 3 full-time employees in my content department. The ROI is insane.",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=120&h=120&auto=format&fit=crop"
              },
              { 
                author: "Sarah Chen", 
                role: "Founder, Zenith Media", 
                text: "The Lead Engine is a game changer. We're getting qualified calls booked without lifting a finger.",
                avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=120&h=120&auto=format&fit=crop"
              },
              { 
                author: "Marcus Thorne", 
                role: "MD, ScaleScale", 
                text: "Futuristic UI, premium feels, and actual results. Best investment our agency made this year.",
                avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=120&h=120&auto=format&fit=crop"
              }
            ].map((t, i) => (
              <div key={i} className="glass-panel p-8 italic text-white/60 relative group hover:border-brand-primary/30 transition-colors">
                <span className="text-brand-primary text-6xl absolute -top-4 -left-2 opacity-20 group-hover:opacity-40 transition-opacity">"</span>
                <p className="mb-6 relative z-10 text-sm leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3 not-italic">
                  <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full bg-white/5 border border-white/10 object-cover" />
                  <div>
                    <div className="font-bold text-white text-sm">{t.author}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
