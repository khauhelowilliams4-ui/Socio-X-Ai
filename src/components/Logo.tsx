import React from "react";

export default function Logo({ size = 32, className = "" }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f2ff" />
          <stop offset="50%" stopColor="#7000ff" />
          <stop offset="100%" stopColor="#00f2ff" />
        </linearGradient>
        
        <filter id="hyper-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Tech Ring - Enlarged */}
      <circle cx="50" cy="50" r="49" stroke="#ffffff" strokeWidth="0.75" strokeOpacity="0.15" />
      <circle cx="50" cy="50" r="46" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 15" strokeOpacity="0.25">
        <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="40s" repeatCount="indefinite" />
      </circle>

      {/* Rotating Hexagonal Aperture - Enlarged */}
      <g filter="url(#hyper-glow)">
        <path 
          d="M50 8 L88 30 L88 70 L50 92 L12 70 L12 30 Z" 
          fill="none" 
          stroke="url(#neural-gradient)" 
          strokeWidth="2.5" 
          strokeDasharray="80 20"
        >
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="18s" repeatCount="indefinite" />
        </path>

        <path 
          d="M50 20 L77 35 L77 65 L50 80 L23 65 L23 35 Z" 
          fill="none" 
          stroke="url(#neural-gradient)" 
          strokeWidth="1.5" 
          opacity="0.7"
        >
          <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="12s" repeatCount="indefinite" />
        </path>
      </g>

      {/* Central Identity Node - Significantly Enlarged Text */}
      <g>
        <circle cx="50" cy="50" r="22" fill="url(#neural-gradient)" opacity="0.15" className="animate-pulse" />
        
        <text 
          x="50" 
          y="58" 
          textAnchor="middle" 
          fill="white" 
          fontSize="32" 
          fontWeight="900" 
          fontFamily="Inter, sans-serif"
          letterSpacing="-2"
          filter="url(#hyper-glow)"
          style={{ userSelect: 'none' }}
        >
          SX
        </text>
        
        {/* Orbital Particles - Wider path */}
        <circle cx="50" cy="15" r="2" fill="#00f2ff">
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle cx="50" cy="85" r="2" fill="#7000ff">
          <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="8s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}
