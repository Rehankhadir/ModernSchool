import { Link } from 'react-router-dom';
import {
  BookOpen, Microscope, Globe, Lightbulb, ArrowRight, CheckCircle,
  Code, Brain, Palette, Users, BookMarked, GraduationCap,
  Target, Zap, Layers
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';

export default function Academics() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Academics</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Academic Excellence</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">A rigorous, globally recognized curriculum designed to develop critical thinkers and innovative leaders.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Curriculum" title="Our Curriculum Framework" description="We follow an internationally recognized curriculum that combines academic rigor with creative exploration and real-world application." />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                icon: BookMarked,
                title: 'International Baccalaureate (IB)',
                desc: 'Our IB programme develops inquiring, knowledgeable, and caring young people. Students engage in a broad curriculum with an international perspective.',
                features: ['Theory of Knowledge', 'Extended Essay', 'Creativity, Activity, Service', 'Cross-disciplinary Learning'],
                color: 'from-blue-500 to-blue-700',
              },
              {
                icon: GraduationCap,
                title: 'Advanced Placement (AP)',
                desc: 'College-level courses that prepare students for university success. AP courses offer rigorous academic challenges and college credit opportunities.',
                features: ['25+ AP Courses Offered', 'College Credit Eligible', 'Expert AP Faculty', '92% Pass Rate (3+)'],
                color: 'from-emerald-500 to-teal-600',
              },
              {
                icon: Layers,
                title: 'Cambridge Assessment',
                desc: 'Internationally benchmarked qualifications that provide an excellent preparation for university, employment, and life.',
                features: ['IGCSE Programs', 'A-Level Courses', 'Global Recognition', 'Skills-Based Assessment'],
                color: 'from-purple-500 to-indigo-600',
              },
            ].map((curr, i) => (
              <AnimatedSection key={curr.title} delay={i * 0.15}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 card-hover h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${curr.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <curr.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{curr.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{curr.desc}</p>
                  <ul className="space-y-2">
                    {curr.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={14} className="text-green-500 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Departments" title="Academic Departments" description="Explore our diverse range of academic departments, each led by experienced educators and equipped with cutting-edge resources." />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { icon: Microscope, title: 'Sciences', subjects: 'Physics, Chemistry, Biology, Environmental Science', color: 'from-blue-500 to-blue-600' },
              { icon: Brain, title: 'Mathematics', subjects: 'Algebra, Calculus, Statistics, Geometry', color: 'from-emerald-500 to-emerald-600' },
              { icon: Globe, title: 'Languages', subjects: 'English, French, Spanish, Mandarin, Arabic', color: 'from-purple-500 to-purple-600' },
              { icon: BookOpen, title: 'Humanities', subjects: 'History, Geography, Economics, Philosophy', color: 'from-amber-500 to-amber-600' },
              { icon: Code, title: 'Technology', subjects: 'CS, AI, Robotics, Web Development', color: 'from-cyan-500 to-cyan-600' },
              { icon: Palette, title: 'Arts', subjects: 'Visual Arts, Drama, Film, Photography', color: 'from-rose-500 to-rose-600' },
              { icon: Zap, title: 'Physical Ed', subjects: 'Athletics, Team Sports, Yoga, Swimming', color: 'from-orange-500 to-orange-600' },
              { icon: Lightbulb, title: 'Research', subjects: 'Independent Study, Capstone Projects', color: 'from-indigo-500 to-indigo-600' },
            ].map((dept, i) => (
              <AnimatedSection key={dept.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 card-hover h-full text-center">
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <dept.icon size={22} className="text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{dept.title}</h4>
                  <p className="text-xs text-gray-500">{dept.subjects}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Our Approach" title="Teaching Methodology" description="Our innovative teaching methodology combines the best of traditional and modern pedagogical practices." />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { title: 'Project-Based Learning', desc: 'Students tackle real-world problems through hands-on projects that develop critical thinking, collaboration, and creativity. Each semester includes interdisciplinary capstone projects.', icon: Target },
              { title: 'Inquiry-Driven Education', desc: 'We encourage curiosity and exploration. Students learn to ask meaningful questions, conduct research, and develop evidence-based conclusions through guided inquiry.', icon: Lightbulb },
              { title: 'Technology Integration', desc: 'Leveraging AI, AR/VR, coding, and digital tools across all subjects. Our 1:1 device program ensures every student has access to cutting-edge learning technology.', icon: Code },
              { title: 'Personalized Learning', desc: 'Adaptive learning pathways ensure each student progresses at their optimal pace. Regular assessments and individual learning plans cater to diverse learning styles.', icon: Users },
            ].map((method, i) => (
              <AnimatedSection key={method.title} delay={i * 0.1}>
                <div className="flex gap-5 p-6 rounded-2xl border border-gray-100 card-hover bg-white">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                    <method.icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{method.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{method.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Student Development */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Growth" title="Student Development Programs" description="Beyond academics, we focus on developing the whole student through diverse enrichment programs." />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Leadership Academy',
                desc: 'Student council, prefect programs, MUN, and community leadership initiatives that develop confident, responsible leaders.',
                items: ['Student Government', 'Model United Nations', 'Peer Mentoring', 'Community Service'],
                emoji: '🎯',
              },
              {
                title: 'STEM Innovation',
                desc: 'Robotics club, coding bootcamps, science olympiads, and innovation challenges that nurture scientific curiosity.',
                items: ['Robotics Club', 'Science Olympiad', 'Math League', 'Innovation Lab'],
                emoji: '🔬',
              },
              {
                title: 'Creative Arts',
                desc: 'Music, drama, visual arts, and creative writing programs that foster artistic expression and cultural appreciation.',
                items: ['Orchestra & Band', 'Theater Productions', 'Art Exhibitions', 'Creative Writing'],
                emoji: '🎨',
              },
            ].map((program, i) => (
              <AnimatedSection key={program.title} delay={i * 0.15}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 card-hover h-full">
                  <span className="text-4xl mb-4 block">{program.emoji}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{program.desc}</p>
                  <ul className="space-y-2">
                    {program.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={14} className="text-blue-500 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Experience Academic Excellence</h2>
            <p className="text-lg text-white/70 mb-8">Schedule a campus tour and discover our world-class learning environment.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="btn-accent">Apply Now <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn-white">Schedule a Tour</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
