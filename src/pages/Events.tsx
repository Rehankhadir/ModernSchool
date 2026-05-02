import { Link } from 'react-router-dom';
import {
  Calendar, Clock, MapPin, ArrowRight, Trophy,
  Users, Zap, Star, Megaphone
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';

const upcomingEvents = [
  { date: 'Mar 15', month: '2025', title: 'Annual Science & Innovation Fair', time: '9:00 AM - 4:00 PM', location: 'Main Campus', desc: 'Students showcase groundbreaking projects in science, technology, and engineering.', tag: 'STEM', color: 'bg-blue-500' },
  { date: 'Mar 22', month: '2025', title: 'Spring Music Concert', time: '6:00 PM - 9:00 PM', location: 'Grand Auditorium', desc: 'An evening of musical performances featuring our orchestra, choir, and band.', tag: 'Arts', color: 'bg-purple-500' },
  { date: 'Apr 5', month: '2025', title: 'International Culture Festival', time: '10:00 AM - 6:00 PM', location: 'Sports Complex', desc: 'Celebrate our diverse community with food, performances, and cultural exhibitions.', tag: 'Cultural', color: 'bg-emerald-500' },
  { date: 'Apr 18', month: '2025', title: 'Career Day 2025', time: '9:00 AM - 3:00 PM', location: 'Conference Center', desc: 'Industry leaders and alumni share insights on various career paths and opportunities.', tag: 'Career', color: 'bg-amber-500' },
  { date: 'May 1', month: '2025', title: 'Annual Sports Championship', time: 'All Day', location: 'Sports Complex', desc: 'Inter-house sports competition featuring athletics, swimming, basketball, and more.', tag: 'Sports', color: 'bg-rose-500' },
  { date: 'May 20', month: '2025', title: 'Graduation Ceremony', time: '10:00 AM - 1:00 PM', location: 'Grand Auditorium', desc: 'Celebrating the achievements of our graduating Class of 2025.', tag: 'Academic', color: 'bg-indigo-500' },
];

const newsArticles = [
  { tag: 'Achievement', tagColor: 'bg-amber-100 text-amber-700', date: 'Mar 8, 2025', title: 'Students Win International Math Olympiad', desc: 'Five students secured gold and silver medals at the International Mathematics Olympiad in Singapore, competing against 800+ participants from 45 countries.', icon: Trophy },
  { tag: 'Innovation', tagColor: 'bg-blue-100 text-blue-700', date: 'Feb 28, 2025', title: 'New AI & Robotics Lab Inaugurated', desc: 'Our state-of-the-art AI and Robotics lab was inaugurated with partnerships from Google, Microsoft, and MIT Media Lab.', icon: Zap },
  { tag: 'Recognition', tagColor: 'bg-emerald-100 text-emerald-700', date: 'Feb 15, 2025', title: 'Ranked #1 International School', desc: 'Greenfield has been ranked #1 in the World Education Awards for the third consecutive year for academic excellence.', icon: Star },
  { tag: 'Community', tagColor: 'bg-purple-100 text-purple-700', date: 'Jan 25, 2025', title: 'Community Service Week Success', desc: 'Over 500 students participated in community service projects, contributing 2,000+ volunteer hours across the city.', icon: Users },
];

const announcements = [
  'Summer Camp 2025 registrations open — Early bird discounts available until April 15th.',
  'Parent-Teacher Conference scheduled for March 28-29. Book your slot online.',
  'New bus routes for 2025-26 session — Check the transportation page for details.',
  'Annual School Magazine submissions due by April 10th. Share your creative work!',
];

export default function Events() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Stay Updated</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Events & News</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">Stay connected with the latest happenings, achievements, and upcoming events at Greenfield Academy.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Announcements Banner */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-start gap-3">
            <Megaphone className="text-amber-600 shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-amber-800 text-sm mb-2">📢 Announcements</h4>
              <ul className="space-y-1">
                {announcements.map((a, i) => (
                  <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Calendar" title="Upcoming Events" description="Mark your calendars for these exciting upcoming events and activities." />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, i) => (
              <AnimatedSection key={event.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover h-full">
                  <div className="flex items-stretch">
                    <div className={`${event.color} text-white p-4 flex flex-col items-center justify-center min-w-[80px]`}>
                      <span className="text-2xl font-bold leading-none">{event.date.split(' ')[0]}</span>
                      <span className="text-xs mt-1 opacity-90">{event.date.split(' ')[1]}</span>
                    </div>
                    <div className="p-5 flex-grow">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${event.color} text-white inline-block mb-2`}>{event.tag}</span>
                      <h4 className="font-bold text-gray-900 mb-2">{event.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{event.desc}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Clock size={12} /> {event.time}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} /> {event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="News" title="Latest News & Activities" description="Stay informed about our students' achievements, school initiatives, and community activities." />
          
          <div className="grid md:grid-cols-2 gap-8">
            {newsArticles.map((article, i) => (
              <AnimatedSection key={article.title} delay={i * 0.1}>
                <div className="group bg-white rounded-2xl overflow-hidden card-hover h-full border border-gray-100">
                  <div className="h-40 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
                    <article.icon size={48} className="text-blue-300 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${article.tagColor}`}>{article.tag}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} /> {article.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{article.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{article.desc}</p>
                  </div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Don't Miss Out</h2>
            <p className="text-lg text-white/70 mb-8">Subscribe to our newsletter and stay updated with all events and news.</p>
            <Link to="/contact" className="btn-accent">Get In Touch <ArrowRight size={18} /></Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
