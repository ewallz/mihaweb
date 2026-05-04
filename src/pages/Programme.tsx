import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, BookOpen, Users, Cpu, Shield, Building2, MapPin } from 'lucide-react';

interface AgendaItem {
  id: string;
  time: string;
  title: string;
  speaker?: string;
  type: 'plenary' | 'technical' | 'pdc' | 'social';
  location?: string;
}

const AGENDA: Record<string, AgendaItem[]> = {
  'pre-1': [
    { id: '1', time: '08:30', title: 'Registration for PDCs', type: 'social', location: 'Level 2 Foyer' },
    { id: '2', time: '09:00', title: 'PDC 1: Advanced Noise Assessment Techniques', speaker: 'Dr. John Smith', type: 'pdc', location: 'Room A' },
    { id: '3', time: '09:00', title: 'PDC 2: Toxicology for Industrial Hygienists', speaker: 'Prof. Sarah Lee', type: 'pdc', location: 'Room B' },
    { id: '4', time: '12:30', title: 'Lunch Break', type: 'social' },
    { id: '5', time: '14:00', title: 'PDC Sessions Continued', type: 'pdc' },
  ],
  'day-1': [
    { id: '10', time: '08:00', title: 'Opening Ceremony & Keynote Address', type: 'plenary', location: 'Grand Ballroom' },
    { id: '11', time: '10:00', title: 'Morning Coffee & Exhibition Visit', type: 'social' },
    { id: '12', time: '10:30', title: 'Plenary 1: Shaping a Healthier Tomorrow', speaker: 'Marina Zainal Farid', type: 'plenary' },
    { id: '13', time: '11:45', title: 'Concurrent Session Track 1: Future of Prevention', type: 'technical', location: 'Track A' },
    { id: '14', time: '11:45', title: 'Concurrent Session Track 2: Digital Transformation', type: 'technical', location: 'Track B' },
    { id: '15', time: '13:00', title: 'Networking Lunch', type: 'social' },
    { id: '16', time: '14:30', title: 'International Student Symposium Finals', type: 'technical' },
  ],
  'day-2': [
    { id: '20', time: '09:00', title: 'Plenary 2: AI in Workplace Health', type: 'plenary' },
    { id: '21', time: '10:30', title: 'Dialogue Session: Emerging Risks of 2030', type: 'plenary' },
    { id: '22', time: '14:00', title: 'Poster Presentation Gallery Walk', type: 'technical' },
    { id: '23', time: '16:30', title: 'Closing Ceremony & Awards', type: 'plenary' },
  ]
};

export default function Programme() {
  const [activeDay, setActiveDay] = useState('day-1');

  const days = [
    { key: 'pre-1', label: 'Pre-Conference (Oct 24-25)' },
    { key: 'day-1', label: 'Main Event - Day 1 (Oct 26)' },
    { key: 'day-2', label: 'Main Event - Day 2 (Oct 27)' },
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative bg-brand-blue text-white py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=2070" 
            alt="Programme Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-brand-blue/60 backdrop-blur-[2px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Programme</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            A comprehensive two-day main conference preceded by world-class professional development courses.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-slate-50 sticky top-20 z-40 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto no-scrollbar gap-4 py-4">
            {days.map((day) => (
              <button
                key={day.key}
                onClick={() => setActiveDay(day.key)}
                className={`whitespace-nowrap px-8 py-3 rounded-full font-bold transition-all ${
                  activeDay === day.key 
                    ? 'bg-brand-blue text-white shadow-lg' 
                    : 'bg-white text-slate-500 hover:bg-slate-100'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda List */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            {AGENDA[activeDay].map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col md:flex-row gap-6 md:gap-12 pb-8 border-b border-slate-100 last:border-0"
              >
                <div className="md:w-32 flex-shrink-0">
                  <div className="flex items-center gap-2 text-brand-blue font-bold text-lg">
                    <Clock className="w-5 h-5" />
                    {item.time}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      item.type === 'plenary' ? 'bg-purple-100 text-purple-700' :
                      item.type === 'technical' ? 'bg-blue-100 text-blue-700' :
                      item.type === 'pdc' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {item.type}
                    </span>
                    {item.location && (
                      <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                        <MapPin className="w-3 h-3" /> {item.location}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xl md:text-2xl font-display font-bold text-brand-dark mb-2">
                    {item.title}
                  </h4>
                  {item.speaker && (
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                      <Users className="w-4 h-4" /> Delivered by: {item.speaker}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-brand-gold/10 border border-brand-gold/20 rounded-3xl">
            <h5 className="font-display font-bold text-xl mb-4">Tentative Information</h5>
            <p className="text-slate-600 leading-relaxed">
              Please note that this schedule is tentative and subject to change. 
              The final program with detailed session abstracts will be shared 
              closer to the event date. Attendees are encouraged to check back 
              regularly for updates.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
