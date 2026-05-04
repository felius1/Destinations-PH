import { useParams, useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '@/src/data/tours';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palmtree, CheckCircle, CreditCard, User, Mail, Phone, Users as UsersIcon, Calendar, ArrowRight, MapPin } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function BookingPage() {
  const { destId, tourId } = useParams();
  const navigate = useNavigate();
  const destination = DESTINATIONS.find(d => d.id === destId);
  const tour = destination?.tours.find(t => t.id === tourId);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 1,
    date: '',
    location: 'manila' as 'manila' | 'province'
  });

  const currentPrice = tour ? (formData.location === 'manila' ? tour.priceManila : tour.priceProvince) : 0;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      // Simulate booking process
      setTimeout(() => {
        setLoading(false);
        setStep(4); // Success step
        console.log("SIMULATED EMAIL: Booking details sent to admin@destinationsph.com", {
            to: "admin@destinationsph.com",
            subject: "New Booking Received!",
            body: `New booking for ${tour?.name} from ${formData.name}. Guests: ${formData.guests}`
        });
      }, 2000);
    }
  };

  if (!destination || !tour) return <div>Data error</div>;

  return (
    <main className="pt-32 pb-24 px-6 min-h-screen bg-tropical-white">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Complete Your Booking</h1>
            <p className="text-slate-500">You're just a few steps away from your next island adventure.</p>
        </div>

        {/* Progres Bar */}
        <div className="flex items-center justify-center gap-4 mb-16 px-4">
            {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${step >= i ? 'bg-brand-secondary text-white ring-4 ring-brand-primary/20 shadow-lg' : 'bg-slate-200 text-slate-400'}`}>
                        {step > i ? <CheckCircle className="w-5 h-5" /> : i}
                    </div>
                    {i < 3 && <div className={`w-12 h-0.5 mx-2 rounded-full transition-all duration-500 ${step > i ? 'bg-brand-secondary' : 'bg-slate-200'}`} />}
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form Side */}
            <div className="lg:col-span-3">
                <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl border border-slate-100">
                   <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <User className="text-brand-secondary" /> Personal Details
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                        className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all text-slate-900"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({...formData, email: e.target.value})}
                                            className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all text-slate-900"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
                                        <input
                                            required
                                            type="tel"
                                            value={formData.phone}
                                            onChange={e => setFormData({...formData, phone: e.target.value})}
                                            className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all text-slate-900"
                                            placeholder="+63"
                                        />
                                    </div>
                                </div>
                                <button className="w-full bg-slate-900 text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all mt-8">
                                    Next Step <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-8"
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <Calendar className="text-brand-secondary" /> Trip Details
                            </h2>
                            
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">Number of Guests</label>
                                <div className="flex items-center gap-4">
                                    <button
                                      type="button"
                                      onClick={() => setFormData({...formData, guests: Math.max(1, formData.guests - 1)})}
                                      className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-600 hover:bg-slate-200 transition-all"
                                    >
                                        -
                                    </button>
                                    <div className="flex-1 bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center font-bold text-xl">
                                        {formData.guests} {formData.guests === 1 ? 'Guest' : 'Guests'}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setFormData({...formData, guests: formData.guests + 1})}
                                      className="w-14 h-14 rounded-2xl bg-brand-primary/20 flex items-center justify-center text-xl font-bold text-brand-secondary hover:bg-brand-primary/30 transition-all"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">Select Schedule</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {tour.schedules.map((date) => (
                                        <button
                                          key={date}
                                          type="button"
                                          onClick={() => setFormData({ ...formData, date })}
                                          className={cn(
                                            "p-4 rounded-2xl border transition-all text-left font-bold text-sm",
                                            formData.date === date ? "bg-brand-primary/10 border-brand-secondary text-brand-secondary shadow-md" : "bg-slate-50 border-slate-100 text-slate-500 hover:border-slate-200"
                                          )}
                                        >
                                            {date}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">Pick up Location / Rate</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                     <button
                                          type="button"
                                          onClick={() => setFormData({ ...formData, location: 'manila' })}
                                          className={cn(
                                            "p-4 rounded-2xl border transition-all text-left",
                                            formData.location === 'manila' ? "bg-brand-primary/10 border-brand-secondary" : "bg-slate-50 border-slate-100"
                                          )}
                                        >
                                            <div className="flex items-center gap-2">
                                                <MapPin className={cn("w-4 h-4", formData.location === 'manila' ? "text-brand-secondary" : "text-slate-400")} />
                                                <p className={cn("font-bold text-sm", formData.location === 'manila' ? "text-brand-secondary" : "text-slate-700")}>Manila Rate</p>
                                            </div>
                                            <p className="text-xs text-slate-400 mt-1 ml-6">PHP {tour.priceManila.toLocaleString()} / head</p>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setFormData({ ...formData, location: 'province' })}
                                          className={cn(
                                            "p-4 rounded-2xl border transition-all text-left",
                                            formData.location === 'province' ? "bg-brand-primary/10 border-brand-secondary" : "bg-slate-50 border-slate-100"
                                          )}
                                        >
                                             <div className="flex items-center gap-2">
                                                <MapPin className={cn("w-4 h-4", formData.location === 'province' ? "text-brand-secondary" : "text-slate-400")} />
                                                <p className={cn("font-bold text-sm", formData.location === 'province' ? "text-brand-secondary" : "text-slate-700")}>Province Rate</p>
                                            </div>
                                            <p className="text-xs text-slate-400 mt-1 ml-6">Lucena/SP/Batangas (₱{tour.priceProvince.toLocaleString()})</p>
                                        </button>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                  type="button"
                                  onClick={() => setStep(1)}
                                  className="flex-1 bg-slate-100 text-slate-600 py-5 rounded-3xl font-bold hover:bg-slate-200 transition-all"
                                >
                                    Back
                                </button>
                                <button 
                                    onClick={() => setStep(3)}
                                    disabled={!formData.date}
                                    className="flex-[2] bg-slate-900 text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
                                >
                                    Next Step <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                        >
                            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <CreditCard className="text-brand-secondary" /> Payment Method
                            </h2>
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <button type="button" className="p-6 rounded-3xl border-2 border-brand-secondary bg-brand-primary/5 flex flex-col items-center gap-2">
                                        <CreditCard className="text-brand-secondary" />
                                        <span className="font-bold text-slate-900">Card</span>
                                    </button>
                                    <button type="button" className="p-6 rounded-3xl border border-slate-100 bg-slate-50/50 flex flex-col items-center gap-2 text-slate-400 opacity-50 grayscale cursor-not-allowed">
                                        <Palmtree />
                                        <span className="font-bold">E-Wallet</span>
                                    </button>
                                </div>

                                <div className="p-6 glass rounded-3xl bg-slate-900 text-white space-y-6">
                                    <div className="flex justify-between items-start">
                                        <CreditCard className="w-10 h-10 text-white/50" />
                                        <span className="font-mono text-xl">CHIP</span>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-white/50 uppercase tracking-widest">Card Number</p>
                                        <p className="text-xl font-mono tracking-widest">**** **** **** 4455</p>
                                    </div>
                                    <div className="flex justify-between">
                                        <div className="space-y-1">
                                            <p className="text-xs text-white/50 uppercase tracking-widest">Expiry</p>
                                            <p className="font-mono">10 / 28</p>
                                        </div>
                                        <div className="space-y-1 text-right">
                                            <p className="text-xs text-white/50 uppercase tracking-widest">CVV</p>
                                            <p className="font-mono">***</p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full bg-brand-secondary text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-brand-secondary transition-all shadow-xl shadow-brand-secondary/20"
                                >
                                    {loading ? "Processing..." : `Pay Reservation: ₱${(tour.reservationFee * formData.guests).toLocaleString()}`}
                                </button>
                                <button onClick={() => setStep(2)} className="w-full text-slate-400 font-bold hover:text-slate-900 transition-colors">Go Back</button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-10"
                        >
                            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                                <CheckCircle className="w-12 h-12" />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
                            <p className="text-lg text-slate-500 mb-10 leading-relaxed max-w-sm mx-auto">
                                Thank you, <span className="font-bold text-slate-900">{formData.name}</span>! Your booking for <span className="font-bold text-slate-900">{tour.name}</span> has been received. Check your email for the receipt and itinerary details.
                            </p>
                            <button
                              onClick={() => navigate('/')}
                              className="bg-slate-900 text-white px-10 py-4 rounded-3xl font-bold hover:shadow-2xl transition-all"
                            >
                                Home
                            </button>
                        </motion.div>
                    )}
                   </AnimatePresence>
                </div>
            </div>

            {/* Summary Side */}
            <div className="lg:col-span-2">
                 <div className="glass p-8 rounded-[40px] sticky top-32 space-y-8 border-white/40">
                    <div className="flex gap-4">
                        <img
                            src={destination.image}
                            className="w-24 h-24 rounded-2xl object-cover"
                            alt="Dest"
                        />
                        <div>
                            <h3 className="font-bold text-slate-900 text-xl">{destination.name}</h3>
                            <p className="text-slate-500 text-sm leading-tight mt-1">{tour.name}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-brand-primary/10 text-brand-secondary text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md">Verified</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-100">
                        <div className="flex justify-between items-center text-slate-500">
                            <div className="flex items-center gap-2">
                                <UsersIcon className="w-4 h-4" />
                                <span>Travelers</span>
                            </div>
                            <span className="font-bold text-slate-900">{formData.guests}</span>
                        </div>
                         <div className="flex justify-between items-center text-slate-500">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>Selected Date</span>
                            </div>
                            <span className="font-bold text-slate-900">{formData.date || 'TBD'}</span>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-slate-100 space-y-4">
                        <div className="flex justify-between items-center text-slate-500">
                            <p>Tour Subtotal</p>
                            <p className="font-mono">₱{(currentPrice * formData.guests).toLocaleString()}</p>
                        </div>
                        <div className="flex justify-between items-center text-slate-500">
                            <p>Handling Fee</p>
                            <p className="font-mono">₱0</p>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-b border-slate-100 pb-4 mb-4">
                            <p className="font-bold text-slate-900 text-xl">Total Price</p>
                            <p className="font-black text-brand-secondary text-2xl">₱{(currentPrice * formData.guests).toLocaleString()}</p>
                        </div>
                        <div className="bg-brand-primary/10 p-4 rounded-2xl border border-brand-primary/20">
                            <div className="flex justify-between items-center text-brand-secondary">
                                <p className="font-bold text-sm">Pay Now (Reservation)</p>
                                <p className="font-bold">₱{(tour.reservationFee * formData.guests).toLocaleString()}</p>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-bold">Remaining balance to be paid on the day of tour.</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </main>
  );
}
