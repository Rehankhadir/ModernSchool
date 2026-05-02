import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, ArrowUp, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="relative bg-gradient-dark text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full translate-x-1/3 translate-y-1/3" />

      {/* Newsletter Section */}
      <div className="relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 rounded-2xl p-8 md:p-12 backdrop-blur-sm border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Stay Connected</h3>
              <p className="text-white/70">Subscribe to our newsletter for latest updates, events, and announcements.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              {subscribed ? (
                <p className="text-green-400 font-medium flex items-center gap-2">✓ Thank you for subscribing!</p>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-amber-400 w-full md:w-72 transition-colors"
                    required
                  />
                  <button type="submit" className="btn-accent whitespace-nowrap">
                    <Send size={16} /> Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <GraduationCap className="text-white" size={24} />
              </div>
              <div>
                <span className="text-lg font-bold">Greenfield</span>
                <span className="block text-[10px] font-semibold text-blue-400 tracking-[0.2em] uppercase -mt-0.5">International Academy</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Empowering students with knowledge, character, and skills to become tomorrow's leaders. 
              Established in 1985, we have been shaping futures for over 38 years.
            </p>
            <div className="flex gap-3">
              {['FB', 'TW', 'IG', 'YT', 'LI'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold hover:bg-amber-500 transition-all hover:-translate-y-1">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Quick Links
              <span className="absolute bottom-[-8px] left-0 w-8 h-0.5 bg-amber-400 rounded-full" />
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Academics', path: '/academics' },
                { name: 'Admissions', path: '/admissions' },
                { name: 'Facilities', path: '/facilities' },
                { name: 'Events & News', path: '/events' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-amber-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-amber-400 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Our Programs
              <span className="absolute bottom-[-8px] left-0 w-8 h-0.5 bg-amber-400 rounded-full" />
            </h4>
            <ul className="space-y-3">
              {['Pre-Primary (K-2)', 'Primary School (3-5)', 'Middle School (6-8)', 'High School (9-12)', 'AP & Honors', 'STEM Excellence', 'Arts & Music', 'Sports Academy'].map((item) => (
                <li key={item}>
                  <span className="text-white/60 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Contact Info
              <span className="absolute bottom-[-8px] left-0 w-8 h-0.5 bg-amber-400 rounded-full" />
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center mt-0.5 shrink-0">
                  <MapPin size={16} className="text-blue-400" />
                </div>
                <span className="text-white/60 text-sm">1200 Education Avenue,<br />New York, NY 10001</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Phone size={16} className="text-blue-400" />
                </div>
                <div className="text-white/60 text-sm">
                  <p>+1 (234) 567-890</p>
                  <p>+1 (234) 567-891</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-blue-400" />
                </div>
                <div className="text-white/60 text-sm">
                  <p>info@greenfieldacademy.edu</p>
                  <p>admissions@greenfield.edu</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2025 Greenfield International Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="text-white" />
      </button>
    </footer>
  );
}
