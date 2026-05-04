import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative bg-brand-blue text-white py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1528747045269-390fe33c19f2?auto=format&fit=crop&q=80&w=2070" 
            alt="Contact Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-brand-blue/60 backdrop-blur-[2px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Have questions about registration, paper submission, or exhibition? Our team is here to help.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100">
              <h3 className="text-3xl font-display font-bold mb-8">Send an Enquiry</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-2">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John" 
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-2">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-2">Topic of Interest</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-blue transition-colors appearance-none">
                    <option>General Enquiry</option>
                    <option>Paper Submission</option>
                    <option>Exhibition & Sponsorship</option>
                    <option>Registration & Payment</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-2">Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us more about your enquiry..." 
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-blue transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full btn-primary py-5 text-lg flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between">
              <div className="space-y-12">
                <div>
                  <h4 className="text-2xl font-display font-bold mb-6">Secretariat Office</h4>
                  <div className="space-y-6">
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">MIHA Secretariat</p>
                        <p className="text-slate-500 leading-relaxed">
                          No. 19A, 1st Floor, Jalan 2/14,<br />
                          Bandar Baru Selayang 68100 Batu Caves,<br />
                          Selangor Darul Ehsan, Malaysia
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">Direct Inquiries</p>
                        <p className="text-slate-500 font-medium">+603-6135 2990</p>
                        <p className="text-slate-500 font-medium">+6019-331 2173 (Admin)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">Email Contact</p>
                        <p className="text-slate-500 font-medium">conference.mihaice@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-brand-dark text-white rounded-3xl">
                  <div className="flex items-center gap-4 mb-4">
                    <MessageSquare className="text-brand-gold w-8 h-8" />
                    <h4 className="text-xl font-display font-bold">Quick WhatsApp</h4>
                  </div>
                  <p className="text-slate-400 mb-6 font-medium">Message our admin team directly for fast response.</p>
                  <a 
                    href="https://mihaadmin.wasap.my/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-block bg-white text-brand-dark px-6 py-3 rounded-full font-bold hover:bg-brand-gold transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 w-full bg-slate-200">
        <div className="w-full h-full flex flex-col items-center justify-center grayscale text-slate-400">
           <MapPin className="w-12 h-12 mb-4" />
           <p className="font-bold text-lg uppercase tracking-widest">Map View - Concorde Hotel KL</p>
        </div>
      </section>
    </div>
  );
}
