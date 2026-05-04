import { motion } from 'motion/react';
import { DESTINATIONS } from '@/src/data/tours';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function DestinationsPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'Land Tours' | 'Domestic Tours' | 'International'>('Land Tours');

  const filtered = DESTINATIONS.filter(d => 
    d.category === activeTab && (
      d.name.toLowerCase().includes(search.toLowerCase()) || 
      d.description.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <main className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
            <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">Explore Destinations</h1>
            <p className="text-lg font-medium text-slate-500 max-w-2xl mb-12">
                Discover the world with Destinations PH. From hidden local gems to the most iconic international cities, we have the perfect package for you.
            </p>

            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex bg-white p-1.5 rounded-3xl border border-slate-200 shadow-sm w-full md:w-auto overflow-x-auto no-scrollbar">
                    {['Land Tours', 'Domestic Tours', 'International'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat as any)}
                            className={cn(
                                "px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap",
                                activeTab === cat 
                                    ? "bg-brand-secondary text-white shadow-lg" 
                                    : "text-slate-400 hover:text-slate-600"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="flex-1 bg-white p-4 rounded-3xl flex items-center gap-4 shadow-sm border border-slate-100 w-full">
                    <Search className="text-slate-400 w-5 h-5 ml-2" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={`Search ${activeTab.toLowerCase()} destinations...`}
                        className="bg-transparent outline-none text-slate-900 w-full font-medium placeholder:text-slate-400"
                    />
                </div>
            </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((dest, i) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                    <Link to={`/destination/${dest.id}`} className="block group">
                        <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden shadow-sm group-hover:shadow-2xl transition-all mb-6">
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black text-brand-secondary uppercase tracking-widest border border-white">
                                {dest.priceRange}
                            </div>
                        </div>
                        <div className="px-2">
                           <div className="flex items-center gap-2 text-brand-secondary/60 text-[10px] font-black mb-2 uppercase tracking-[0.2em]">
                               <MapPin className="w-3.5 h-3.5" />
                               <span>{dest.category === 'International' ? 'International' : 'Philippines'}</span>
                           </div>
                           <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-brand-secondary transition-colors tracking-tight">{dest.name}</h3>
                           <p className="text-slate-500 font-medium leading-relaxed line-clamp-2 text-sm">{dest.description}</p>
                        </div>
                    </Link>
                </motion.div>
            ))}
        </div>

        {filtered.length === 0 && (
            <div className="text-center py-20">
                <p className="text-xl text-slate-400">No destinations found for "{search}"</p>
                <button onClick={() => setSearch('')} className="mt-4 text-brand-secondary font-bold hover:underline">Clear search</button>
            </div>
        )}
      </div>
    </main>
  );
}
