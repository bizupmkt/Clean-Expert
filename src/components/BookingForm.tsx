import { useState } from 'react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Calendar as CalendarIcon, Clock, Phone, User as UserIcon, CheckCircle2, ArrowLeft } from 'lucide-react';
import { format, addDays, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { signInWithGoogle } from '../lib/firebase';

interface BookingFormProps {
  user: User | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const TIME_SLOTS = [
  '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '18:00'
];

export default function BookingForm({ user, onSuccess, onCancel }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    userName: user?.displayName || '',
    phoneNumber: '',
    date: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    timeSlot: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  // Generate next 14 days
  const dates = Array.from({ length: 14 }).map((_, i) => addDays(new Date(), i + 1));

  const handleSubmit = async () => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    
    if (!formData.phoneNumber || !formData.date || !formData.timeSlot) {
      alert('모든 필수 항목을 입력해주세요.');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        userId: user.uid,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      onSuccess();
    } catch (error) {
      console.error('Booking failed', error);
      alert('예약 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <button 
        onClick={onCancel}
        className="flex items-center gap-2 text-brand-text-secondary hover:text-white mb-10 transition-colors group uppercase font-black text-xs tracking-widest"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        돌아가기
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left: Info */}
        <div className="lg:col-span-1">
          <h2 className="text-4xl font-extrabold tracking-tighter mb-8 leading-none uppercase italic">Quick<br/>Booking</h2>
          <p className="text-brand-text-secondary mb-10 leading-relaxed font-medium">
            원하는 날짜와 시간을 선택해주세요. <br/>
            전문 매니저가 연락드려 상세 내용을 안내해드립니다.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-5 text-brand-text-secondary">
              <div className="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center text-brand-accent font-black border border-brand-border">1</div>
              <p className="text-sm font-bold uppercase tracking-wider">날짜와 시간 선택</p>
            </div>
            <div className="flex items-center gap-5 text-brand-text-secondary">
              <div className="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center text-brand-accent font-black border border-brand-border">2</div>
              <p className="text-sm font-bold uppercase tracking-wider">연락처 정보 입력</p>
            </div>
            <div className="flex items-center gap-5 text-brand-text-secondary">
              <div className="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center text-brand-accent font-black border border-brand-border">3</div>
              <p className="text-sm font-bold uppercase tracking-wider">마스터 배정 및 확정</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-brand-card border border-brand-border rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent mb-8 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" />
              SELECT DATE
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
              {dates.map((d) => {
                const dateStr = format(d, 'yyyy-MM-dd');
                const isSelected = formData.date === dateStr;
                return (
                  <button
                    key={dateStr}
                    onClick={() => setFormData({ ...formData, date: dateStr })}
                    className={cn(
                      "flex flex-col items-center py-4 px-2 rounded-2xl border transition-all",
                      isSelected 
                        ? "bg-brand-accent border-brand-accent text-brand-bg shadow-xl shadow-brand-accent/30 scale-105 z-10" 
                        : "bg-brand-bg border-brand-border hover:border-brand-accent/40 text-brand-text-secondary"
                    )}
                  >
                    <span className="text-[9px] uppercase font-black tracking-widest opacity-70 mb-1">
                      {format(d, 'EEE', { locale: ko })}
                    </span>
                    <span className="text-xl font-black">{format(d, 'd')}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-brand-card border border-brand-border rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent mb-8 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              SELECT TIME
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setFormData({ ...formData, timeSlot: slot })}
                  className={cn(
                    "px-4 py-4 rounded-2xl border font-black text-sm transition-all uppercase",
                    formData.timeSlot === slot
                      ? "bg-brand-accent border-brand-accent text-brand-bg shadow-xl shadow-brand-accent/30"
                      : "bg-brand-bg border-brand-border hover:border-brand-accent/40 text-brand-text-secondary"
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </section>

          <section className="bg-brand-card border border-brand-border rounded-[2.5rem] p-8 shadow-2xl space-y-10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              YOUR INFORMATION
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-text-secondary ml-1">이름</label>
                <div className="relative">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                  <input 
                    type="text"
                    value={formData.userName}
                    onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                    className="w-full pl-14 pr-6 py-5 bg-brand-bg border border-brand-border rounded-2xl focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all placeholder:text-brand-text-secondary/30"
                    placeholder="성함을 입력해주세요"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-text-secondary ml-1">연락처</label>
                <div className="relative">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-secondary" />
                  <input 
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full pl-14 pr-6 py-5 bg-brand-bg border border-brand-border rounded-2xl focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all placeholder:text-brand-text-secondary/30"
                    placeholder="010-0000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-text-secondary ml-1">추가 요청사항</label>
                <textarea 
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-6 py-5 bg-brand-bg border border-brand-border rounded-2xl focus:ring-1 focus:ring-brand-accent focus:outline-none transition-all min-h-[140px] placeholder:text-brand-text-secondary/30"
                  placeholder="현관 비밀번호 등 필요한 전달사항을 적어주세요"
                />
              </div>
            </div>
          </section>

          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-6 bg-brand-accent text-brand-bg rounded-[2rem] font-black text-xl hover:brightness-110 transition-all shadow-2xl shadow-brand-accent/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 uppercase tracking-tighter"
          >
            {loading ? (
              <div className="w-7 h-7 border-2 border-brand-bg/30 border-t-brand-bg rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle2 className="w-7 h-7" />
                예약 완료하기
              </>
            )}
          </button>
          
          <p className="text-center text-brand-text-secondary text-[10px] font-bold uppercase tracking-widest">
            SECURE CHECKOUT - PRIVACY POLICY APPLIES
          </p>
        </div>
      </div>
    </div>
  );
}
