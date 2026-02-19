// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN, FEDERATION } from '@/lib/constants';
import { Link } from 'wouter';
import { Shield, Target, Users, Award, ArrowRight, Mail, Globe, Instagram } from 'lucide-react';
import { BOARD_MEMBERS } from '@/lib/boardData';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Banner */}
      <section className="relative" style={{ minHeight: 300 }}>
        <div className="absolute inset-0">
          <img src={CDN.heroImage} alt="UAE Polo" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.7) 50%, rgba(26,43,109,0.4) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 300, paddingTop: 60, paddingBottom: 60 }}>
          <div style={{ maxWidth: 600 }}>
            <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
              About
            </div>
            <h1 className="text-3xl sm:text-4xl leading-tight mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
              UAE Polo Federation
            </h1>
            <div className="gold-rule mb-4" style={{ maxWidth: 80 }} />
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC', maxWidth: 500 }}>
              The official governing body of the sport of polo in the United Arab Emirates.
            </p>
          </div>
        </div>
      </section>

      {/* About Text */}
      <section className="container py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-2xl mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Our Mission
            </h2>
            <div className="gold-rule mb-6" style={{ maxWidth: 60 }} />
            <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
              {FEDERATION.about}
            </p>
            <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
              The Federation operates under the standards and guidelines of the Hurlingham Polo Association (HPA), ensuring that all tournaments, handicap assessments, and disciplinary proceedings adhere to internationally recognized best practices.
            </p>
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
              All photographs on this portal are credited to <strong>Khalil Ali</strong>, the official photographer of the UAE Polo Federation.
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="p-6" style={{ backgroundColor: '#F0EDE4', border: '1px solid #E8E4D8' }}>
              <h3 className="text-lg mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                Key Objectives
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Target, text: 'Promote and develop the sport of polo across the UAE' },
                  { icon: Users, text: 'Coordinate activities of affiliated clubs and registered players' },
                  { icon: Shield, text: 'Provide rules, handicaps and conditions for tournaments' },
                  { icon: Award, text: 'Ensure safety of all participants in competitions' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <Icon size={16} style={{ color: '#C5A55A' }} />
                      </div>
                      <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Info */}
            <div className="p-6 mt-4" style={{ backgroundColor: '#1A2B6D' }}>
              <h3 className="text-lg mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
                Contact
              </h3>
              <div className="space-y-3">
                <a href={`mailto:${FEDERATION.email}`} className="flex items-center gap-3 no-underline">
                  <Mail size={14} style={{ color: '#C5A55A' }} />
                  <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC' }}>{FEDERATION.email}</span>
                </a>
                <a href={FEDERATION.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 no-underline">
                  <Globe size={14} style={{ color: '#C5A55A' }} />
                  <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC' }}>uaepolofederation.com</span>
                </a>
                <a href="https://www.instagram.com/uaepolofederation.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 no-underline">
                  <Instagram size={14} style={{ color: '#C5A55A' }} />
                  <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC' }}>{FEDERATION.instagram}</span>
                </a>
                <div className="flex items-center gap-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C5A55A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                  <span className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5CC' }}>{FEDERATION.twitter}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Directors Preview */}
      <section style={{ backgroundColor: '#F0EDE4' }}>
        <div className="container py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Board of Directors
            </h2>
            <div className="gold-rule mx-auto mb-3" style={{ maxWidth: 60 }} />
            <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              The governing body overseeing all federation activities
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {BOARD_MEMBERS.slice(0, 5).map(m => (
              <div key={m.name} className="text-center">
                <div className="mx-auto mb-3 overflow-hidden" style={{ width: 100, height: 100, borderRadius: '50%', border: '2px solid #C5A55A44' }}>
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>{m.name}</div>
                <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{m.role}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/board">
              <button className="text-sm font-semibold flex items-center gap-2 mx-auto" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif', background: 'none', border: 'none' }}>
                View Full Board
                <ArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { title: 'Tournaments', desc: 'View the 2025/26 season calendar and results', href: '/tournaments', icon: Award },
            { title: 'Clubs', desc: 'Explore the four affiliated polo clubs', href: '/clubs', icon: Users },
            { title: 'Governance Forms', desc: 'Access all 22 HPA-compliant digital forms', href: '/forms', icon: Shield },
          ].map(item => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <div className="p-6 border transition-all hover:shadow-md" style={{ borderColor: '#E8E4D8', cursor: 'pointer', backgroundColor: '#FFFFFF' }}>
                  <Icon size={24} style={{ color: '#C5A55A', marginBottom: 12 }} />
                  <h3 className="text-base mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>{item.title}</h3>
                  <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
