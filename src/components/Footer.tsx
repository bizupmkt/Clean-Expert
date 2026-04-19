import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-bg text-brand-text-secondary py-20 px-6 border-t border-brand-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center gap-10 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
          <div className="font-black text-xl tracking-tighter uppercase text-white">
            CLEAN<span className="text-brand-accent">EXPERT</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
            <span>가정방문 청소 전문</span>
            <span className="w-1 h-1 bg-brand-border rounded-full" />
            <span>광주 전지역 출장 가능</span>
            <span className="w-1 h-1 bg-brand-border rounded-full" />
            <span>Premium Home Care</span>
          </div>
        </div>

        <div className="flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em]">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors">YouTube</a>
          <div className="h-4 w-px bg-brand-border" />
          <span className="text-white">CS 1588-1234</span>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand-border/30 flex justify-between items-center">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">© 2026 Admin Panel Secured</p>
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">SEO OPTIMIZED CLEAN EXPERT</p>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-zinc-700 hover:text-white transition-all transform hover:-translate-y-1">
      {icon}
    </a>
  );
}
