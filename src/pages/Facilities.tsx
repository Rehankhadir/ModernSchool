import { Link } from 'react-router-dom';
import {
  Monitor, BookOpen, Microscope, Dumbbell, Bus, UtensilsCrossed,
  ArrowRight, CheckCircle, Wifi, Shield, TreePine, Music
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';

const facilities = [
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    image: '/images/smart-classroom.jpg',
    desc: 'Our 120+ classrooms are equipped with interactive smart boards, high-speed WiFi, ergonomic furniture, and climate control. Each room features a 1:1 device program and AI-assisted learning tools.',
    features: ['Interactive Smart Boards', '1:1 Device Program', 'High-Speed WiFi', 'Climate Controlled'],
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: BookOpen,
    title: 'Digital Library',
    image: '/images/library-reading.jpg',
    desc: 'Our library houses over 50,000 physical volumes and provides access to millions of digital resources. Features include collaborative study spaces, reading lounges, and a dedicated research center.',
    features: ['50,000+ Physical Books', 'Digital Resource Access', 'Research Center', 'Quiet Study Zones'],
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Microscope,
    title: 'Science & Computer Labs',
    image: '/images/science-lab.jpg',
    desc: '12 state-of-the-art science labs including physics, chemistry, biology, and environmental science. 4 computer labs with latest hardware and software for coding, robotics, and AI projects.',
    features: ['12 Science Labs', '4 Computer Labs', 'Robotics Workshop', 'AI & VR Equipment'],
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Dumbbell,
    title: 'Sports Infrastructure',
    image: '/images/sports-activity.jpg',
    desc: 'World-class sports facilities including an Olympic-size swimming pool, indoor gymnasium, cricket and football fields, tennis courts, basketball courts, and a dedicated athletics track.',
    features: ['Olympic Swimming Pool', 'Indoor Gymnasium', 'Multi-Sport Fields', 'Athletics Track'],
    color: 'from-rose-500 to-rose-600',
  },
  {
    icon: Bus,
    title: 'Transportation',
    image: '/images/campus-exterior.jpg',
    desc: 'Safe and reliable transportation with GPS-tracked buses covering 30+ routes across the city. Air-conditioned buses with trained drivers and attendants ensure student safety.',
    features: ['GPS Tracked Buses', '30+ Routes', 'AC Fleet', 'Safety Attendants'],
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: UtensilsCrossed,
    title: 'Cafeteria',
    image: '/images/hero-school-family.jpg',
    desc: 'A modern, hygienic cafeteria serving nutritious meals prepared by professional chefs. Menu designed by nutritionists with options for various dietary requirements.',
    features: ['Nutritionist-Designed Menu', 'Hygiene Certified', 'Vegetarian Options', 'Allergy-Safe Choices'],
    color: 'from-cyan-500 to-cyan-600',
  },
];

export default function Facilities() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <img
          src="/images/campus-exterior.jpg"
          alt="Greenfield International Academy campus"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
          loading="eager"
        />
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Our Campus</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">World-Class Facilities</h1>
            <p className="text-xl text-white/75 max-w-2xl mx-auto">A 25-acre campus with modern infrastructure designed to inspire learning, creativity, safety, and holistic development.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Campus Overview Stats */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '25', unit: 'Acres', label: 'Campus Area' },
              { value: '120+', unit: '', label: 'Classrooms' },
              { value: '12', unit: '', label: 'Science Labs' },
              { value: '30+', unit: '', label: 'Bus Routes' },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-700">{stat.value}<span className="text-lg">{stat.unit}</span></div>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Detail */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Explore" title="Our Facilities" description="Every aspect of our campus is designed with student success in mind." />
          
          <div className="space-y-16">
            {facilities.map((facility, i) => (
              <AnimatedSection key={facility.title} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:[direction:rtl] md:*:[direction:ltr]' : ''}`}>
                  <div className="relative rounded-3xl overflow-hidden min-h-[280px] shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent" />
                    <div className="absolute left-6 right-6 bottom-6">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${facility.color} text-white text-sm font-semibold shadow-lg`}>
                        <facility.icon size={16} /> {facility.title}
                      </div>
                    </div>
                  </div>
                  <div className="p-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 font-serif">{facility.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{facility.desc}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {facility.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                          <CheckCircle size={14} className="text-green-500 shrink-0" /> {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Amenities */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="More" title="Additional Amenities" description="Our campus offers a comprehensive range of amenities for a complete educational experience." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Wifi, title: 'Campus-Wide WiFi', desc: 'High-speed internet everywhere' },
              { icon: Shield, title: 'CCTV Security', desc: '24/7 surveillance & access control' },
              { icon: TreePine, title: 'Green Spaces', desc: 'Gardens, courtyards & eco-zones' },
              { icon: Music, title: 'Auditorium', desc: '800-seat multi-purpose hall' },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg">
                    <item.icon size={22} className="text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1 text-sm">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Experience Our Campus</h2>
            <p className="text-lg text-white/70 mb-8">Schedule a guided campus tour and see our world-class facilities firsthand.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-accent">Book a Tour <ArrowRight size={18} /></Link>
              <Link to="/gallery" className="btn-white">View Gallery</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
