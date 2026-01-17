import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 w-full mt-20 border-t border-white/10 py-10" 
            style={{ background: 'rgba(3, 0, 20, 0.9)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Horizontal Container */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

          {/* LEFT: Branding - Forced Left */}
          <div className="flex flex-col gap-1 text-left min-w-[200px]">
            <h2 className="text-2xl font-black text-white tracking-tighter uppercase">
              ACM-W <span className="text-[#3b82f6]">Manipal</span>
            </h2>
            <p className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase">
              Empowering Women in Tech
            </p>
          </div>

          {/* CENTER: Focus Areas - Forced Center */}
          <div className="flex flex-col gap-4 items-center text-center flex-1">
            <h3 className="text-white font-bold uppercase text-[11px] tracking-[0.5em] mb-1 opacity-90">
              Focus Areas
            </h3>
            <div className="flex flex-col items-center gap-2 text-gray-400 text-xs font-medium">
              <div className="flex items-center gap-4">
                <span className="hover:text-[#3b82f6] transition-colors">Technical Workshops</span>
                <span className="text-[#3b82f6] text-[10px]">●</span>
                <span className="hover:text-[#3b82f6] transition-colors">Speaker Sessions</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="hover:text-[#3b82f6] transition-colors">Hackathons & Competitions</span>
                <span className="text-[#3b82f6] text-[10px]">●</span>
                <span className="hover:text-[#3b82f6] transition-colors">Mentorship & Community</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Socials - Forced Right */}
          <div className="flex flex-col items-start md:items-end gap-4 min-w-[200px]">
            <div className="flex gap-8 items-center md:justify-end">
              <a href="https://instagram.com/acmwmanipal" target="_blank" rel="noreferrer" 
                 className="hover:text-[#3b82f6] text-gray-300 transition-all flex items-center gap-2">
                <Instagram size={18} />
                <span className="text-[10px] font-black tracking-widest uppercase">Instagram</span>
              </a>
              <a href="https://linkedin.com/company/acmwmanipal" target="_blank" rel="noreferrer" 
                 className="hover:text-[#3b82f6] text-gray-300 transition-all flex items-center gap-2">
                <Linkedin size={18} />
                <span className="text-[10px] font-black tracking-widest uppercase">LinkedIn</span>
              </a>
            </div>
            <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity md:justify-end">
              <Mail size={16} className="text-[#3b82f6]" />
              <a href="mailto:acmw.manipal@gmail.com" className="text-gray-400 text-xs font-bold tracking-tight">
                acmw.manipal@gmail.com
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-[9px] uppercase tracking-[0.6em]">
            © 2026 ACM-W Manipal Chapter. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}