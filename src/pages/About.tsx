import { Link } from 'react-router-dom';
import {
  GraduationCap, Heart, Shield, Target, Eye,
  Star, ArrowRight, Globe, Lightbulb, CheckCircle, Quote
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Page Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">About Us</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Our Story & Legacy</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">Over three decades of shaping futures, building character, and inspiring excellence in education.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* School History */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-blue-50 text-blue-700 mb-4">Our History</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif">A Journey of <span className="gradient-text">Excellence</span></h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in 1985 by Dr. Robert Greenfield, a visionary educator who believed every child deserves 
                access to world-class education, our academy began with just 50 students and 8 teachers in a 
                modest building.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Over the decades, Greenfield International Academy has grown into one of the most prestigious 
                educational institutions in the country. Today, we serve over 2,500 students from 45+ nationalities, 
                with a faculty of 180+ dedicated educators.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our alumni have gone on to study at Harvard, MIT, Stanford, Oxford, and other world-renowned 
                universities, and have become leaders in science, technology, arts, business, and public service.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { year: '1985', event: 'School Founded' },
                  { year: '1995', event: 'IB Accreditation' },
                  { year: '2005', event: 'STEM Center Opened' },
                  { year: '2024', event: '#1 Ranked School' },
                ].map((milestone) => (
                  <div key={milestone.year} className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
                    <span className="text-lg font-bold text-blue-700">{milestone.year}</span>
                    <span className="text-sm text-gray-700">{milestone.event}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="relative bg-gradient-to-br from-blue-100 to-indigo-50 rounded-3xl p-10 text-center">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-6 shadow-xl shadow-blue-500/20">
                  <GraduationCap size={56} className="text-white" />
                </div>
                <h3 className="text-5xl font-bold text-gray-900 mb-2">38+</h3>
                <p className="text-gray-600 text-lg">Years of Academic Excellence</p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-blue-700">2,500+</div>
                    <div className="text-xs text-gray-500 mt-1">Students</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-amber-600">15K+</div>
                    <div className="text-xs text-gray-500 mt-1">Alumni</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-emerald-600">250+</div>
                    <div className="text-xs text-gray-500 mt-1">Awards</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Our Purpose" title="Mission & Vision" description="Guided by our core values and a relentless pursuit of excellence." />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatedSection direction="left">
              <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 h-full shadow-lg shadow-blue-500/5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-6 shadow-lg">
                  <Target size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  To provide a transformative educational experience that develops intellectually curious, 
                  ethically responsible, and globally minded individuals who are prepared to lead positive 
                  change in their communities and the world.
                </p>
                <ul className="space-y-3">
                  {['Foster academic excellence and critical thinking', 'Develop character, integrity, and empathy', 'Embrace diversity and global perspectives', 'Inspire lifelong learning and innovation'].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-blue-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 h-full shadow-lg shadow-blue-500/5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-lg">
                  <Eye size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  To be the world's most admired educational institution — recognized for academic rigor, 
                  innovative pedagogy, inclusive culture, and graduates who make meaningful contributions 
                  to society.
                </p>
                <ul className="space-y-3">
                  {['Lead in educational innovation and technology', 'Create a model of inclusive global education', 'Shape compassionate leaders for tomorrow', 'Build a sustainable and connected world'].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-amber-500 mt-0.5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-14 border border-blue-100">
              <Quote size={48} className="text-blue-200 absolute top-6 left-6 md:top-10 md:left-10" />
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                <div className="shrink-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-xl shadow-blue-500/20">
                    <span className="text-4xl">👨‍🏫</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 font-serif">Principal's Message</h3>
                  <p className="text-gray-600 leading-relaxed mb-4 italic">
                    "At Greenfield International Academy, we don't just educate minds — we shape futures. 
                    Our commitment to excellence is reflected in every lesson, every interaction, and every 
                    opportunity we create for our students. We believe that education is the most powerful 
                    tool to change the world, and we are proud to be at the forefront of this mission."
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-4 italic">
                    "I invite you to be part of our vibrant learning community where every student is 
                    valued, every voice is heard, and every dream is nurtured."
                  </p>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Dr. James Anderson</p>
                    <p className="text-blue-600 font-medium text-sm">Principal & Director of Education</p>
                    <p className="text-gray-500 text-xs mt-1">Ph.D. in Educational Leadership, Harvard University</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Our Team" title="Meet Our Faculty" description="Our dedicated team of educators brings passion, expertise, and innovation to every classroom." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Dr. Sarah Williams', role: 'Head of Science', emoji: '👩‍🔬', color: 'from-blue-500 to-blue-600' },
              { name: 'Prof. Michael Chen', role: 'Head of Mathematics', emoji: '👨‍🏫', color: 'from-emerald-500 to-emerald-600' },
              { name: 'Ms. Emily Johnson', role: 'Head of Arts', emoji: '👩‍🎨', color: 'from-purple-500 to-purple-600' },
              { name: 'Mr. David Brown', role: 'Head of Sports', emoji: '🏋️', color: 'from-amber-500 to-amber-600' },
              { name: 'Dr. Lisa Park', role: 'Head of Languages', emoji: '👩‍💼', color: 'from-rose-500 to-rose-600' },
              { name: 'Mr. James Wilson', role: 'Head of Technology', emoji: '👨‍💻', color: 'from-cyan-500 to-cyan-600' },
              { name: 'Ms. Maria Garcia', role: 'Head of Music', emoji: '👩‍🎤', color: 'from-indigo-500 to-indigo-600' },
              { name: 'Dr. Robert Lee', role: 'Head of Humanities', emoji: '👨‍🎓', color: 'from-teal-500 to-teal-600' },
            ].map((faculty, i) => (
              <AnimatedSection key={faculty.name} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 text-center card-hover border border-gray-100">
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${faculty.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <span className="text-3xl">{faculty.emoji}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{faculty.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{faculty.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Our Foundation" title="Core Values" description="The principles that guide everything we do at Greenfield International Academy." />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: Star, title: 'Excellence', desc: 'Striving for the highest standards in all endeavors.', color: 'from-amber-500 to-orange-500' },
              { icon: Heart, title: 'Compassion', desc: 'Caring for our community and the world around us.', color: 'from-rose-500 to-pink-500' },
              { icon: Shield, title: 'Integrity', desc: 'Acting with honesty, ethics, and accountability.', color: 'from-blue-500 to-indigo-500' },
              { icon: Globe, title: 'Diversity', desc: 'Celebrating differences and embracing global perspectives.', color: 'from-emerald-500 to-teal-500' },
              { icon: Lightbulb, title: 'Innovation', desc: 'Embracing creativity and forward-thinking solutions.', color: 'from-purple-500 to-violet-500' },
            ].map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="text-center p-6 rounded-2xl border border-gray-100 card-hover bg-white h-full">
                  <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <value.icon size={24} className="text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-sm text-gray-600">{value.desc}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Want to Be Part of Our Story?</h2>
            <p className="text-lg text-white/70 mb-8">Join the Greenfield family and give your child the education they deserve.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="btn-accent">Apply Now <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn-white">Contact Us</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
