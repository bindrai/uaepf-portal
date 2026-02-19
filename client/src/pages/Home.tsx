// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { CDN, FEDERATION } from '@/lib/constants';
import { FORMS } from '@/lib/formsData';
import { PLAYER_STATS } from '@/lib/playersData';
import { Shield, FileText, CreditCard, BarChart3, Lock, UserPlus, Trophy, Heart, BookOpen, ArrowRight, Users, Award, Newspaper } from 'lucide-react';

const FEATURES = [
  { icon: FileText, title: '22 Digital Forms', desc: 'HPA-compliant governance forms with conditional logic and file uploads' },
  { icon: CreditCard, title: 'Stripe Payments', desc: '13 revenue-generating forms with secure payment processing' },
  { icon: Shield, title: 'HPA Standards', desc: 'Every form references specific Hurlingham Polo Association rules' },
  { icon: BarChart3, title: 'Admin Dashboard', desc: 'Statistics, fines management, and automated birthday greetings' },
];

const QUICK_FORMS = [
  { id: 'member-registration', icon: UserPlus, color: '#1A2B6D' },
  { id: 'tournament-entry', icon: Trophy, color: '#6B1D1D' },
  { id: 'welfare-report', icon: Heart, color: '#B45309' },
  { id: 'equine-passport', icon: BookOpen, color: '#2D5016' },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Section */}
      <section className="relative" style={{ minHeight: 520 }}>
        <div className="absolute inset-0">
          <img src={CDN.heroImage} alt="Polo in Dubai" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.7) 50%, rgba(26,43,109,0.4) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 520, paddingTop: 60, paddingBottom: 60 }}>
          <div style={{ maxWidth: 600 }}>
            <div className="text-xs font-semibold tracking-wider uppercase mb-4" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
              {FEDERATION.name}
            </div>
            <h1 className="text-4xl sm:text-5xl leading-tight mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
              Digital Governance Portal
            </h1>
            <div className="gold-rule mb-5" style={{ maxWidth: 120 }} />
            <p className="text-base leading-relaxed mb-8" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC', maxWidth: 480 }}>
              Submit governance forms, register memberships, enter tournaments, and manage equine passports — all under Hurlingham Polo Association standards.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/forms">
                <button className="px-6 py-3 text-sm font-semibold flex items-center gap-2" style={{ backgroundColor: '#C5A55A', color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>
                  View All Forms
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/about">
                <button className="px-6 py-3 text-sm font-semibold flex items-center gap-2 border" style={{ borderColor: '#C5A55A88', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif', backgroundColor: 'transparent' }}>
                  About UAEPF
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ backgroundColor: '#1A2B6D' }}>
        <div className="container py-6 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
          {[
            { num: String(PLAYER_STATS.totalActive), label: 'Active Players' },
            { num: '5', label: 'Affiliated Clubs' },
            { num: '7', label: 'Tournaments 25/26' },
            { num: '22', label: 'Digital Forms' },
            { num: String(PLAYER_STATS.totalActive + PLAYER_STATS.totalInactive), label: 'Total Registered' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#C5A55A' }}>{s.num}</div>
              <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Sections */}
      <section className="container py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
            Explore the Federation
          </h2>
          <div className="gold-rule mx-auto mb-4" style={{ maxWidth: 60 }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: 'Tournaments', desc: '7 tournaments in the 2025/26 season', href: '/tournaments', icon: Trophy },
            { title: 'Clubs', desc: 'Four affiliated polo clubs across the UAE', href: '/clubs', icon: Users },
            { title: 'Players & Handicaps', desc: `${PLAYER_STATS.totalActive} active registered players`, href: '/members', icon: Award },
            { title: 'Latest News', desc: 'Results, announcements, and updates', href: '/news', icon: Newspaper },
          ].map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <div className="p-6 border transition-all hover:shadow-md" style={{ borderColor: '#E8E4D8', cursor: 'pointer', backgroundColor: '#FFFFFF', height: '100%' }}>
                  <Icon size={24} style={{ color: '#C5A55A', marginBottom: 12 }} />
                  <h3 className="text-base mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>{item.title}</h3>
                  <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section style={{ backgroundColor: '#F0EDE4' }}>
        <div className="container py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Digital Governance Platform
            </h2>
            <div className="gold-rule mx-auto mb-4" style={{ maxWidth: 60 }} />
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888', maxWidth: 520, margin: '0 auto' }}>
              A comprehensive governance platform designed for the UAE Polo Federation, fully compliant with HPA regulations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="text-center">
                  <div className="inline-flex items-center justify-center mb-4" style={{ width: 56, height: 56, backgroundColor: '#FFFFFF' }}>
                    <Icon size={24} style={{ color: '#1A2B6D' }} />
                  </div>
                  <h3 className="text-base mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Access Forms */}
      <section className="container py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
            Quick Access Forms
          </h2>
          <div className="gold-rule mx-auto mb-4" style={{ maxWidth: 60 }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUICK_FORMS.map(qf => {
            const form = FORMS.find(f => f.id === qf.id)!;
            const Icon = qf.icon;
            return (
              <Link key={qf.id} href={`/forms/${qf.id}`}>
                <div className="p-5 bg-white border transition-all hover:shadow-md" style={{ borderColor: '#E8E4D8', cursor: 'pointer' }}>
                  <Icon size={20} style={{ color: qf.color }} />
                  <h4 className="text-sm font-semibold mt-3 mb-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                    {form.title}
                  </h4>
                  <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    {form.hpaReference}
                  </p>
                  {form.fee && (
                    <div className="mt-2 text-xs font-semibold" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif' }}>
                      AED {form.fee.amount.toLocaleString()}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-8">
          <Link href="/forms">
            <button className="text-sm font-semibold flex items-center gap-2 mx-auto" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif', background: 'none', border: 'none' }}>
              View All 22 Forms
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </section>

      {/* Prototype Notice */}
      <section className="container pb-12">
        <div className="p-6 text-center" style={{ backgroundColor: '#FFF8E7', border: '1px solid #C5A55A44' }}>
          <h3 className="text-lg mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
            Working Prototype
          </h3>
          <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666', maxWidth: 560, margin: '0 auto' }}>
            This is a demonstration prototype for the UAE Polo Federation's Digital Governance Portal. All forms, payment flows, conditional logic, and admin features are fully interactive. This prototype serves as a visual specification for the developer who will build the production WordPress + Gravity Forms implementation.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
