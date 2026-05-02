import { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: '', inquiryType: 'General',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Get in Touch</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Contact Us</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">We'd love to hear from you. Reach out for admissions inquiries, campus tours, or any questions.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-12 z-10 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: MapPin, title: 'Visit Us', info: '1200 Education Avenue, New York, NY 10001', color: 'from-blue-500 to-blue-600' },
              { icon: Phone, title: 'Call Us', info: '+1 (234) 567-890\n+1 (234) 567-891', color: 'from-emerald-500 to-emerald-600' },
              { icon: Mail, title: 'Email Us', info: 'info@greenfieldacademy.edu\nadmissions@greenfield.edu', color: 'from-purple-500 to-purple-600' },
              { icon: Clock, title: 'Office Hours', info: 'Mon-Fri: 8:00 AM - 5:00 PM\nSat: 9:00 AM - 1:00 PM', color: 'from-amber-500 to-amber-600' },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-100 card-hover h-full text-center border border-gray-100">
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <item.icon size={22} className="text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{item.info}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <AnimatedSection direction="left">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-gray-100 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 font-serif">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">Fill out the form and our team will get back to you within 24 hours.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 mx-auto rounded-full bg-green-50 flex items-center justify-center mb-6">
                      <CheckCircle size={40} className="text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-600 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary">
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
                      <div className="flex flex-wrap gap-2">
                        {['General', 'Admissions', 'Campus Tour', 'Career', 'Other'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData({ ...formData, inquiryType: type })}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                              formData.inquiryType === type
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                          placeholder="+1 (234) 567-890"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                          placeholder="How can we help?"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center py-3.5">
                      <Send size={18} /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Map & Info */}
            <AnimatedSection direction="right">
              <div className="space-y-6">
                {/* Map */}
                <div className="rounded-3xl overflow-hidden shadow-xl shadow-gray-100 border border-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2!2d-73.99!3d40.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzAwLjAiTiA3M8KwNTknMjQuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="School Location"
                    className="w-full"
                  />
                </div>

                {/* Social & Quick Links */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Connect With Us</h3>
                  <div className="flex gap-3 mb-6">
                    {[
                      { name: 'Facebook', abbr: 'FB', color: 'bg-blue-600' },
                      { name: 'Twitter', abbr: 'TW', color: 'bg-sky-500' },
                      { name: 'Instagram', abbr: 'IG', color: 'bg-pink-500' },
                      { name: 'YouTube', abbr: 'YT', color: 'bg-red-600' },
                      { name: 'LinkedIn', abbr: 'LI', color: 'bg-blue-700' },
                    ].map((social) => (
                      <a key={social.name} href="#" className={`${social.color} text-white w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold hover:-translate-y-1 transition-transform shadow-lg`}>
                        {social.abbr}
                      </a>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 text-sm">Quick Contacts</h4>
                    {[
                      { dept: 'Admissions Office', email: 'admissions@greenfield.edu', phone: '+1 (234) 567-892' },
                      { dept: 'Academic Office', email: 'academics@greenfield.edu', phone: '+1 (234) 567-893' },
                      { dept: 'Parent Relations', email: 'parents@greenfield.edu', phone: '+1 (234) 567-894' },
                    ].map((dept) => (
                      <div key={dept.dept} className="bg-white rounded-xl p-3 text-sm">
                        <p className="font-semibold text-gray-900">{dept.dept}</p>
                        <p className="text-gray-500 text-xs">{dept.email} · {dept.phone}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Visit Our Campus</h2>
            <p className="text-lg text-white/70 mb-8">Schedule a guided tour and experience the Greenfield difference firsthand.</p>
            <a href="tel:+1234567890" className="btn-accent"><Phone size={16} /> Call +1 (234) 567-890</a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
