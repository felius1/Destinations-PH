import { motion } from 'motion/react';
import { DESTINATIONS } from '@/src/data/tours';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FeaturedDestinations() {
  const featured = [
    ...DESTINATIONS.filter(d => d.category === 'Land Tours').slice(0, 2),
    ...DESTINATIONS.filter(d => d.category === 'Domestic Tours').slice(0, 2),
    ...DESTINATIONS.filter(d => d.category === 'International').slice(0, 2)
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-4 tracking-tighter leading-none">Popular Destinations</h2>
            <p className="text-lg font-medium text-slate-500">
              Hand-picked locations that embody the beauty, culture, and spirit of the Philippines and beyond.
            </p>
          </div>
          <Link
            to="/destinations"
            className="flex items-center gap-2 text-brand-secondary font-black uppercase text-xs tracking-widest hover:gap-4 transition-all bg-brand-secondary/5 px-6 py-4 rounded-2xl"
          >
            Show all destinations <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 text-white/80 text-[10px] font-black uppercase tracking-widest mb-1">
                        <MapPin className="w-3 h-3" />
                        <span>{dest.category === 'International' ? 'International' : 'Philippines'}</span>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{dest.name}</h3>
                    <p className="text-white/70 text-sm line-clamp-2 mb-4 group-hover:opacity-100 opacity-80 transition-opacity">
                        {dest.description}
                    </p>
                    <Link
                      to={`/destination/${dest.id}`}
                      className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all"
                    >
                      View Tours
                    </Link>
                </div>
                <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold border border-white/20">
                    {dest.priceRange}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
