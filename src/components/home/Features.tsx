import { motion } from 'motion/react';
import { Star, Shield, Sun, Clock } from 'lucide-react';

const icons = [
  { icon: Shield, title: "Secure Booking", desc: "Your safety and security are our top priorities." },
  { icon: Sun, title: "Best Experience", desc: "Curated tours that showcase the true soul of the islands." },
  { icon: Star, title: "Premium Quality", desc: "Top-rated accommodations and professional local guides." },
  { icon: Clock, title: "24/7 Support", desc: "We are always here to help you throughout your journey." },
];

export default function Features() {
  return (
    <section className="py-24 px-6 tropical-gradient">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {icons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-8 bg-white/40 rounded-[32px] border border-white/50 shadow-sm hover:shadow-md transition-all"
            >
              <div className="bg-white p-5 rounded-2xl shadow-inner mb-6">
                <item.icon className="w-8 h-8 text-brand-secondary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
