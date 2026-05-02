import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Campus', 'Events', 'Sports', 'Arts', 'STEM', 'Celebrations'];

const galleryItems = [
  { title: 'Main Campus Building', category: 'Campus', image: '/images/campus-exterior.jpg', span: 'md:col-span-2 md:row-span-2' },
  { title: 'Science Lab in Action', category: 'STEM', image: '/images/science-lab.jpg' },
  { title: 'Creative Learning Spaces', category: 'Arts', image: '/images/library-reading.jpg' },
  { title: 'Student Sports Practice', category: 'Sports', image: '/images/sports-activity.jpg' },
  { title: 'Family Welcome Experience', category: 'Events', image: '/images/hero-school-family.jpg' },
  { title: 'Digital Library', category: 'Campus', image: '/images/library-reading.jpg', span: 'md:col-span-2' },
  { title: 'Awards & Recognition', category: 'Celebrations', image: '/images/hero-school-family.jpg' },
  { title: 'Robotics & STEM Discovery', category: 'STEM', image: '/images/science-lab.jpg' },
  { title: 'Athletics Training', category: 'Sports', image: '/images/sports-activity.jpg' },
  { title: 'Smart Classroom Collaboration', category: 'Arts', image: '/images/smart-classroom.jpg' },
  { title: 'Graduation Day Moments', category: 'Celebrations', image: '/images/hero-school-family.jpg', span: 'md:col-span-2' },
  { title: 'International Community Day', category: 'Events', image: '/images/campus-exterior.jpg' },
  { title: 'Coding Bootcamp', category: 'STEM', image: '/images/smart-classroom.jpg' },
  { title: 'Championship Sports Spirit', category: 'Sports', image: '/images/sports-activity.jpg' },
  { title: 'Student Showcase Event', category: 'Events', image: '/images/hero-school-family.jpg' },
  { title: 'Campus Aerial Atmosphere', category: 'Campus', image: '/images/campus-exterior.jpg' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter(i => i.category === activeCategory);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Gallery</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Campus Gallery</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">Explore the vibrant life at Greenfield through our gallery of campus highlights, events, and student achievements.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <AnimatedSection key={item.title + activeCategory} delay={i * 0.05} className={item.span || ''}>
                <motion.div
                  layout
                  onClick={() => setSelected(item)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer h-full min-h-[180px] ${item.span?.includes('row-span-2') ? 'md:min-h-[376px]' : ''}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent group-hover:from-slate-950/76 transition-colors" />
                  <div className="absolute inset-x-4 bottom-4 z-10">
                    <span className="text-xs font-semibold bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full inline-block mb-2">{item.category}</span>
                    <p className="text-white font-semibold text-sm md:text-base">{item.title}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="rounded-3xl max-w-4xl w-full overflow-hidden relative bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-white/80 hover:text-white z-10">
                <X size={28} />
              </button>
              <div className="relative">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full max-h-[78vh] object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute left-6 right-6 bottom-6">
                  <span className="text-xs font-semibold bg-white/15 backdrop-blur-sm text-white px-3 py-1 rounded-full inline-block mb-3">{selected.category}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{selected.title}</h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Want to See More?</h2>
            <p className="text-lg text-white/70 mb-8">Visit our campus and experience the Greenfield difference in person.</p>
            <Link to="/contact" className="btn-accent">Schedule a Visit <ArrowRight size={18} /></Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
