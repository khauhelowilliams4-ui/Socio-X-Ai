import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Building2, Users, Briefcase, Globe, Mail, ArrowRight } from "lucide-react";

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    businessName: "",
    industry: "",
    targetAudience: "",
    socialLinks: "",
    email: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      localStorage.setItem("socioxai_data", JSON.stringify(formData));
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen py-24 px-6 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="mb-12 text-center">
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-1 rounded-full transition-all ${
                  s === step ? 'w-12 bg-brand-primary' : 'w-4 bg-white/10'
                }`} 
              />
            ))}
          </div>
          <h1 className="text-4xl font-display font-bold">Initialize Systems</h1>
          <p className="text-gray-400 mt-2">Feed our AI the data it needs to start your automation.</p>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-8 md:p-12 shadow-2xl"
        >
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                  <Building2 size={14} /> Business Identity
                </label>
                <input
                  type="text"
                  name="businessName"
                  placeholder="e.g. NeoScale Dynamics"
                  value={formData.businessName}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                  <Briefcase size={14} /> Industry / Niche
                </label>
                <input
                  type="text"
                  name="industry"
                  placeholder="e.g. AI SaaS, Fitness Tech, Luxury Travel"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                  <Users size={14} /> Target Audience
                </label>
                <textarea
                  name="targetAudience"
                  rows={3}
                  placeholder="e.g. B2B SaaS Founders, 25-40, searching for scale..."
                  value={formData.targetAudience}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg focus:outline-none focus:border-brand-primary transition-colors resize-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                   Reach & Social
                </label>
                <input
                  type="text"
                  name="socialLinks"
                   placeholder="Main handles or website URL"
                  value={formData.socialLinks}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50 mb-4">
                  <Mail size={14} /> Delivery Email
                </label>
                <p className="text-xs text-white/30 mb-4">Where should the AI send the automation logs and reports?</p>
                <input
                  type="email"
                  name="email"
                  placeholder="alex@neoscale.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
              <div className="p-4 bg-brand-primary/5 rounded-xl border border-brand-primary/20">
                <p className="text-sm text-brand-primary leading-relaxed">
                  By clicking Launch, our Content, Lead, and Sales engines will begin processing based on your inputs. Status will be visible in your dashboard.
                </p>
              </div>
            </div>
          )}

          <button 
            onClick={handleNext}
            disabled={!formData.businessName && step === 1}
            className="btn-primary w-full mt-10 flex items-center justify-center gap-2"
          >
            {step === 3 ? "Launch Systems" : "Next Step"} <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
