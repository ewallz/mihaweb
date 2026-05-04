import { Link } from 'react-router-dom';
import { Mail, Phone, Link as LinkIcon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-brand-gold font-bold text-xl">
                M
              </div>
              <span className="font-display font-bold text-2xl">MIHA ICE '26</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              International Conference & Exhibition. 
              Advancing Industrial Hygiene for a safer workforce.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-brand-gold">Contact Secretariat</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-brand-blue" />
                <span>+6019-3312173</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 text-brand-blue" />
                <span>conference.mihaice@gmail.com</span>
              </li>
              <li className="flex gap-4 underline">
                <LinkIcon className="w-5 h-5 text-brand-blue" />
                <a href="https://miha2u.org">miha2u.org</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-brand-gold">Venue Info</h4>
            <p className="text-slate-400 mb-4 font-bold">Concorde Hotel</p>
            <p className="text-slate-400">
              No. 2 Jalan Sultan Ismail,<br />
              50250 Kuala Lumpur,<br />
              Malaysia
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-brand-gold">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Stay updated with conference announcements.</p>
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-transparent px-4 flex-1 outline-none text-sm"
              />
              <button className="bg-brand-gold text-brand-dark px-4 py-2 rounded-full font-bold text-xs">Join</button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2026 Malaysian Industrial Hygiene Association (MIHA). All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
