import { motion } from 'motion/react';
import { Linkedin, Globe, Mail } from 'lucide-react';

interface Speaker {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  type: 'Keynote' | 'Plenary' | 'Invited';
}

const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: "Marina Zainal Farid",
    role: "MIHA President & Conference Chair",
    company: "MIHA",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000",
    type: "Keynote"
  },
  {
    id: 2,
    name: "Dr. John Harrison",
    role: "Senior Consultant",
    company: "Global OSH Institute",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000",
    type: "Plenary"
  },
  {
    id: 3,
    name: "Prof. Sarah Lee",
    role: "Director of Research",
    company: "University of Occupational Health",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1000",
    type: "Plenary"
  },
  {
    id: 4,
    name: "Marcus Tan",
    role: "Head of Industrial Safety",
    company: "Asia Future Works",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000",
    type: "Invited"
  },
  {
    id: 5,
    name: "Elena Rodriguez",
    role: "Lead Hygienist",
    company: "Sustainable Safety Corp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1000",
    type: "Invited"
  },
  {
    id: 6,
    name: "David Chen",
    role: "AI & OSH Specialist",
    company: "TechProtect Solutions",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000",
    type: "Invited"
  }
];

export default function Speakers() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative bg-brand-blue text-white py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=2070" 
            alt="Speakers Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-brand-blue/60 backdrop-blur-[2px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Expert Speakers</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Join local and international OSH practitioners, experts, and industry stakeholders 
              sharing the latest developments in Industrial Hygiene.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Speakers Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {SPEAKERS.map((speaker, idx) => (
              <motion.div
                key={speaker.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-8 shadow-lg">
                  <img 
                    src={speaker.image} 
                    alt={speaker.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                      speaker.type === 'Keynote' ? 'bg-brand-gold text-brand-dark' : 'bg-brand-blue/80 text-white'
                    }`}>
                      {speaker.type} Speaker
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <div className="flex gap-4">
                      <button className="w-10 h-10 bg-white/20 hover:bg-white text-white hover:text-brand-blue rounded-full border border-white/20 flex items-center justify-center transition-all">
                        <Linkedin className="w-5 h-5" />
                      </button>
                      <button className="w-10 h-10 bg-white/20 hover:bg-white text-white hover:text-brand-blue rounded-full border border-white/20 flex items-center justify-center transition-all">
                        <Globe className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-2xl font-display font-bold text-brand-dark mb-1">{speaker.name}</h4>
                  <p className="text-brand-blue font-semibold mb-2">{speaker.role}</p>
                  <p className="text-slate-500 text-sm italic">{speaker.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-24 text-center">
            <div className="inline-block p-12 bg-slate-50 rounded-[3rem] border border-slate-100 max-w-2xl">
              <h3 className="text-2xl font-display font-bold mb-4">Want to be a Speaker?</h3>
              <p className="text-slate-600 mb-8">
                We are still welcoming submissions for technical papers and special sessions. 
                Deadline for abstract submission is 15th June 2026.
              </p>
              <button className="btn-primary">Submit Your Abstract</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
