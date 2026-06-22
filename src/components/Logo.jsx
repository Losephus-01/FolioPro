import React from 'react';

export function LogoMark({ className = "w-8 h-9", ...props }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 36 42" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Top Bar (Light Cyan) */}
      <rect 
        x="12" 
        y="2" 
        width="24" 
        height="8" 
        rx="1.5" 
        fill="#E2F8FF" 
        className="transition-transform duration-300 ease-out origin-right group-hover:translate-x-0.5 group-hover:translate-y-[-0.5px]"
      />
      
      {/* Middle Bar & Stem (Electric Blue) */}
      <path 
        d="M0 13C0 12.4477 0.447715 12 1 12H35C35.5523 12 36 12.4477 36 13V19C36 19.5523 35.5523 20 35 20H12V30H0V13Z" 
        fill="#2563EB" 
        className="transition-transform duration-300 ease-out origin-center group-hover:scale-[1.02]"
      />
      
      {/* Bottom Bar (Deep Purple) */}
      <rect 
        x="0" 
        y="32" 
        width="12" 
        height="8" 
        rx="1.5" 
        fill="#6D28D9" 
        className="transition-transform duration-300 ease-out origin-left group-hover:translate-x-[-1px] group-hover:translate-y-[0.5px]"
      />
    </svg>
  );
}

export function Logo({ showText = true, className = "", ...props }) {
  return (
    <div className={`flex items-center space-x-2.5 ${className}`} {...props}>
      <LogoMark className="w-8 h-9" />
      {showText && (
        <span className="text-2.5xl font-extrabold tracking-tight text-zinc-200 select-none font-manrope transition-colors duration-300 group-hover:text-white">
          Pro
        </span>
      )}
    </div>
  );
}
