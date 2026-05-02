import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap, BookOpen, Users, Award, Trophy, Star, ArrowRight,
  Globe, Lightbulb, Heart, Shield, Target, Sparkles, Calendar,
  ChevronRight, Play, CheckCircle, Zap, TrendingUp,
  BookMarked, Microscope, Palette, Music, Dumbbell, Monitor
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

function Counter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full animate-blob" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-400/10 rounded-full animate-blob" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-400/10 rounded-full animate-blob" style={{ animationDelay: '4s' }} />
          <div className="absolute inset-0 pattern-grid opacity-25" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.16),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.16),transparent_22%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20 w-full">
          <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8"
              >
                <Sparkles size={16} className="text-amber-400" />
                <span className="text-white/90 text-sm font-medium">Trusted by 2,500+ families for academic excellence & care</span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.08]">
                A School Parents <span className="gradient-text-gold">Trust</span>,
                <br />
                A Future Children <br className="hidden md:block" /> Love
              </h1>

              <p className="text-lg md:text-xl text-white/75 mb-8 max-w-2xl leading-relaxed">
                Greenfield International Academy combines rigorous academics, character education, outstanding pastoral care,
                and world-class opportunities so your child feels safe, inspired, and ready for tomorrow.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-10 max-w-2xl">
                {['Safe & nurturing environment', '98% top university acceptance', 'International curriculum with STEM focus', 'Dedicated counselors and mentors'].map((item) => (
                  <div key={item} className="glass rounded-2xl px-4 py-3 flex items-center gap-3 text-white/90 text-sm">
                    <CheckCircle size={18} className="text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/admissions" className="btn-accent text-base py-3.5 px-8">
                  Apply for 2025–26 <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="btn-white text-base py-3.5 px-8">
                  <Play size={18} /> Book a Campus Tour
                </Link>
              </div>

              <div className="flex flex-wrap gap-8">
                {[
                  { label: 'Years of Excellence', value: '38+' },
                  { label: 'Student-Faculty Ratio', value: '12:1' },
                  { label: 'College Acceptance', value: '98%' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <div className="text-2xl font-bold text-amber-400">{stat.value}</div>
                    <div className="text-xs text-white/55 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.85 }}
              className="relative"
            >
              <div className="relative max-w-2xl mx-auto">
                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_30px_80px_rgba(15,23,42,0.45)]">
                  <img
                    src="/images/hero-school-family.jpg"
                    alt="Happy students, teacher, and parent at Greenfield International Academy"
                    className="h-[420px] sm:h-[520px] w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/10 to-transparent" />

                  <div className="absolute left-5 right-5 bottom-5 glass rounded-2xl p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-white/65 mb-2">Parent First Experience</p>
                        <h3 className="text-xl font-bold">Guidance, care, and confidence at every stage</h3>
                      </div>
                      <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
                        <Trophy size={16} /> Award-Winning Campus
                      </div>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.95 }}
                  className="hidden md:block absolute -left-8 top-12 glass-white rounded-2xl p-4 shadow-2xl max-w-[220px]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                      <Shield size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Student Safety</p>
                      <p className="text-xs text-gray-500">Secure campus & pastoral support</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.05 }}
                  className="hidden md:block absolute -right-8 bottom-12 glass-white rounded-2xl p-4 shadow-2xl max-w-[230px]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                      <Heart size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Whole-Child Growth</p>
                      <p className="text-xs text-gray-500">Academics, wellbeing, arts & leadership</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* School Introduction */}
      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 pattern-dots" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl shadow-[0_25px_80px_rgba(30,64,175,0.14)]">
                  <img
                    src="/images/campus-exterior.jpg"
                    alt="Greenfield International Academy campus exterior"
                    className="h-[520px] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/10 to-transparent" />

                  <div className="absolute left-5 right-5 bottom-5 grid grid-cols-2 gap-3">
                    {[
                      { icon: GraduationCap, value: '2,500+', label: 'Happy Students', tint: 'from-blue-500 to-blue-700' },
                      { icon: Award, value: '250+', label: 'Awards Won', tint: 'from-amber-500 to-orange-600' },
                      { icon: Users, value: '180+', label: 'Expert Faculty', tint: 'from-emerald-500 to-teal-600' },
                      { icon: Globe, value: '45+', label: 'Nationalities', tint: 'from-purple-500 to-indigo-600' },
                    ].map((item) => (
                      <div key={item.label} className="glass rounded-2xl p-4 text-white">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.tint} flex items-center justify-center mb-3`}>
                          <item.icon size={18} className="text-white" />
                        </div>
                        <div className="text-xl font-bold">{item.value}</div>
                        <div className="text-xs text-white/70">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-400 rounded-2xl -z-10 opacity-40" />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-blue-50 text-blue-700 mb-4">
                Welcome to Greenfield
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-serif leading-tight">
                A Legacy of Excellence in <span className="gradient-text">Education</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in 1985, Greenfield International Academy has been at the forefront of educational 
                excellence for over three decades. Our holistic approach combines rigorous academics with 
                character development, creative arts, and athletic programs.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We believe every child is unique and deserves an education that nurtures their individual 
                talents while preparing them for the challenges of a rapidly changing world. Our 
                internationally recognized curriculum, state-of-the-art facilities, and dedicated faculty 
                create an environment where students thrive.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {['IB Curriculum', 'STEM Focus', 'Arts Integration', 'Sports Excellence'].map((item) => (
                  <span key={item} className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 px-4 py-2 rounded-full">
                    <CheckCircle size={16} className="text-green-500" /> {item}
                  </span>
                ))}
              </div>
              <Link to="/about" className="btn-primary">
                Discover Our Story <ArrowRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: GraduationCap, value: 2500, suffix: '+', label: 'Students Enrolled', color: 'text-blue-400' },
              { icon: Users, value: 180, suffix: '+', label: 'Expert Faculty', color: 'text-amber-400' },
              { icon: Trophy, value: 250, suffix: '+', label: 'Awards & Honors', color: 'text-emerald-400' },
              { icon: TrendingUp, value: 98, suffix: '%', label: 'College Acceptance', color: 'text-purple-400' },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="glass rounded-2xl p-8 hover:bg-white/20 transition-colors">
                  <stat.icon className={`mx-auto mb-4 ${stat.color}`} size={36} />
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-white/60 text-sm">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Why Greenfield"
            title="Why Choose Our Academy"
            description="We provide a comprehensive educational experience that goes beyond the classroom, preparing students for success in an ever-changing world."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: 'World-Class Curriculum',
                desc: 'International Baccalaureate and Cambridge-aligned curriculum with AP course offerings, designed for global readiness.',
                color: 'from-blue-500 to-blue-700',
              },
              {
                icon: Users,
                title: 'Expert Faculty',
                desc: '180+ highly qualified educators with advanced degrees, bringing passion and expertise to every classroom.',
                color: 'from-emerald-500 to-teal-600',
              },
              {
                icon: Monitor,
                title: 'Smart Classrooms',
                desc: 'Technology-integrated learning with interactive smart boards, 1:1 device programs, and AI-enhanced education tools.',
                color: 'from-purple-500 to-indigo-600',
              },
              {
                icon: Shield,
                title: 'Safe Environment',
                desc: 'Comprehensive security systems, trained counselors, and a nurturing community that prioritizes student well-being.',
                color: 'from-rose-500 to-pink-600',
              },
              {
                icon: Globe,
                title: 'Global Exposure',
                desc: 'International exchange programs, MUN conferences, and partnerships with schools across 25+ countries.',
                color: 'from-cyan-500 to-blue-600',
              },
              {
                icon: Target,
                title: 'Holistic Development',
                desc: 'Equal emphasis on academics, sports, arts, leadership, and community service for well-rounded growth.',
                color: 'from-amber-500 to-orange-600',
              },
            ].map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 0.1}>
                <div className="group relative bg-white rounded-2xl p-8 border border-gray-100 card-hover cursor-pointer h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <feature.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-gradient-section relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Our Programs"
            title="Academic Programs"
            description="From early childhood to high school, our programs are designed to challenge, inspire, and prepare students for a lifetime of learning."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookMarked, title: 'Pre-Primary', grades: 'K-2', students: '320', desc: 'Play-based learning fostering curiosity and foundational skills.', color: 'from-pink-500 to-rose-500' },
              { icon: Lightbulb, title: 'Primary School', grades: '3-5', students: '580', desc: 'Core academics with integrated arts, technology, and character education.', color: 'from-blue-500 to-indigo-500' },
              { icon: Microscope, title: 'Middle School', grades: '6-8', students: '640', desc: 'Exploratory learning with advanced STEM, languages, and electives.', color: 'from-emerald-500 to-teal-500' },
              { icon: GraduationCap, title: 'High School', grades: '9-12', students: '720', desc: 'College-prep with AP courses, research projects, and internships.', color: 'from-amber-500 to-orange-500' },
            ].map((program, i) => (
              <AnimatedSection key={program.title} delay={i * 0.1}>
                <div className="group bg-white rounded-2xl overflow-hidden card-hover h-full border border-gray-100">
                  <div className={`h-2 bg-gradient-to-r ${program.color}`} />
                  <div className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <program.icon size={22} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{program.title}</h3>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Grades {program.grades}</span>
                      <span className="text-xs text-gray-500">{program.students} students</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{program.desc}</p>
                    <Link to="/academics" className="text-sm font-semibold text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Campus & Facilities"
            title="World-Class Facilities"
            description="Our state-of-the-art campus spans 25 acres with modern facilities designed to inspire learning, creativity, and growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Monitor, title: 'Smart Classrooms', desc: '120+ digitally equipped rooms', gradient: 'from-blue-500 to-blue-600', image: '/images/smart-classroom.jpg' },
              { icon: BookOpen, title: 'Digital Library', desc: '50,000+ volumes & e-resources', gradient: 'from-emerald-500 to-emerald-600', image: '/images/library-reading.jpg' },
              { icon: Microscope, title: 'Science Labs', desc: '12 advanced research labs', gradient: 'from-purple-500 to-purple-600', image: '/images/science-lab.jpg' },
              { icon: Dumbbell, title: 'Sports Complex', desc: 'Olympic-size pool & fields', gradient: 'from-rose-500 to-rose-600', image: '/images/sports-activity.jpg' },
              { icon: Palette, title: 'Creative Spaces', desc: 'Design, studio, and exhibition learning', gradient: 'from-amber-500 to-amber-600', image: '/images/campus-exterior.jpg' },
              { icon: Music, title: 'Welcoming Campus', desc: 'Beautiful grounds with safe, inspiring spaces', gradient: 'from-cyan-500 to-cyan-600', image: '/images/hero-school-family.jpg' },
            ].map((facility, i) => (
              <AnimatedSection key={facility.title} delay={i * 0.1}>
                <Link to="/facilities" className="group block">
                  <div className="relative bg-white rounded-2xl border border-gray-100 card-hover overflow-hidden h-full">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent" />
                      <div className={`absolute left-4 top-4 w-12 h-12 rounded-xl bg-gradient-to-br ${facility.gradient} flex items-center justify-center shadow-lg`}>
                        <facility.icon size={22} className="text-white" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{facility.title}</h3>
                      <p className="text-sm text-gray-500">{facility.desc}</p>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/facilities" className="btn-secondary">
              View All Facilities <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-section relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Testimonials"
            title="What Parents & Students Say"
            description="Hear from our community about the Greenfield experience and how it has transformed lives."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Greenfield Academy has been transformative for our daughter. The teachers genuinely care about each student's growth, and the international exposure has broadened her horizons immensely.",
                name: 'Sarah Mitchell',
                role: 'Parent of Grade 10 Student',
                rating: 5,
              },
              {
                quote: "The STEM program here is exceptional. I've had opportunities to participate in international science olympiads and research projects that have shaped my passion for engineering.",
                name: 'Arjun Patel',
                role: 'Grade 12 Student',
                rating: 5,
              },
              {
                quote: "As an alumni, I can confidently say that Greenfield prepared me for success at MIT. The rigorous academics and emphasis on critical thinking gave me a strong foundation.",
                name: 'Emily Chen',
                role: 'Alumni, Class of 2020',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <AnimatedSection key={testimonial.name} delay={i * 0.15}>
                <div className="bg-white rounded-2xl p-8 shadow-lg shadow-gray-100 card-hover h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array(testimonial.rating).fill(0).map((_, j) => (
                      <Star key={j} size={18} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed italic flex-grow mb-6">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Events & News */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Latest Updates"
            title="News & Upcoming Events"
            description="Stay updated with the latest happenings, achievements, and upcoming events at Greenfield Academy."
          />

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                tag: 'Event',
                tagColor: 'bg-blue-100 text-blue-700',
                date: 'March 15, 2025',
                title: 'Annual Science & Innovation Fair',
                desc: 'Students showcase groundbreaking projects in science, technology, and engineering at our annual fair open to all families.',
                icon: Microscope,
              },
              {
                tag: 'Achievement',
                tagColor: 'bg-amber-100 text-amber-700',
                date: 'March 8, 2025',
                title: 'Students Win International Math Olympiad',
                desc: 'Our team of 5 students secured gold and silver medals at the International Mathematics Olympiad in Singapore.',
                icon: Trophy,
              },
              {
                tag: 'News',
                tagColor: 'bg-emerald-100 text-emerald-700',
                date: 'February 28, 2025',
                title: 'New STEM Innovation Lab Inaugurated',
                desc: 'State-of-the-art robotics and AI lab inaugurated with industry partnerships including Google and Microsoft.',
                icon: Zap,
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.15}>
                <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover h-full">
                  <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center relative overflow-hidden">
                    <item.icon size={48} className="text-blue-300 group-hover:scale-110 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${item.tagColor}`}>{item.tag}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.desc}</p>
                    <Link to="/events" className="text-sm font-semibold text-blue-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/events" className="btn-secondary">
              View All News & Events <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-10" />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Campus Life"
            title="Life at Greenfield"
            description="Explore vibrant moments from our campus — from academic pursuits to cultural celebrations and sporting triumphs."
            light
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Science Lab', image: '/images/science-lab.jpg', col: 'md:col-span-2', row: 'md:row-span-2' },
              { label: 'Sports Day', image: '/images/sports-activity.jpg' },
              { label: 'Library', image: '/images/library-reading.jpg' },
              { label: 'Smart Learning', image: '/images/smart-classroom.jpg' },
              { label: 'Campus Life', image: '/images/campus-exterior.jpg' },
              { label: 'Parent Welcome', image: '/images/hero-school-family.jpg', col: 'md:col-span-2' },
            ].map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.1} className={`${item.col || ''} ${item.row || ''}`}>
                <div className="group relative rounded-2xl overflow-hidden cursor-pointer h-full min-h-[180px] border border-white/10 hover:border-white/30 transition-colors">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/15 to-transparent group-hover:from-slate-950/72 transition-colors" />
                  <div className="absolute left-4 right-4 bottom-4 flex items-end justify-between gap-3">
                    <span className="text-white font-semibold text-sm md:text-base">{item.label}</span>
                    <span className="text-[11px] font-semibold bg-white/15 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">View</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link to="/gallery" className="btn-accent">
              View Full Gallery <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            badge="Recognition"
            title="Awards & Achievements"
            description="Our commitment to excellence has been recognized by leading educational organizations worldwide."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Award, label: 'Best International School', org: 'World Education Awards 2024', color: 'text-amber-500' },
              { icon: Star, label: 'Academic Excellence', org: 'National Education Board', color: 'text-blue-500' },
              { icon: Shield, label: 'Safest Campus Award', org: 'Safety Council 2024', color: 'text-emerald-500' },
              { icon: Heart, label: 'Community Impact Award', org: 'UNESCO Recognition', color: 'text-rose-500' },
            ].map((award, i) => (
              <AnimatedSection key={award.label} delay={i * 0.1}>
                <div className="text-center p-6 rounded-2xl border border-gray-100 card-hover bg-white">
                  <award.icon className={`mx-auto mb-4 ${award.color}`} size={40} />
                  <h4 className="font-bold text-gray-900 mb-1 text-sm">{award.label}</h4>
                  <p className="text-xs text-gray-500">{award.org}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader
            badge="FAQs"
            title="Frequently Asked Questions"
            description="Find answers to commonly asked questions about admissions, curriculum, and campus life."
          />
          <FAQSection />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute top-10 left-10 w-40 h-40 bg-amber-400/10 rounded-full animate-float" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-blue-400/10 rounded-full animate-float-slow" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-6">
              Begin Your Journey
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif leading-tight">
              Ready to Shape Your <span className="gradient-text-gold">Child's Future?</span>
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Join our diverse community of learners. Applications for the 2025-2026 academic year are now open. 
              Limited seats available.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="btn-accent text-base py-4 px-10">
                Apply for Admission <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-white text-base py-4 px-10">
                Schedule a Visit
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { q: 'What is the admission process?', a: 'Our admission process includes an online application, entrance assessment, student interview, and parent meeting. Applications can be submitted through our website, and the entire process takes approximately 2-3 weeks.' },
    { q: 'What curriculum does the school follow?', a: 'We follow an International Baccalaureate (IB) aligned curriculum enhanced with Cambridge assessment standards. We also offer Advanced Placement (AP) courses for high school students.' },
    { q: 'What is the student-teacher ratio?', a: 'We maintain an optimal 12:1 student-teacher ratio to ensure personalized attention and effective learning for every student.' },
    { q: 'Are scholarships available?', a: 'Yes, we offer merit-based scholarships covering up to 100% tuition for exceptional students. Need-based financial aid is also available. Applications are reviewed annually.' },
    { q: 'What extracurricular activities are offered?', a: 'We offer 50+ clubs and activities including robotics, debate, MUN, music, drama, visual arts, swimming, basketball, soccer, cricket, and community service programs.' },
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <AnimatedSection key={i} delay={i * 0.1}>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-900">{faq.q}</span>
              <ChevronRight
                size={20}
                className={`text-blue-500 transition-transform shrink-0 ${openIndex === i ? 'rotate-90' : ''}`}
              />
            </button>
            {openIndex === i && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="px-6 pb-5"
              >
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            )}
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
