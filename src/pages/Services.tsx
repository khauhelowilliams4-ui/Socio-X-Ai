import { motion } from "motion/react";
import { Cpu, Target, MessageSquare } from "lucide-react";
import GlowIcon from "../components/GlowIcon";

export default function Services() {
  const systems = [
    {
      id: "content",
      title: "AI Content Engine",
      desc: "An autonomous creative studio that never sleeps. Generate a month's worth of content in minutes.",
      features: ["Multi-platform posts (IG, X, LinkedIn)", "Smart captions & hashtag research", "Trend-aware video scripts", "DALL-E 3 Image generation"],
      icon: <GlowIcon icon={Cpu} color="#06b6d4" />,
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      id: "leads",
      title: "AI Lead Engine",
      desc: "The ultimately automated hunter. Scale your outreach from zero to hyper-personalized at scale.",
      features: ["Niche-specific lead sourcing", "AI-personalized outreach messages", "Automated DM and Email sequences", "Lead qualification scoring"],
      icon: <GlowIcon icon={Target} color="#7000ff" />,
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      id: "sales",
      title: "AI Sales Engine",
      desc: "Your elite digital sales closer. Handle inquiries, overcome objections, and book meetings 24/7.",
      features: ["Intelligent chatbot integration", "Auto-reply scripts for leads", "Appointment setting logic", "Objection handling database"],
      icon: <GlowIcon icon={MessageSquare} color="#34d399" />,
      color: "from-emerald-500/20 to-teal-500/20"
    }
  ];

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Autonomous Systems</h1>
          <p className="text-white/40 text-xl max-w-2xl leading-relaxed">
            Our proprietary AI engines are more than just scripts. They are digital employees built to scale your agency.
          </p>
        </div>

        <div className="grid gap-6">
          {systems.map((system, i) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row gap-10 items-center hover:border-brand-primary/50 transition-all`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  {system.icon}
                  <h2 className="text-2xl font-display font-bold">{system.title}</h2>
                </div>
                <p className="text-gray-400 mb-8 leading-relaxed max-w-xl">
                  {system.desc}
                </p>
                <div className="grid sm:grid-cols-2 gap-y-3 gap-x-8">
                  {system.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-gray-400 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary opacity-50" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              <div className="hidden md:flex w-1/4 aspect-square rounded-2xl bg-black/40 border border-white/5 items-center justify-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <Cpu className="text-brand-primary/40 group-hover:text-brand-primary transition-colors" size={60} strokeWidth={1} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
