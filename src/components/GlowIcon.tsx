import React from "react";
import { LucideIcon } from "lucide-react";

interface GlowIconProps {
  icon: LucideIcon;
  color?: string;
  size?: number;
  className?: string;
}

export default function GlowIcon({ icon: Icon, color = "var(--color-brand-primary)", size = 20, className = "" }: GlowIconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Hexagon/Shape */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: "blur(8px)"
        }}
      />
      
      <div className="relative z-10 w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 overflow-hidden group-hover:border-brand-primary/50 transition-all">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
          <svg width="100%" height="100%" viewBox="0 0 40 40">
            <path d="M0 0 L40 40 M40 0 L0 40" stroke={color} strokeWidth="0.5" fill="none" />
          </svg>
        </div>
        
        <Icon size={size} className="relative z-10 transition-transform group-hover:scale-110" style={{ color }} />
      </div>
    </div>
  );
}
