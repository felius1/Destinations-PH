import { useParams, Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '@/src/data/tours';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Users, MapPin, CheckCircle2, ChevronRight, Star, Calendar, XCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function TourDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const destination = DESTINATIONS.find(d => d.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!destination) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold mb-4">Destination not found</h2>
            <Link to="/destinations" className="text-brand-secondary font-bold">Back to destinations</Link>
        </div>
    );
  }

  // For this simplified version, we just show the first tour of the destination
  const tour = destination.tours[0];

  return (
    <main className="bg-tropical-white min-h-screen">
      <div className="relative h-[60vh] min-h-[400px]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        <div className="absolute top-10 left-6 right-6 flex justify-between items-center z-20 pt-20 max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-3 glass rounded-2xl hover:scale-110 transition-all text-slate-900"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute bottom-12 left-6 right-6 max-w-7xl mx-auto z-20">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 text-white/80 font-bold tracking-widest text-sm mb-4 uppercase">
               <MapPin className="w-4 h-4" />
               <span>{destination.name}, {destination.category === 'International' ? 'International' : 'Philippines'}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{tour.name}</h1>
            <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-medium">{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Group & Private Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-medium">4.9 (120 reviews)</span>
                </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Main Content */}
         <div className="lg:col-span-2 space-y-12">
            <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Overview</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{tour.description} {destination.description}</p>
            </section>

            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Itinerary</h2>
                    <span className="text-sm font-bold text-brand-secondary bg-brand-primary/10 px-4 py-2 rounded-full uppercase">Step by Step</span>
                </div>
                <div className="space-y-6">
                    {tour.itinerary.map((item, i) => (
                        <div key={i} className="flex gap-6">
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full bg-brand-secondary text-white flex items-center justify-center font-bold shadow-lg z-10">
                                    {i + 1}
                                </div>
                                {i !== tour.itinerary.length - 1 && (
                                    <div className="w-0.5 h-full bg-brand-primary/20 border-l border-dashed border-brand-secondary" />
                                )}
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex-1 hover:shadow-md transition-all">
                                <p className="font-bold text-slate-900 text-lg">{item}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Upcoming Schedules</h2>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Joiner Dates</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tour.schedules.map((date, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                            <Calendar className="w-4 h-4 text-brand-secondary" />
                            <span className="font-bold text-slate-700 text-sm">{date}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">What's Included</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tour.inclusions.map((inc, i) => (
                        <div key={i} className="flex items-center gap-3 bg-green-50 p-4 rounded-2xl border border-green-100">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                            <span className="font-medium text-green-800">{inc}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 text-red-600">Exclusions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-70">
                    {tour.exclusions.map((exc, i) => (
                        <div key={i} className="flex items-center gap-3 bg-red-50 p-4 rounded-2xl border border-red-100">
                            <XCircle className="w-5 h-5 text-red-400" />
                            <span className="font-medium text-red-800">{exc}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Accommodation</h2>
                <div className="glass p-8 rounded-[32px] flex flex-col md:flex-row items-center gap-8">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400"
                        className="w-full md:w-48 h-48 rounded-3xl object-cover"
                        alt="Resort"
                    />
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{tour.accommodations}</h3>
                        <p className="text-slate-500 mb-4">Enjoy premium comfort during your stay with hand-picked hotels that represent the best local hospitality.</p>
                        <div className="flex gap-2">
                           {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-yellow-500 fill-yellow-500" />)}
                        </div>
                    </div>
                </div>
            </section>
         </div>

         {/* Sidebar / Booking Card */}
         <div className="lg:col-span-1">
            <div className="sticky top-32 glass p-8 rounded-[40px] shadow-2xl border-white/40">
                <div className="mb-8">
                    <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">Manila Rate</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl font-black text-slate-900">₱{tour.priceManila.toLocaleString()}</span>
                        <span className="text-slate-500 font-medium">/ person</span>
                    </div>
                </div>

                <div className="mb-8">
                    <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">Province Rate</span>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-black text-slate-700">₱{tour.priceProvince.toLocaleString()}</span>
                        <span className="text-slate-500 font-medium text-xs">/ person (Lucena/SP/Batangas)</span>
                    </div>
                    <p className="mt-4 text-brand-secondary font-bold text-sm bg-brand-primary/5 p-3 rounded-xl border border-brand-primary/20">
                        Reserve your slot for only ₱{tour.reservationFee.toLocaleString()}
                    </p>
                </div>

                {tour.promo && (
                  <div className="mb-8 p-4 bg-yellow-50 border border-yellow-100 rounded-2xl">
                    <p className="text-xs font-bold text-yellow-600 uppercase tracking-widest mb-1">Current Promo</p>
                    <p className="text-sm font-bold text-yellow-800">{tour.promo}</p>
                  </div>
                )}

                <div className="space-y-4 mb-8">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase">Selected Package</p>
                            <p className="font-bold text-slate-900">{tour.name}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                         <div>
                            <p className="text-xs font-bold text-slate-400 uppercase">Available Dates</p>
                            <p className="font-bold text-slate-900">May - June 2026</p>
                        </div>
                    </div>
                </div>

                <Link
                    to={`/book/${destination.id}/${tour.id}`}
                    className="w-full bg-brand-secondary text-white py-5 rounded-[24px] font-bold text-lg shadow-xl shadow-brand-secondary/20 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all text-center block"
                >
                    Book Now
                </Link>
                <p className="text-center text-slate-400 text-xs mt-6 px-4">
                    * No cancellation fees up to 48 hours before the trip.
                </p>
            </div>
         </div>
      </div>
    </main>
  );
}
