import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Cpu, Target, MessageSquare, Loader2, RefreshCw, Send, CheckCircle2, History } from "lucide-react";
import { generateContent, generateLeads, generateSalesBot, OnboardingData } from "../services/geminiService";

export default function Dashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = React.useState<OnboardingData | null>(null);
  const [activeTab, setActiveTab] = React.useState<"content" | "leads" | "sales">("content");
  const [isLoading, setIsLoading] = React.useState(false);
  const [results, setResults] = React.useState<{
    content: any[],
    leads: any[],
    sales: any[]
  }>({
    content: [],
    leads: [],
    sales: []
  });

  React.useEffect(() => {
    const data = localStorage.getItem("socioxai_data");
    if (!data) {
      navigate("/onboarding");
      return;
    }
    setUserData(JSON.parse(data));
  }, [navigate]);

  const runEngine = async () => {
    if (!userData) return;
    setIsLoading(true);
    try {
      const [c, l, s] = await Promise.all([
        generateContent(userData),
        generateLeads(userData),
        generateSalesBot(userData)
      ]);
      setResults({ content: c, leads: l, sales: s });
    } catch (error) {
      console.error(error);
      alert("AI Engine encountered an error. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: "content", label: "Content Engine", icon: <Cpu size={18} />, color: "text-blue-400" },
    { id: "leads", label: "Lead Engine", icon: <Target size={18} />, color: "text-purple-400" },
    { id: "sales", label: "Sales Engine", icon: <MessageSquare size={18} />, color: "text-green-400" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("socioxai_data");
    navigate("/onboarding");
  };

  if (!userData) return null;

  return (
    <div className="min-h-screen bg-bg-dark py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">SocioxAI Control Center</h1>
            <p className="text-gray-400">Managing automation for <span className="text-brand-primary">{userData.businessName}</span></p>
          </div>
          <button 
            onClick={runEngine}
            disabled={isLoading}
            className="btn-primary flex items-center gap-3 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <RefreshCw size={20} />}
            {results.content.length > 0 ? "Re-sync Engines" : "Initiate Full Automation"}
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar / Engine Selection */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/30 px-4">Active Engines</h3>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${
                  activeTab === tab.id 
                    ? "bg-white/10 border-white/20 shadow-lg" 
                    : "bg-transparent border-transparent hover:bg-white/5 opacity-50"
                }`}
              >
                <div className={`${tab.color}`}>{tab.icon}</div>
                <span className="font-semibold text-sm">{tab.label}</span>
                {results[tab.id as keyof typeof results].length > 0 && (
                   <CheckCircle2 size={16} className="ml-auto text-green-500" />
                )}
              </button>
            ))}
            
            <div className="glass-panel p-6 mt-8">
               <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4 flex items-center gap-2">
                 <History size={14} /> Automation Health
               </h4>
               <div className="space-y-4">
                 <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary w-4/5" />
                 </div>
                 <p className="text-[10px] text-white/40 italic leading-relaxed">
                   AI Model Gemini Pro is currently operating at 98% efficiency. 
                 </p>
               </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full mt-4 p-4 rounded-2xl border border-white/5 text-xs text-white/20 hover:text-red-400 hover:border-red-400/20 transition-all uppercase tracking-widest font-bold"
            >
              Reset Terminal Data
            </button>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
             <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[60vh] flex flex-col items-center justify-center text-center p-12 glass-panel"
                  >
                    <Loader2 className="animate-spin text-brand-primary mb-6" size={48} />
                    <h2 className="text-2xl font-display font-bold mb-4">Processing Neural Data...</h2>
                    <p className="text-white/40 max-w-sm">
                      Our engines are crafting your custom content, personas, and sales scripts based on your unique onboarding profile.
                    </p>
                  </motion.div>
                ) : results[activeTab].length > 0 ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="grid gap-6"
                  >
                    {activeTab === "content" && results.content.map((item, i) => (
                      <div key={i} className="glass-panel p-6 flex flex-col md:flex-row gap-6 hover:border-brand-primary/30 transition-colors group">
                        <div className="w-full md:w-48 aspect-square relative rounded-xl border border-white/5 overflow-hidden group">
                           {/* Simulated AI Image Preview */}
                           <img 
                              src={`https://picsum.photos/seed/${item.title}/400/400`} 
                              alt="Generated Visual" 
                              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                           <div className="absolute bottom-3 left-3 flex items-center gap-2">
                             <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center p-1 shadow-lg">
                                {item.platform?.toLowerCase().includes("instagram") && <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="IG" className="w-full h-full" />}
                                {item.platform?.toLowerCase().includes("twitter") && <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg" alt="X" className="w-full h-full" />}
                                {item.platform?.toLowerCase().includes("linkedin") && <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn" className="w-full h-full" />}
                             </div>
                           </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-[10px] font-bold bg-white text-black px-2 py-0.5 rounded shadow-sm uppercase tracking-widest">
                              {item.platform || "Platform Optimized"}
                            </span>
                          </div>
                          <h4 className="font-bold text-xl mb-4 group-hover:text-brand-primary transition-colors">{item.title}</h4>
                          <p className="text-white/60 text-sm italic mb-6 leading-relaxed bg-white/5 p-4 rounded-lg border-l-2 border-brand-primary">
                            "{item.caption}"
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.hashtags?.map((h: string, j: number) => (
                              <span key={j} className="text-[9px] font-mono bg-white/5 px-2 py-1 rounded border border-white/10 text-brand-primary/80 uppercase">
                                {h.startsWith("#") ? h : `#${h}`}
                              </span>
                            ))}
                          </div>
                        </div>
                        <button className="self-end md:self-center p-4 bg-white/5 rounded-full hover:bg-brand-primary hover:text-black transition-all shadow-xl hover:shadow-brand-primary/20">
                          <Send size={20} />
                        </button>
                      </div>
                    ))}

                    {activeTab === "leads" && results.leads.map((item, i) => (
                      <div key={i} className="glass-panel p-8 border-l-4 border-l-purple-500">
                        <h4 className="font-bold text-xl mb-6 text-purple-400 capitalize">{item.persona}</h4>
                        <div className="bg-black/40 p-6 rounded-xl border border-white/5 mb-6">
                           <p className="text-sm text-white/80 font-mono whitespace-pre-wrap leading-relaxed">{item.outreachMessage}</p>
                        </div>
                        <div className="flex justify-end gap-4">
                           <button className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors">Copy Message</button>
                           <button className="text-xs uppercase tracking-widest text-purple-400 font-bold">Initiate Outreach</button>
                        </div>
                      </div>
                    ))}

                    {activeTab === "sales" && results.sales.map((item, i) => (
                      <div key={i} className="space-y-4">
                         <div className="flex justify-end">
                            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tr-none max-w-sm text-sm text-white/60 italic">
                               {item.question}
                            </div>
                         </div>
                         <div className="flex justify-start">
                            <div className="bg-brand-primary/10 border border-brand-primary/20 p-4 rounded-2xl rounded-tl-none max-w-md text-sm">
                               <div className="text-[10px] font-bold text-brand-primary uppercase mb-2">Automated Agent Response</div>
                               {item.response}
                            </div>
                         </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="h-[60vh] flex flex-col items-center justify-center text-center p-12 glass-panel border-dashed border-white/10"
                  >
                    <Zap className="text-white/20 mb-6" size={64} />
                    <h2 className="text-2xl font-display font-bold mb-4">Engines Standby</h2>
                    <p className="text-white/40 max-w-sm mb-10">
                      We have your onboarding profile. Launch the full automation to generate your initial strategy.
                    </p>
                    <button onClick={runEngine} className="btn-primary">
                      Initiate All Engines
                    </button>
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
