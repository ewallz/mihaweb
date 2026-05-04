import { motion } from 'motion/react';
import { Target, Eye, Award, History, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative bg-brand-blue text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070" 
            alt="About Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-brand-blue/60 backdrop-blur-[2px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">About Us</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Advancing a preventive culture and excellence in Industrial Hygiene through 
              collaboration, education, and professional development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MIHA Profile */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-display font-bold text-brand-blue">Who is MIHA?</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Established in Malaysia, the Malaysian Industrial Hygiene Association (MIHA) 
                  is a non-profit professional association dedicated to the promotion and development 
                  of the field of industrial hygiene.
                </p>
                <p>
                  MIHA serves as a vital platform for Occupational Safety and Health (OSH) professionals 
                  to share knowledge, research findings, and best practices. We are committed to 
                  fostering an environment where professionals can collaborate effectively to protect 
                  workers' health while supporting organizational values.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <p className="text-4xl font-display font-bold text-brand-blue mb-1">20+</p>
                  <p className="text-slate-500 font-medium">Years of Excellence</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <p className="text-4xl font-display font-bold text-brand-blue mb-1">500+</p>
                  <p className="text-slate-500 font-medium">Professional Members</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
                alt="MIHA Community" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-gold rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision/Mission */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[2rem] shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-brand-blue text-white rounded-2xl flex items-center justify-center mb-8">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-6">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To be the leading professional association in the region for Industrial Hygiene 
                excellence, driving a culture where no worker is exposed to preventable health hazards.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[2rem] shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-brand-gold text-brand-dark rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-6">Our Mission</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To protect workers' health through the advancement of industrial hygiene expertise, 
                advocacy for best practices, and provision of world-class professional development opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Committee */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">Leadership</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Conference Chair Message</h3>
          </div>
          <div className="bg-brand-dark text-white p-12 md:p-20 rounded-[3rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none">
               <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=2070" className="w-full h-full object-cover grayscale" />
            </div>
            <div className="relative z-10 max-w-2xl">
              <p className="text-2xl font-medium leading-relaxed mb-12 italic">
                "The participation and contribution of sponsors and exhibitors are vital to the success of MIHA.ICE'26. 
                Your commitment demonstrates excellence in OSH and reinforces it as a core organizational value."
              </p>
              <div>
                <p className="text-xl font-bold text-brand-gold">Marina Zainal Farid, CIH, CPIH</p>
                <p className="text-slate-400">MIHA President 2026/28</p>
                <p className="text-slate-400 uppercase tracking-widest text-xs mt-2">MIHA.ICE'26 Conference Chair</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
