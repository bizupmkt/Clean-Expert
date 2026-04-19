import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

interface HeroProps {
  onStartBooking: () => void;
}

export default function Hero({ onStartBooking }: HeroProps) {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden min-h-[700px] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 bg-brand-accent/10 text-brand-accent font-black text-[10px] uppercase tracking-[0.3em] px-4 py-2 rounded-lg mb-8 border border-brand-accent/20">
            <Sparkles className="w-3.5 h-3.5" />
            Premium Professional
          </div>
          <h1 className="text-[88px] md:text-[120px] font-black tracking-[-0.05em] leading-[0.85] mb-10 text-white uppercase italic">
            Clean<br/>
            <span className="text-brand-accent not-italic">Expert</span>
          </h1>
          <p className="text-2xl text-brand-text-secondary mb-12 max-w-lg leading-relaxed font-medium">
            집이 아니라, <b className="text-white">삶의 컨디션을 바꿉니다.</b> <br />
            오늘 예약하면, 내일 깨끗해집니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <button 
              onClick={onStartBooking}
              className="px-10 py-6 bg-brand-accent text-brand-bg rounded-2xl font-black text-lg hover:brightness-110 transition-all shadow-2xl shadow-brand-accent/20 flex items-center gap-4 group uppercase tracking-tight"
            >
              지금 바로 예약하기
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <div className="flex items-center gap-3 px-5 py-3 bg-brand-card/50 border border-brand-border rounded-2xl backdrop-blur-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
              <span className="text-xs font-black text-red-400 uppercase tracking-widest">오늘 잔여 3자리</span>
            </div>
          </div>
          
          <div className="mt-20 flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col">
              <span className="text-3xl font-black">4.9 / 5.0</span>
              <span className="text-[10px] font-black text-brand-text-secondary uppercase tracking-widest mt-1">Average Rating</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black">12,400+</span>
              <span className="text-[10px] font-black text-brand-text-secondary uppercase tracking-widest mt-1">Homes Served</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black">30s</span>
              <span className="text-[10px] font-black text-brand-text-secondary uppercase tracking-widest mt-1">Booking Speed</span>
            </div>
          </div>
        </div>

        <div className="relative lg:h-[700px] group">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-accent/10 rounded-full blur-[120px] -z-10 group-hover:bg-brand-accent/20 transition-all duration-1000" />
          <img 
            src="https://picsum.photos/seed/elegant-clean/1400/1400" 
            alt="Pristine Design" 
            className="w-full h-full object-cover rounded-[3rem] border border-brand-border shadow-2xl skew-y-3 group-hover:skew-y-0 transition-all duration-700 brightness-75 group-hover:brightness-100"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
