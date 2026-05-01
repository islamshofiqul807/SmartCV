import { Link } from 'react-router-dom';
import { Zap, Shield, Download, Eye, Sparkles, Star, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const FEATURES = [
  { icon: Sparkles, title: 'AI-Powered Writing', desc: 'Claude AI rewrites your experience with strong action verbs and ATS-friendly language — automatically.', color: 'text-violet-600 bg-violet-50' },
  { icon: Shield, title: 'ATS Optimized', desc: 'Every CV passes Applicant Tracking Systems. Clean structure, right keywords, proper formatting.', color: 'text-green-600 bg-green-50' },
  { icon: Eye, title: 'Live Preview', desc: 'See every change instantly on a pixel-perfect A4 preview. What you see is exactly what you download.', color: 'text-blue-600 bg-blue-50' },
  { icon: Download, title: 'One-Click PDF', desc: 'Download a clean, print-ready PDF that looks perfect in any email attachment or upload portal.', color: 'text-orange-600 bg-orange-50' },
  { icon: Zap, title: 'Resume Scoring', desc: 'Get an instant AI score on your CV — completeness, keyword strength, and impact language.', color: 'text-red-600 bg-red-50' },
  { icon: Star, title: 'Multiple Templates', desc: 'Three professionally designed, ATS-proven templates. Choose Classic, Modern, or Minimal.', color: 'text-amber-600 bg-amber-50' },
];

const TESTIMONIALS = [
  { name: 'Nadia Rahman', role: 'Software Engineer, Dhaka', text: 'Got my first interview call within 3 days of using SmartCV. The AI enhancement made my experience sound so much more professional.', rating: 5 },
  { name: 'Karim Ahmed', role: 'Marketing Executive, Chittagong', text: 'I was struggling to write about myself. The AI did it for me in seconds and it sounded exactly like a professional wrote it.', rating: 5 },
  { name: 'Sadia Islam', role: 'Fresh Graduate, Sylhet', text: 'As a fresh grad I had nothing on my CV. SmartCV helped me frame my university projects as real achievements. Got a job in 2 weeks!', rating: 5 },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Fill Your Details', desc: 'Enter your personal info, work history, education, and skills in our intuitive form.' },
  { step: '02', title: 'AI Enhances It', desc: 'One click — Claude AI rewrites everything with professional language and ATS keywords.' },
  { step: '03', title: 'Download & Apply', desc: 'Download your polished PDF and start applying to Bdjobs, LinkedIn, and beyond.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="pt-28 pb-20 px-4 bg-gradient-to-b from-violet-50 via-white to-white">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
            AI-Powered Resume Builder for Bangladesh 🇧🇩
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Build a CV That Gets You{' '}
            <span className="gradient-text">Hired</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-8 leading-relaxed">
            The complete CV platform for Bangladesh job seekers. AI writes it, ATS approves it, recruiters love it. Free to start — no design skills needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 justify-center">
              Build My CV Free <ArrowRight size={16} />
            </Link>
            <a href="#how" className="btn-secondary text-base px-8 py-3.5 justify-center">See How It Works</a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-14 pt-10 border-t border-gray-100">
            {[['10,000+', 'CVs Created'], ['98%', 'ATS Pass Rate'], ['3 min', 'Average Build Time'], ['Free', 'Forever Plan']].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-gray-900">{val}</p>
                <p className="text-xs text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero CV Mockup */}
        <div className="max-w-2xl mx-auto mt-14 relative">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl shadow-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-violet-600 to-violet-500 p-6 pb-5">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm">MK</div>
                <div>
                  <p className="text-white font-bold text-lg leading-none">Mohammad Karim</p>
                  <p className="text-white/70 text-xs mt-0.5">Senior Software Engineer · Dhaka, BD</p>
                </div>
                <span className="ml-auto badge bg-green-400/20 text-green-200 text-xs">✓ ATS Ready</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-white/60">
                <span>mkarim@gmail.com</span><span>+880 1711 234567</span><span>linkedin.com/in/mkarim</span>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-1">Summary</p>
                <div className="space-y-1.5">
                  <div className="h-2 bg-gray-100 rounded-full w-full" />
                  <div className="h-2 bg-gray-100 rounded-full w-4/5" />
                </div>
              </div>
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-1">Experience</p>
                <div className="flex items-center justify-between mb-1">
                  <div className="h-2.5 bg-gray-800 rounded-full w-40" />
                  <div className="h-2 bg-gray-100 rounded-full w-20" />
                </div>
                <div className="space-y-1 pl-3">
                  <div className="h-1.5 bg-gray-100 rounded-full w-full" />
                  <div className="h-1.5 bg-gray-100 rounded-full w-11/12" />
                  <div className="h-1.5 bg-gray-100 rounded-full w-3/4" />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2">Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'Docker', 'Git'].map(s => (
                    <span key={s} className="text-xs px-2 py-0.5 bg-violet-50 text-violet-700 rounded-full border border-violet-100">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Floating badges */}
          <div className="absolute -left-8 top-16 hidden md:flex items-center gap-2 bg-white rounded-xl border border-gray-100 shadow-lg px-3 py-2 text-xs font-medium text-gray-700">
            <span className="text-green-500">✓</span> AI Enhanced
          </div>
          <div className="absolute -right-8 bottom-12 hidden md:flex items-center gap-2 bg-white rounded-xl border border-gray-100 shadow-lg px-3 py-2 text-xs font-medium text-gray-700">
            <span>📊</span> Score: 91/100
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag mb-3">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Ready in 3 steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="text-center relative">
                {i < 2 && <div className="hidden md:block absolute top-8 right-0 w-full h-px border-t-2 border-dashed border-gray-200 translate-x-1/2" />}
                <div className="w-16 h-16 bg-violet-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg shadow-violet-200">
                  {step.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag mb-3">Features</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Everything you need to land the job</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Built specifically for the Bangladesh job market — Bdjobs, LinkedIn, and international companies hiring in BD.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="card p-6 hover:shadow-md transition-all hover:-translate-y-1 group">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TEMPLATES */}
      <section id="templates" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag mb-3">Templates</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>ATS-approved designs</h2>
            <p className="text-gray-500 mt-4">Every template passes ATS scanners used by top BD and international companies.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Classic Pro', desc: 'Clean, traditional layout loved by banks and corporates', accent: '#7C3AED', badge: 'Most Popular' },
              { name: 'Modern Bold', desc: 'Contemporary design for tech, startups, and creative roles', accent: '#2563EB', badge: 'Tech Favorite' },
              { name: 'Minimal Clean', desc: 'Elegant simplicity for senior executives and academics', accent: '#374151', badge: '' },
            ].map((t, i) => (
              <div key={i} className="card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="h-8" style={{ backgroundColor: t.accent }} />
                <div className="p-5">
                  <div className="space-y-2 mb-4">
                    {[100, 80, 60, 90, 70].map((w, j) => (
                      <div key={j} className="h-1.5 bg-gray-100 rounded-full" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.desc}</p>
                    </div>
                    {t.badge && <span className="badge bg-violet-100 text-violet-700 text-xs">{t.badge}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag mb-3">Testimonials</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Real people, real results</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card p-6">
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={13} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-violet-700 to-violet-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your dream job is one CV away
          </h2>
          <p className="text-violet-200 mb-8">Join thousands of Bangladesh professionals who built their winning CV with SmartCV AI.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/register" className="bg-white text-violet-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-violet-50 transition-all hover:-translate-y-0.5 hover:shadow-xl flex items-center gap-2">
              Get Started Free <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['Free forever plan', 'No credit card', 'ATS optimized', 'PDF download'].map(f => (
              <span key={f} className="flex items-center gap-1.5 text-xs text-violet-200">
                <CheckCircle size={12} /> {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">S</span>
            </div>
            <span className="font-bold text-white">Smart<span className="text-violet-400">CV</span> AI</span>
          </div>
          <p className="text-xs text-gray-500">Built with ♥ for Bangladesh job seekers · © 2025 SmartCV</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300">Privacy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300">Terms</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
