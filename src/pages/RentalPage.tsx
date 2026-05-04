import { motion } from 'motion/react';
import { Car, Shield, Clock, Phone, Mail, CheckCircle2, MapPin } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function RentalPage() {
  const services = [
    { title: "Airport Service", desc: "Reliable transfers to and from major airports." },
    { title: "Company Outing", desc: "Spacious vans perfect for corporate team building." },
    { title: "Seminars", desc: "Professional transport for your business events." },
    { title: "School Field Trips", desc: "Safe and insured vehicles for student excursions." },
    { title: "Personal Tours", desc: "Customizable itineraries for families and friends." },
  ];

  return (
    <main className="pt-32 pb-24 px-6 bg-tropical-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">
              Van & Car <span className="text-brand-secondary">Rentals</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              Professional, courteous drivers and affordable rates. Whether it's an airport transfer or a multi-day tour, we've got you covered.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info & Services */}
          <div className="space-y-12">
            <div className="glass p-10 rounded-[40px] shadow-xl border-white/40">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Car className="text-brand-secondary w-8 h-8" /> Why Rent With Us?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                    <div className="bg-brand-primary/10 p-3 rounded-2xl h-fit">
                        <Shield className="text-brand-secondary w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">Fully Insured</h4>
                        <p className="text-sm text-slate-500">School field trips & tours with insurance.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-brand-primary/10 p-3 rounded-2xl h-fit">
                        <CheckCircle2 className="text-brand-secondary w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">DTI & BIR Registered</h4>
                        <p className="text-sm text-slate-500">PhilGEPS Platinum registered (TNQ Travel & Tours).</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-brand-primary/10 p-3 rounded-2xl h-fit">
                        <Clock className="text-brand-secondary w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">Professional Drivers</h4>
                        <p className="text-sm text-slate-500">Courteous and expert drivers for every trip.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-brand-primary/10 p-3 rounded-2xl h-fit">
                        <MapPin className="text-brand-secondary w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">Wide Coverage</h4>
                        <p className="text-sm text-slate-500">Airport, Metro Manila, and Provincial tours.</p>
                    </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
                    >
                        <h3 className="font-bold text-slate-900 mb-2">{service.title}</h3>
                        <p className="text-sm text-slate-500">{service.desc}</p>
                    </motion.div>
                ))}
            </div>
          </div>

          {/* Right: Quotation Form */}
          <div className="sticky top-32">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Request a Quotation</h2>
                <p className="text-slate-500 mb-8">Provide details for your trip and we'll get back to you with the best rates.</p>
                
                <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Date & Time</label>
                            <input type="text" placeholder="May 10, 8:00 AM" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Passengers</label>
                            <input type="number" placeholder="10" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Pick up point</label>
                        <input type="text" placeholder="MOA / Lucena" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Destination</label>
                        <input type="text" placeholder="Baguio / Batangas" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Number of Days</label>
                        <input type="text" placeholder="2 Days, 1 Night" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-2 ring-brand-primary/50 transition-all" />
                    </div>
                    
                    <a
                      href="https://m.me/destinationsph.tnq"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-brand-secondary text-white py-5 rounded-3xl font-bold text-center block shadow-lg shadow-brand-secondary/20 hover:shadow-2xl transition-all"
                    >
                        Send Inquiry via Messenger
                    </a>

                    <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                        <div className="flex items-center gap-3 text-slate-500">
                            <Phone className="w-4 h-4" />
                            <span className="text-sm font-medium">0923 090 4197</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-500">
                            <Mail className="w-4 h-4" />
                            <span className="text-sm font-medium">destinationsph.tnq@gmail.com</span>
                        </div>
                    </div>
                </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
