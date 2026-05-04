import { Link } from 'react-router-dom';
import { Palmtree, Instagram, Facebook, Twitter, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Footer() {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="input_file_3.png" 
              alt="Destinations PH Logo" 
              className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
            />
            <div className="flex flex-col text-slate-900 leading-none">
              <span className="font-black text-xl tracking-tighter">Destinations <span className="text-brand-secondary">PH</span></span>
              <span className="text-[8px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">By TNQ Travel and Tours</span>
            </div>
          </Link>
          <p className="text-slate-500 leading-relaxed">
            Your gateway to the most breathtaking highland and island experiences in the Philippines. We craft memories that last a lifetime.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'DTI Registered', color: 'bg-blue-50 text-blue-600 border-blue-100' },
              { label: 'BIR Registered', color: 'bg-red-50 text-red-600 border-red-100' },
              { label: 'PhilGEPS Platinum', color: 'bg-amber-50 text-amber-600 border-amber-100' }
            ].map(tag => (
              <span key={tag.label} className={cn("text-[9px] font-black px-3 py-1 rounded-full border flex items-center gap-1 uppercase tracking-wider", tag.color)}>
                <CheckCircle2 className="w-2.5 h-2.5" /> {tag.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 mb-6">Quick Links</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="text-slate-500 hover:text-brand-secondary transition-colors">Home</Link></li>
            <li><Link to="/destinations" className="text-slate-500 hover:text-brand-secondary transition-colors">Destinations</Link></li>
            <li><Link to="/tours" className="text-slate-500 hover:text-brand-secondary transition-colors">Popular Tours</Link></li>
            <li><Link to="/contact" className="text-slate-500 hover:text-brand-secondary transition-colors">Travel Guides</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 mb-6">Support</h3>
          <ul className="space-y-4">
            <li><a href="#" className="text-slate-500 hover:text-brand-secondary transition-colors">Help Center</a></li>
            <li><a href="#" className="text-slate-500 hover:text-brand-secondary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="text-slate-500 hover:text-brand-secondary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="text-slate-500 hover:text-brand-secondary transition-colors">Booking Guide</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-slate-500">
              <Mail className="w-4 h-4" />
              <span>destinationsph.tnq@gmail.com</span>
            </li>
            <li className="flex items-center gap-3 text-slate-500">
              <Phone className="w-4 h-4" />
              <span>0923 090 4197</span>
            </li>
            <li className="flex items-start gap-3 text-slate-500">
              <MapPin className="w-4 h-4 mt-1" />
              <div className="flex flex-col">
                <span className="font-bold text-slate-700">Pick up points:</span>
                <span className="text-sm">Lucena, San Pablo, Sto. Tomas, MOA, Greenfield</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} TNQ Travel and Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}
