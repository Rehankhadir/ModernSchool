import { Link } from 'react-router-dom';
import {
  FileText, ClipboardCheck, UserCheck, Calendar, ArrowRight, CheckCircle,
  Award, Clock, Phone, Mail, Download
} from 'lucide-react';
import AnimatedSection, { SectionHeader } from '../components/AnimatedSection';


export default function Admissions() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white/10 text-white/90 mb-4">Admissions 2025-26</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">Join Our Community</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">Begin your child's journey to excellence. Applications for the 2025-2026 academic year are now open.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="How to Apply" title="Admission Process" description="Our streamlined admission process ensures a smooth experience for families. Follow these simple steps to get started." />
          
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: 1, icon: FileText, title: 'Online Application', desc: 'Fill out the online application form with student and family details.', color: 'from-blue-500 to-blue-600' },
                { step: 2, icon: ClipboardCheck, title: 'Assessment', desc: 'Students take an age-appropriate entrance assessment.', color: 'from-emerald-500 to-emerald-600' },
                { step: 3, icon: UserCheck, title: 'Interview', desc: 'A personal interview with student and parent/guardian.', color: 'from-purple-500 to-purple-600' },
                { step: 4, icon: Calendar, title: 'Enrollment', desc: 'Accept offer, complete registration, and join the family!', color: 'from-amber-500 to-amber-600' },
              ].map((step, i) => (
                <AnimatedSection key={step.step} delay={i * 0.15}>
                  <div className="relative bg-white rounded-2xl p-6 border border-gray-100 card-hover h-full text-center">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                      {step.step}
                    </div>
                    <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mt-4 mb-4 shadow-lg`}>
                      <step.icon size={24} className="text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.desc}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Timeline connector for large screens */}
            <AnimatedSection className="hidden lg:block mt-2 mb-8">
              <div className="max-w-3xl mx-auto px-12">
                <div className="h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-amber-500 rounded-full" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Requirements" title="Eligibility Criteria" description="We welcome students from diverse backgrounds who demonstrate academic potential and a commitment to learning." />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { level: 'Pre-Primary', age: 'Age 3-5', grades: 'K1 - K3', req: 'Age-appropriate readiness assessment' },
              { level: 'Primary', age: 'Age 6-10', grades: 'Grade 1-5', req: 'Previous school records, entrance test' },
              { level: 'Middle School', age: 'Age 11-13', grades: 'Grade 6-8', req: 'Academic records, assessment, interview' },
              { level: 'High School', age: 'Age 14-17', grades: 'Grade 9-12', req: 'Transcripts, assessment, counselor rec.' },
            ].map((item, i) => (
              <AnimatedSection key={item.level} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 card-hover h-full">
                  <h4 className="font-bold text-gray-900 text-lg mb-1">{item.level}</h4>
                  <div className="flex gap-2 mb-3">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{item.age}</span>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{item.grades}</span>
                  </div>
                  <p className="text-sm text-gray-600">{item.req}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader badge="Investment" title="Fee Structure" description="Transparent and competitive fee structure with flexible payment options and scholarship opportunities." />
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                level: 'Pre-Primary & Primary',
                grades: 'K - Grade 5',
                annual: '$12,500',
                features: ['Full academic program', 'Textbooks & materials', 'Basic extracurriculars', 'Lunch program', 'Annual field trips'],
                popular: false,
              },
              {
                level: 'Middle School',
                grades: 'Grade 6 - 8',
                annual: '$16,800',
                features: ['Advanced curriculum', 'STEM & Arts programs', 'Sports & clubs', 'Technology fee included', 'College prep counseling'],
                popular: true,
              },
              {
                level: 'High School',
                grades: 'Grade 9 - 12',
                annual: '$21,500',
                features: ['IB & AP courses', 'Research opportunities', 'University counseling', 'Internship programs', 'All extracurriculars'],
                popular: false,
              },
            ].map((plan, i) => (
              <AnimatedSection key={plan.level} delay={i * 0.15}>
                <div className={`rounded-2xl p-8 h-full flex flex-col ${plan.popular ? 'bg-gradient-to-br from-blue-700 to-blue-900 text-white ring-2 ring-amber-400 relative' : 'bg-white border border-gray-200'} card-hover`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-blue-900 text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                  )}
                  <h4 className={`text-lg font-bold mb-1 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.level}</h4>
                  <p className={`text-sm mb-4 ${plan.popular ? 'text-blue-200' : 'text-gray-500'}`}>{plan.grades}</p>
                  <div className="mb-6">
                    <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.annual}</span>
                    <span className={`text-sm ${plan.popular ? 'text-blue-200' : 'text-gray-500'}`}> /year</span>
                  </div>
                  <ul className="space-y-3 flex-grow mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-center gap-2 text-sm ${plan.popular ? 'text-blue-100' : 'text-gray-600'}`}>
                        <CheckCircle size={16} className={plan.popular ? 'text-amber-400' : 'text-blue-500'} /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className={plan.popular ? 'btn-accent w-full justify-center' : 'btn-primary w-full justify-center'}>
                    Apply Now <ArrowRight size={16} />
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 max-w-3xl mx-auto">
            <div className="bg-blue-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-4">
              <Award className="text-amber-500 shrink-0" size={40} />
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Scholarships Available</h4>
                <p className="text-sm text-gray-600">Merit-based scholarships covering up to 100% of tuition are available for exceptional students. Need-based financial aid is also offered. Contact our admissions team to learn more.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Admission Form CTA */}
      <section className="py-24 bg-gradient-section">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-blue-500/5 border border-gray-100">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-blue-50 text-blue-700 mb-4">Apply Today</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Start Your Application</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Take the first step towards an exceptional education. Our admissions team is here to guide you through every step of the process.
                  </p>
                  <div className="space-y-3 mb-8">
                    {[
                      { icon: Clock, text: 'Applications processed within 2-3 weeks' },
                      { icon: Phone, text: 'Dedicated admissions counselor assigned' },
                      { icon: Mail, text: 'Regular updates on application status' },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-3 text-sm text-gray-600">
                        <item.icon size={16} className="text-blue-500" /> {item.text}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/contact" className="btn-primary">
                      Apply Online <ArrowRight size={16} />
                    </Link>
                    <button className="btn-secondary text-sm">
                      <Download size={16} /> Download Brochure
                    </button>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
                  <div className="text-6xl mb-4">📋</div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Important Dates</h4>
                  <div className="space-y-3 text-sm">
                    {[
                      { date: 'Jan 15, 2025', event: 'Applications Open' },
                      { date: 'Mar 31, 2025', event: 'Early Decision Deadline' },
                      { date: 'May 15, 2025', event: 'Regular Deadline' },
                      { date: 'Jun 1, 2025', event: 'Decisions Released' },
                      { date: 'Jul 15, 2025', event: 'Enrollment Deadline' },
                    ].map((d) => (
                      <div key={d.event} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                        <span className="font-semibold text-blue-700">{d.date}</span>
                        <span className="text-gray-600">{d.event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-serif">Have Questions?</h2>
            <p className="text-lg text-white/70 mb-8">Our admissions team is ready to help. Reach out to us for a personalized consultation.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-accent">Contact Admissions <ArrowRight size={18} /></Link>
              <a href="tel:+1234567890" className="btn-white"><Phone size={16} /> +1 (234) 567-890</a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
