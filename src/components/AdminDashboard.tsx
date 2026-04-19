import { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { Booking } from '../types';
import { Calendar, Clock, Phone, User, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '../lib/utils';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'cancelled'>('all');

  useEffect(() => {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Booking[];
      setBookings(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const updateStatus = async (id: string, status: Booking['status']) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { 
        status,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Update failed', error);
      alert('상태 업데이트에 실패했습니다.');
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.userName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.phoneNumber.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || b.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 flex justify-center">
        <div className="w-8 h-8 border-4 border-brand-accent/30 border-t-brand-accent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
        <div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 italic uppercase">Reservations</h1>
          <p className="text-brand-text-secondary font-bold uppercase tracking-[0.2em] text-xs">System Administration Dashboard</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 items-stretch sm:items-center">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text-secondary" />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="이름 또는 전화번호 검색"
                className="w-full pl-12 pr-6 py-3 bg-brand-card border border-brand-border rounded-xl text-sm focus:ring-1 focus:ring-brand-accent outline-none placeholder:text-brand-text-secondary/30"
              />
            </div>
            
            <div className="flex items-center gap-1 bg-brand-card p-1 rounded-xl border border-brand-border">
              {(['all', 'pending', 'completed', 'cancelled'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={cn(
                    "px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                    filterStatus === status 
                      ? "bg-brand-accent text-brand-bg shadow-lg shadow-brand-accent/20" 
                      : "text-brand-text-secondary hover:text-white"
                  )}
                >
                  {status === 'all' ? '전체' : 
                   status === 'pending' ? '대기' : 
                   status === 'completed' ? '완료' : '취소'}
                </button>
              ))}
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBookings.length === 0 ? (
          <div className="col-span-full py-32 text-center animate-in fade-in zoom-in duration-500">
            <div className="bg-brand-card w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border border-brand-border">
              <Filter className="w-10 h-10 text-brand-text-secondary opacity-30" />
            </div>
            <p className="text-brand-text-secondary font-black uppercase tracking-[0.3em] text-xs">No records found</p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-brand-card border border-brand-border p-8 rounded-[2.5rem] shadow-xl hover:border-brand-accent/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border",
                    booking.status === 'pending' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                    booking.status === 'completed' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                    "bg-red-500/10 text-red-500 border-red-500/20"
                  )}>
                    {booking.status}
                  </div>
                  <span className="text-[10px] font-black text-brand-text-secondary uppercase tracking-widest opacity-50">
                    {booking.createdAt ? format(booking.createdAt.toDate(), 'yy.MM.dd') : '-'}
                  </span>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center">
                      <User className="w-5 h-5 text-brand-text-secondary" />
                    </div>
                    <span className="font-black text-lg tracking-tight uppercase">{booking.userName}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-brand-text-secondary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-brand-text-secondary font-bold tracking-wider">{booking.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-black text-base block leading-none mb-1 uppercase tracking-tight">
                        {format(new Date(booking.date), 'yyyy.MM.dd (EEE)', { locale: ko })}
                      </span>
                      <div className="flex items-center gap-1 text-brand-text-secondary text-[10px] font-black uppercase tracking-widest">
                        <Clock className="w-3.5 h-3.5" />
                        {booking.timeSlot}
                      </div>
                    </div>
                  </div>
                </div>

                {booking.notes && (
                  <div className="bg-brand-bg/50 p-5 rounded-2xl mb-8 border border-brand-border">
                    <p className="text-[10px] text-brand-accent font-black uppercase tracking-widest mb-3 leading-none underline decoration-brand-accent/30 underline-offset-4">Requirements</p>
                    <p className="text-sm text-brand-text-secondary italic leading-relaxed">{booking.notes}</p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-brand-border">
                {booking.status === 'pending' ? (
                  <>
                    <button 
                      onClick={() => updateStatus(booking.id, 'completed')}
                      className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-xl py-3 text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all active:scale-95"
                    >
                      <CheckCircle className="w-4 h-4" />
                      COMPLETE
                    </button>
                    <button 
                      onClick={() => updateStatus(booking.id, 'cancelled')}
                      className="flex-1 flex items-center justify-center gap-2 bg-brand-bg border border-brand-border text-white rounded-xl py-3 text-[10px] font-black uppercase tracking-widest hover:bg-red-950/20 hover:border-red-500/30 transition-all active:scale-95"
                    >
                      <XCircle className="w-4 h-4" />
                      CANCEL
                    </button>
                  </>
                ) : (
                   <button 
                    onClick={() => updateStatus(booking.id, 'pending')}
                    className="w-full text-center text-[10px] font-black uppercase tracking-[0.2em] text-brand-text-secondary hover:text-white py-2 transition-all"
                  >
                    Reset to Pending
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
