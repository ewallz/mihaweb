import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Shield, 
  Globe, 
  Cpu, 
  CloudSun, 
  Brain, 
  Building2, 
  Bot, 
  Accessibility, 
  AlertTriangle,
  Mail,
  X,
  FileDown,
  BookOpen
} from 'lucide-react';

// --- Types ---
interface Topic {
  title: string;
  description: string;
  icon: ReactNode;
}

// --- Data ---
const TOPICS: Topic[] = [
  {
    title: "Future of Prevention",
    description: "Centric Workplaces, Designing Out Hazards, Predictive Analytics, and Proactive Health Protection.",
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: "Workforce Resilience",
    description: "Building resilience in a changing world - Mental health, ageing workers, and organizational adaptability.",
    icon: <Users className="w-6 h-6" />
  },
  {
    title: "Sustainable Innovation",
    description: "Healthy work environments - Low carbon design, green materials, and circular workplace practices.",
    icon: <Globe className="w-6 h-6" />
  },
  {
    title: "Climate-Ready Workplaces",
    description: "Heat stress, extreme weather, air quality disruptions, and continuity planning.",
    icon: <CloudSun className="w-6 h-6" />
  },
  {
    title: "Psychosocial Health",
    description: "Managing digital load, hybrid work, and organizational culture in the modern era.",
    icon: <Brain className="w-6 h-6" />
  },
  {
    title: "Inclusive & Equitable",
    description: "Designing for diverse abilities, vulnerable groups, and health equity.",
    icon: <Accessibility className="w-6 h-6" />
  }
];

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=2070",
    title: "Shaping a Healthier Tomorrow",
    subtitle: "MIHA ICE '26 - International Conference & Exhibition",
    description: "Through prevention, resilience and sustainable innovation."
  },
  {
    image: "https://images.unsplash.com/photo-1573161158521-8034a8186917?auto=format&fit=crop&q=80&w=2070",
    title: "Kuala Lumpur Beckons",
    subtitle: "26th – 27th October 2026",
    description: "Join us at the Concorde Hotel for the pinnacle of Industrial Hygiene excellence."
  },
  {
    image: "https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=2070",
    title: "Innovation in Safety",
    subtitle: "Submit Your Papers",
    description: "Share your research and findings with global OSH practitioners and industry leaders. Deadline: 15 June 2026."
  }
];

const PARTNERS = {
  platinum: [
    { name: 'Dräger', image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200' },
    { name: '3M', image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=200' }
  ],
  gold: [
    { name: 'Honeywell', image: 'https://images.unsplash.com/photo-1516383740770-fbcc5c24770d?auto=format&fit=crop&q=80&w=200' },
    { name: 'DuPont', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=200' }
  ],
  silver: [
    { name: 'Ansell', image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=200' },
    { name: 'MSA Safety', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=200' }
  ],
  bronze: [
    { name: 'Casella', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=200' },
    { name: 'SKC Inc', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=200' }
  ]
};

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Slider */}
      <section className="relative h-[85vh] overflow-hidden bg-brand-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `url(${HERO_SLIDES[activeSlide].image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/40 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`content-${activeSlide}`}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-gold text-brand-dark text-sm font-bold rounded-full mb-6 uppercase tracking-wider">
              {HERO_SLIDES[activeSlide].subtitle}
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              {HERO_SLIDES[activeSlide].title}
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-lg leading-relaxed">
              {HERO_SLIDES[activeSlide].description}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-brand-gold text-brand-dark px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
                Event Registration
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Download Prospectus
              </button>
            </div>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 right-10 flex gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-12 h-1 rounded-full transition-all ${idx === activeSlide ? 'bg-brand-gold' : 'bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Stats Bar */}
      <div className="bg-brand-blue text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-white/10 uppercase tracking-widest text-sm font-semibold">
            <div className="flex items-center justify-center gap-4 py-4 md:py-0">
              <Calendar className="w-6 h-6 text-brand-gold" />
              <span>Oct 26 – 27, 2026</span>
            </div>
            <div className="flex items-center justify-center gap-4 py-4 md:py-0">
              <MapPin className="w-6 h-6 text-brand-gold" />
              <span>Concorde Hotel, KL</span>
            </div>
            <div className="flex items-center justify-center gap-4 py-4 md:py-0">
              <Users className="w-6 h-6 text-brand-gold" />
              <span>1000+ Attendees</span>
            </div>
          </div>
        </div>
      </div>

      {/* About Section Snippet */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=2070" 
                  alt="Industrial Hygiene" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 bg-white p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-brand-blue font-display font-bold text-4xl mb-1">CEP/CPD</p>
                <p className="text-slate-500 font-medium">Up to 15 Points Accreditation</p>
              </div>
            </div>
            <div>
              <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">Our Vision</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                Advancing the Future of Industrial Hygiene
              </h3>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  As an advocate of a preventive OSH culture with a mission to safeguard workers' health, 
                  the Malaysian Industrial Hygiene Association (MIHA) is pleased to invite you to the 
                  MIHA International Conference and Exhibition 2026 (MIHA.ICE'26). 
                </p>
                <p>
                  Our theme, <strong className="text-brand-blue">"Shaping a Healthier Tomorrow through Prevention, Resilience and Sustainable Innovation"</strong> reflects 
                  the need to advance proactive industrial hygiene practices and promote innovative solutions to 
                  safeguard worker health in an evolving world of work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Experience / Highlights */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">The Experience</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">What to Expect at MIHA ICE '26</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">Professional Development Courses (PDCs)</h4>
              <p className="text-slate-500 group-hover:text-slate-200 leading-relaxed">
                Intensive pre-conference workshops led by international experts to elevate your technical competencies and professional mastery.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">Plenary Sessions</h4>
              <h5 className="text-brand-gold font-bold text-sm mb-4 uppercase tracking-widest group-hover:text-white">Expert Insights</h5>
              <p className="text-slate-500 group-hover:text-slate-200 leading-relaxed">
                Visionary keynote addresses and plenary papers from global thought leaders in occupational safety and health.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">Podium & Poster Presentations</h4>
              <p className="text-slate-500 group-hover:text-slate-200 leading-relaxed">
                A dynamic showcase of the latest research findings, case studies, and evidence-based practices from the IH community.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <Building2 className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">Exhibition & Networking</h4>
              <p className="text-slate-500 group-hover:text-slate-200 leading-relaxed">
                Explore the latest tech in the exhibition hall and build lasting professional connections through structured networking.
              </p>
            </div>

            <div className="group bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-blue mb-8 shadow-sm group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">International Student Symposium</h4>
              <p className="text-slate-500 group-hover:text-slate-200 leading-relaxed">
                Empowering future IH leaders through specialized symposium tracks and student-led collaborative forums.
              </p>
            </div>

            <div className="group bg-brand-gold p-10 rounded-[2.5rem] border border-brand-gold hover:bg-brand-dark hover:text-white transition-all duration-500 flex flex-col justify-center text-brand-dark">
              <h4 className="text-3xl font-display font-black mb-4 uppercase italic">Programme Overview</h4>
              <p className="font-bold mb-6">4 Full Days of Value</p>
              <button className="bg-brand-dark text-white p-4 rounded-xl font-bold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors">
                View Full Agenda
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Topics Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">Conference Pillars</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Flagship Topics for Submission</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {TOPICS.map((topic, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white border border-slate-100 p-8 rounded-2xl hover:shadow-xl hover:border-brand-blue/20 transition-all group"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  {topic.icon}
                </div>
                <h4 className="font-display font-bold text-lg mb-3 leading-tight">{topic.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{topic.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Quote */}
      <section className="relative py-40 overflow-hidden bg-brand-dark">
        <div 
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2070" 
            alt="MIHA background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-brand-blue/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white text-3xl md:text-5xl font-display font-medium leading-tight mb-8">
              "Strengthening collaboration toward healthier, safer, and more sustainable workplaces across all sectors."
            </h3>
            <p className="text-brand-gold text-lg font-bold uppercase tracking-[0.3em]">Organizing Committee MIHA ICE '26</p>
          </motion.div>
        </div>
      </section>

      {/* Call for Papers Snippet */}
      <section className="section-padding bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-brand-dark/40 backdrop-blur-lg rounded-[3rem] overflow-hidden border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <span className="inline-block px-4 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
                  Important Deadline
                </span>
                <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">Call for Papers & Posters</h3>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  The Organizing Committee invites researchers, practitioners, policymakers, and industry 
                  leaders to submit technical papers. Showcase innovation and strengthen collaboration 
                  toward healthier and safer workplaces.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="text-brand-gold">
                      <Calendar className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Submission Deadline</p>
                      <p className="text-2xl font-display font-bold">15th June 2026</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-brand-gold">
                      <Mail className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Submission Email</p>
                      <p className="text-2xl font-display font-bold text-brand-gold">technical.mihaice@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070" 
                  alt="Submission" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-blue opacity-20 mix-blend-multiply" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Partners Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">Our Partners</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold">Supporting Excellence in IH</h3>
          </div>
          
          <div className="space-y-20">
            {/* Platinum */}
            <div>
              <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-10">Platinum Partners</p>
              <div className="flex flex-wrap justify-center items-center gap-16">
                {PARTNERS.platinum.map((p, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.05 }} className="w-48 h-24 bg-white rounded-2xl shadow-sm flex items-center justify-center p-6 border border-slate-100">
                    <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Gold */}
            <div>
              <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-10">Gold Partners</p>
              <div className="flex flex-wrap justify-center items-center gap-12">
                {PARTNERS.gold.map((p, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.05 }} className="w-40 h-20 bg-white rounded-xl shadow-sm flex items-center justify-center p-4 border border-slate-100">
                    <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Silver & Bronze */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-8">Silver</p>
                <div className="flex flex-wrap justify-center items-center gap-8">
                  {PARTNERS.silver.map((p, idx) => (
                    <motion.div key={idx} whileHover={{ scale: 1.05 }} className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 border border-slate-100">
                      <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain grayscale" />
                    </motion.div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-8">Bronze</p>
                <div className="flex flex-wrap justify-center items-center gap-8">
                  {PARTNERS.bronze.map((p, idx) => (
                    <motion.div key={idx} whileHover={{ scale: 1.05 }} className="w-32 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center p-4 border border-slate-100">
                      <img src={p.image} alt={p.name} className="max-w-full max-h-full object-contain grayscale" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-primary px-12 py-4 text-lg shadow-xl shadow-brand-blue/20"
            >
              Become A Partner
            </button>
          </div>
        </div>
      </section>

      {/* Venue & Location Section */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-brand-blue text-lg font-bold mb-4 uppercase tracking-[0.2em]">Venue & Location</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">The Heart of Kuala Lumpur</h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                MIHA ICE '26 will be hosted at the prestigious <span className="text-brand-blue font-bold">Concorde Hotel Kuala Lumpur</span>. 
                Located in the golden triangle, the hotel offers world-class facilities and is surrounded by the city's 
                most iconic landmarks.
              </p>
              
              <div className="space-y-6 mb-12">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Address</h4>
                    <p className="text-slate-500 italic">2 Jalan Sultan Ismail, 50250 Kuala Lumpur, Malaysia</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Connectivity</h4>
                    <p className="text-slate-500">Walking distance to Bukit Nanas Monorail and Dang Wangi LRT stations.</p>
                  </div>
                </div>
              </div>

              <button className="btn-primary px-10">Get Directions</button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=1000" 
                    alt="Venue Exterior" 
                    className="rounded-3xl shadow-lg w-full aspect-square object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1517505844754-0320bb20d6f2?auto=format&fit=crop&q=80&w=1000" 
                    alt="Kuala Lumpur" 
                    className="rounded-3xl shadow-lg w-full aspect-[4/5] object-cover"
                  />
                </div>
                <div className="space-y-4 pt-12">
                  <img 
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000" 
                    alt="Hotel Interior" 
                    className="rounded-3xl shadow-lg w-full aspect-[4/5] object-cover"
                  />
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-lg relative z-10 overflow-hidden shadow-2xl"
            >
              <div className="p-8 md:p-12">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-6 right-6 p-2 text-slate-400 hover:text-brand-blue"
                >
                  <X className="w-6 h-6" />
                </button>
                <p className="text-slate-600 leading-relaxed mb-8 pt-4">
                  Download our Sponsorship Prospectus to learn about branding opportunities, 
                  exhibition spaces, and how you can support the industrial hygiene community 
                  at MIHA ICE '26.
                </p>
                <div className="space-y-4">
                  <button className="w-full btn-primary py-4 flex items-center justify-center gap-3">
                    <FileDown className="w-5 h-5" /> Download Partner Brochure
                  </button>
                  <p className="text-center text-xs text-slate-400">PDF, 4.2 MB • Updated May 2026</p>
                </div>
              </div>
              <div className="bg-slate-50 p-8 border-t border-slate-100 text-center">
                <p className="text-sm font-medium text-slate-500">
                  Questions? Contact our sponsorship team at<br />
                  <span className="text-brand-blue font-bold">sponsorship.mihaice@gmail.com</span>
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
