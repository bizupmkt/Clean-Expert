import React from 'react';
import { User } from 'firebase/auth';
import { UserProfile } from '../types';
import { auth, signInWithGoogle, logout } from '../lib/firebase';
import { Sparkles, LayoutDashboard, Calendar, LogIn, LogOut, Home } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: User | null;
  profile: UserProfile | null;
  setView: (view: 'home' | 'booking' | 'admin') => void;
  currentView: 'home' | 'booking' | 'admin';
}

export default function Navbar({ user, profile, setView, currentView }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setView('home')}
        >
          <div className="font-black text-2xl tracking-tighter uppercase flex items-center gap-1">
            CLEAN<span className="text-brand-accent">EXPERT</span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-2">
            <NavButton 
              active={currentView === 'home'} 
              onClick={() => setView('home')}
              label="홈"
            />
            <NavButton 
              active={currentView === 'booking'} 
              onClick={() => setView('booking')}
              label="예약하기"
            />
            {profile?.role === 'admin' && (
              <NavButton 
                active={currentView === 'admin'} 
                onClick={() => setView('admin')}
                label="관리자"
              />
            )}
          </div>

          <div className="h-4 w-px bg-brand-border hidden md:block" />

          {user ? (
            <div className="flex items-center gap-5">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-bold tracking-tight">{user.displayName}</span>
                <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest leading-none mt-1">{profile?.role} Access</span>
              </div>
              <button 
                onClick={logout}
                className="p-2.5 hover:bg-brand-card rounded-xl border border-transparent hover:border-brand-border transition-all text-brand-text-secondary hover:text-white"
                title="로그아웃"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button 
              onClick={signInWithGoogle}
              className="flex items-center gap-2 bg-brand-accent text-brand-bg px-6 py-2.5 rounded-xl font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-brand-accent/20"
            >
              로그인
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-[0.15em] transition-all",
        active 
          ? "bg-brand-accent/10 text-brand-accent border border-brand-accent/20" 
          : "text-brand-text-secondary hover:text-white border border-transparent"
      )}
    >
      {label}
    </button>
  );
}
