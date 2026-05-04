import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Instagram, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    { 
      icon: Phone, 
      label: "Phone / Viber", 
      value: "0923 090 4197",
      sub: "Available 24/7 for inquiries"
    },
    { 
      icon: Mail, 
      label: "Email", 
      value: "destinationsph.tnq@gmail.com",
      sub: "Official business inquiries"
    },
    { 
      icon: Facebook, 
      label: "Facebook", 
      value: "Destinations PH",
      sub: "Follow us for updates & promos"
    }
  ];

  const pickUpPoints = [
    "Lucena City",
    "San Pablo",
    "Sto. Tomas",
    "SM Mall of Asia (MOA)",
    "Greenfield District"
  ];

  return (
    <main className="pt-32 pb-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">Get in Touch</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Ready for your next adventure? Contact us for bookings, exclusive tours, or van rental inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="bg-brand-secondary/10 p-5 rounded-2xl mb-6">
                <info.icon className="w-8 h-8 text-brand-secondary" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{info.label}</h3>
              <p className="text-2xl font-black text-brand-secondary mb-2">{info.value}</p>
              <p className="text-sm text-slate-400">{info.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Pickup Points */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-amber-100 p-3 rounded-xl">
                <MapPin className="text-amber-600 w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Main Pickup Points</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pickUpPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-brand-secondary" />
                  <span className="font-bold text-slate-700">{point}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-slate-500 text-sm leading-relaxed">
              * Custom pickup points may be arranged for exclusive group tours. Please contact us for more details.
            </p>
          </motion.div>

          {/* Legitimacy Certs */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900 p-10 rounded-[40px] shadow-xl text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary opacity-10 blur-3xl -mr-20 -mt-20" />
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-8 tracking-tighter">Business Legitimacy</h2>
              <div className="space-y-6">
                {[
                  { title: "TNQ Travel & Tours", desc: "Registered Business Name" },
                  { title: "DTI & BIR Registered", desc: "100% Legal Operation" },
                  { title: "PhilGEPS Platinum", desc: "Highest Government Trust Rating" },
                  { title: "Mayor's Permit", desc: "Licensed to Operate" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="text-green-400 w-6 h-6 shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg leading-none mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-3xl">
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "Destinations PH is operated under TNQ Travel and Tours. We pride ourselves on being a reliable and fully compliant travel agency providing quality services across the Philippines."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
