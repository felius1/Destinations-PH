import { motion } from 'motion/react';
import { Search, MapPin, ChevronRight, Palmtree, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background with simple overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518398046570-8ce731faecce?auto=format&fit=crop&q=80&w=2000"
          alt="Philippines Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col mb-6">
            <div className="flex items-center gap-3 bg-brand-primary/10 px-4 py-2 rounded-full shadow-sm border border-brand-primary/20 w-fit">
              <img src="input_file_3.png" alt="Logo" className="w-5 h-5 object-contain" />
              <span className="text-brand-secondary font-black text-[10px] uppercase tracking-[0.2em]">TNQ Travel and Tours</span>
            </div>
            <div className="flex items-center gap-2 mt-3 text-green-600 font-bold text-[10px] uppercase tracking-widest bg-green-50 px-3 py-1.5 rounded-lg border border-green-100 w-fit">
              <CheckCircle className="w-3 h-3" /> 100% Legit & Registered
            </div>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tighter">
            Your Gateway to <br />
            <span className="text-brand-secondary">Island Paradise</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
            Explore the Philippines with the most trusted travel partner. From Sagada peaks to Boracay sands, we handle the details, you handle the memories.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/destinations"
              className="flex items-center justify-center gap-2 bg-brand-secondary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-brand-secondary/20 hover:shadow-2xl hover:shadow-brand-secondary/30 transition-all hover:-translate-y-1"
            >
              Start Exploring <ChevronRight className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-lg border border-slate-100 flex-1">
              <Search className="text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Where to next?"
                className="bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400 w-full"
              />
            </div>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/100?u=user${i}`}
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                  alt="Reviewer"
                />
              ))}
            </div>
            <p className="text-slate-500 text-sm font-medium">
              <span className="text-slate-900 font-bold">2.5k+</span> Happy Travelers
            </p>
          </div>
        </motion.div>

        {/* Abstract shape context */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="hidden lg:block relative"
        >
          <div className="w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-3xl absolute -top-20 -right-20 animate-pulse" />
          <div className="relative glass p-4 rounded-[40px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&q=80&w=800"
                className="rounded-[32px] w-full h-[600px] object-cover shadow-inner"
                alt="Tropical Boracay"
              />
              <div className="absolute top-12 -left-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 flex items-center gap-4">
                 <div className="bg-yellow-100 p-3 rounded-2xl">
                    <MapPin className="text-yellow-600 w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900 leading-none">Boracay</h4>
                    <span className="text-sm text-slate-500">Aklan, Philippines</span>
                 </div>
              </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
