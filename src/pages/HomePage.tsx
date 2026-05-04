import Hero from '@/src/components/home/Hero';
import FeaturedDestinations from '@/src/components/home/FeaturedDestinations';
import Features from '@/src/components/home/Features';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Quote, CheckCircle } from 'lucide-react';

const testimonials = [
  { name: "Maria Santos", role: "Solo Backpacker", text: "DestinationsPH made my first solo trip to Boracay absolutely seamless. The tour guide was amazing!", rating: 5 },
  { name: "John Doe", role: "Adventure Traveler", text: "Highly recommend the La Union surf package. Best weekend escape I've had in years.", rating: 5 },
];

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <Features />

      {/* Trust & Legitimacy */}
      <section className="py-12 bg-slate-900 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-primary via-transparent to-transparent blur-3xl scale-150" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest mb-6">
                    <CheckCircle className="w-4 h-4" /> 100% Legit & Registered
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                    Travel with Confidence. <br />
                    <span className="text-brand-primary">We're fully registered.</span>
                </h2>
                <div className="flex flex-wrap gap-4">
                    {['DTI Registered', 'BIR Registered', 'Mayor\'s Permit'].map(card => (
                        <div key={card} className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3 backdrop-blur-sm">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-white font-bold text-sm tracking-wide">{card}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white/10 p-8 rounded-[40px] border border-white/20 backdrop-blur-md">
                <div className="grid grid-cols-2 gap-8">
                    <div className="text-center">
                        <p className="text-4xl font-black text-white mb-1">2.5k+</p>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Travelers</p>
                    </div>
                    <div className="text-center">
                        <p className="text-4xl font-black text-white mb-1">500+</p>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Trips</p>
                    </div>
                    <div className="text-center">
                        <p className="text-4xl font-black text-white mb-1">4.9/5</p>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Rating</p>
                    </div>
                    <div className="text-center">
                        <p className="text-4xl font-black text-white mb-1">100%</p>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Safety</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <FeaturedDestinations />
      
      {/* Promo Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-secondary rounded-[48px] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -ml-32 -mb-32" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full font-black text-xs uppercase tracking-[0.2em] mb-8 border border-white/20">
                  <CheckCircle className="w-4 h-4" /> Limited Time Offers
                </div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                  13+1 Special Offer for <br />
                  <span className="text-brand-primary">Exclusive Tours</span>
                </h2>
                <p className="text-xl text-white/80 mb-10 leading-relaxed font-medium">
                  Planning a team building or a large family getaway? Book for 13 people and get <span className="font-bold text-white">1 slot for free!</span> Applicable for Ilocos, Sagada, and Baguio exclusive tours.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex bg-white text-brand-secondary px-10 py-5 rounded-3xl font-black text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                >
                  Inquire Now
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Book 13 Get 1 Free", sub: "Exclusive Tours" },
                  { label: "No Hidden Fees", sub: "Transparent Pricing" },
                  { label: "Van Rental Incl.", sub: "Roundtrip Service" },
                  { label: "Host Services", sub: "Guided Experience" }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-lg p-6 rounded-[32px] border border-white/10">
                    <CheckCircle className="text-brand-primary w-6 h-6 mb-4" />
                    <h4 className="font-bold text-lg leading-tight mb-1">{item.label}</h4>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-900 mb-16">What Our Travelers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="bg-white p-10 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center relative overflow-hidden"
                    >
                        <Quote className="text-brand-primary/20 w-24 h-24 absolute -top-4 -left-4 rotate-12" />
                        <div className="flex gap-1 mb-4 relative z-10">
                            {[...Array(t.rating)].map((_, j) => (
                                <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                            ))}
                        </div>
                        <p className="text-xl text-slate-600 mb-8 font-medium leading-relaxed italic relative z-10">"{t.text}"</p>
                        <div className="relative z-10">
                            <h4 className="font-bold text-slate-900">{t.name}</h4>
                            <span className="text-slate-400 text-sm">{t.role}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>
    </main>
  );
}

function Star({ className }: { className?: string; key?: any }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    )
}
