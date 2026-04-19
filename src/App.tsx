/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, logout } from './lib/firebase';
import { UserProfile, UserRole } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2, Star, Clock, Heart } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'home' | 'booking' | 'admin'>('home');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        setUser(firebaseUser);
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        
        // Define admin emails - hardcode the user's email for this applet context
        const adminEmails = ['bluepia21@gmail.com'];
        const isEmailAdmin = firebaseUser.email && adminEmails.includes(firebaseUser.email);
        const role: UserRole = isEmailAdmin ? 'admin' : 'user';

        if (userDoc.exists()) {
          const existingProfile = userDoc.data() as UserProfile;
          // Sync role if it should be admin but isn't yet
          if (isEmailAdmin && existingProfile.role !== 'admin') {
            await setDoc(doc(db, 'users', firebaseUser.uid), { ...existingProfile, role: 'admin' }, { merge: true });
            setProfile({ ...existingProfile, role: 'admin' });
          } else {
            setProfile(existingProfile);
          }
        } else {
          // Create new profile
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            role,
            createdAt: serverTimestamp(),
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newProfile);
          setProfile(newProfile);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleBookingSuccess = () => {
    setView('home');
    alert('예약이 성공적으로 완료되었습니다!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <div className="flex flex-col items-center gap-4">
          <Sparkles className="w-12 h-12 text-brand-accent animate-pulse" />
          <p className="text-brand-text-secondary font-medium font-sans italic">브릴리언트한 공간을 준비중입니다...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-white font-sans selection:bg-brand-accent/20 selection:text-brand-accent">
      <Navbar 
        user={user} 
        profile={profile} 
        setView={setView} 
        currentView={view} 
      />

      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onStartBooking={() => setView('booking')} />
              
              {/* Features Section */}
              <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 uppercase">청소는 시간이 아니라 "결과"입니다</h2>
                    <p className="text-brand-text-secondary max-w-2xl mx-auto text-lg">
                      전문가가 들어가면, 집의 수준이 달라집니다. <br/>
                      단순히 먼지를 닦는 것이 아니라 쾌적한 삶의 가치를 전달합니다.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                      {
                        icon: <CheckCircle2 className="w-8 h-8 text-brand-accent" />,
                        title: "RESULT",
                        desc: "검증된 전문가가 최적화된 장비와 세제로 완벽한 청소를 보장합니다."
                      },
                      {
                        icon: <Clock className="w-8 h-8 text-brand-accent" />,
                        title: "ACCURACY",
                        desc: "약속한 시간에 맞춰 방문하여 체계적인 프로세스로 진행합니다."
                      },
                      {
                        icon: <Heart className="w-8 h-8 text-brand-accent" />,
                        title: "TRUST",
                        desc: "청소 후 불만족 시 A/S를 통해 끝까지 책임지고 해결해드립니다."
                      }
                    ].map((feature, i) => (
                      <div key={i} className="bg-brand-card p-10 rounded-[2rem] border border-brand-border hover:border-brand-accent/50 transition-all group">
                        <div className="mb-8 p-3 w-fit bg-brand-bg rounded-2xl border border-brand-border group-hover:scale-110 transition-transform">{feature.icon}</div>
                        <h3 className="text-xs font-black tracking-[0.2em] text-brand-accent mb-4">{feature.title}</h3>
                        <p className="text-brand-text-secondary leading-relaxed font-medium">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Trust Section */}
              <section className="py-32 px-6 border-t border-brand-border">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div>
                    <h2 className="text-4xl md:text-7xl font-extrabold tracking-tighter mb-10 leading-[0.9] uppercase">
                      Selected by <br />
                      3,000+ Clients
                    </h2>
                    <div className="space-y-8">
                      <div className="flex items-start gap-5">
                        <div className="bg-brand-accent/10 p-3 rounded-2xl">
                          <Star className="w-6 h-6 text-brand-accent fill-brand-accent" />
                        </div>
                        <div>
                          <p className="font-bold text-xl tracking-tight">평점 4.9 / 5.0</p>
                          <p className="text-brand-text-secondary">실제 이용 고객들의 생생한 후기가 증명합니다.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-5">
                        <div className="bg-emerald-500/10 p-3 rounded-2xl">
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        </div>
                        <div>
                          <p className="font-bold text-xl tracking-tight">100% 안심 서비스</p>
                          <p className="text-brand-text-secondary">신원 확인이 완료된 전문가만 파견합니다.</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-16 flex gap-12">
                      <div className="flex flex-col">
                        <span className="text-4xl font-extrabold text-white">4.9</span>
                        <span className="text-xs font-bold text-brand-text-secondary uppercase tracking-widest mt-1">Average Rating</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-4xl font-extrabold text-white">12.4k</span>
                        <span className="text-xs font-bold text-brand-text-secondary uppercase tracking-widest mt-1">Homes Cared</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-brand-accent/20 rounded-[3rem] blur-2xl group-hover:bg-brand-accent/30 transition-all" />
                    <img 
                      src="https://picsum.photos/seed/dark-cleaning/1200/900" 
                      alt="Premium cleaning" 
                      className="relative rounded-[2.5rem] border border-brand-border shadow-2xl object-cover aspect-[4/3] grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {view === 'booking' && (
            <motion.div
              key="booking"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="py-12"
            >
              <BookingForm 
                user={user} 
                onSuccess={handleBookingSuccess} 
                onCancel={() => setView('home')} 
              />
            </motion.div>
          )}

          {view === 'admin' && profile?.role === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12"
            >
              <AdminDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
