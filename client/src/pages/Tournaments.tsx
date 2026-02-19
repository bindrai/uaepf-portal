// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN, FEDERATION } from '@/lib/constants';
import { Trophy, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';

interface Tournament {
  name: string;
  goals: string;
  dateStart: string;
  dateEnd: string;
  venue: string;
  status: 'completed' | 'ongoing' | 'upcoming';
}

const TOURNAMENTS_2025_26: Tournament[] = [
  { name: 'UAE National Day Cup 2025', goals: '10 Goals', dateStart: 'Nov 25, 2025', dateEnd: 'Nov 30, 2025', venue: 'Al Habtoor Polo Club', status: 'completed' },
  { name: 'Sir Winston Churchill Cup', goals: '8-10 Goals', dateStart: 'Dec 3, 2025', dateEnd: 'Dec 7, 2025', venue: 'Al Habtoor Polo Club', status: 'completed' },
  { name: 'Sultan Bin Zayed Cup', goals: '6-8 Goals', dateStart: 'Dec 12, 2025', dateEnd: 'Dec 21, 2025', venue: 'Ghantoot Polo Club', status: 'completed' },
  { name: 'Silver Cup', goals: '20 Goals', dateStart: 'Jan 10, 2026', dateEnd: 'Jan 24, 2026', venue: 'Al Habtoor Polo Club', status: 'completed' },
  { name: 'Emirates Polo Championship International', goals: '10-12 Goals', dateStart: 'Jan 20, 2026', dateEnd: 'Feb 1, 2026', venue: 'Ghantoot Polo Club', status: 'completed' },
  { name: 'Gold Cup', goals: '20 Goals', dateStart: 'Jan 28, 2026', dateEnd: 'Feb 14, 2026', venue: 'Al Habtoor Polo Club', status: 'completed' },
  { name: 'Ghantoot International Polo Championship', goals: '20 Goals', dateStart: 'Feb 21, 2026', dateEnd: 'Mar 8, 2026', venue: 'Ghantoot Polo Club', status: 'upcoming' },
];

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  completed: { bg: '#E8F5E9', text: '#2D7A3A', label: 'Completed' },
  ongoing: { bg: '#FFF8E7', text: '#B45309', label: 'In Progress' },
  upcoming: { bg: '#EDE7F6', text: '#5B21B6', label: 'Upcoming' },
};

export default function Tournaments() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Banner */}
      <section className="relative" style={{ minHeight: 280 }}>
        <div className="absolute inset-0">
          <img src={CDN.heroImage} alt="Polo Tournament" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.75) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 280, paddingTop: 48, paddingBottom: 48 }}>
          <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
            Season 2025/26
          </div>
          <h1 className="text-3xl sm:text-4xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Tournaments
          </h1>
          <div className="gold-rule mb-4" style={{ maxWidth: 80 }} />
          <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5BB', maxWidth: 520 }}>
            Official UAE Polo Federation tournament calendar for the 2025/26 season, sanctioned under HPA regulations.
          </p>
        </div>
      </section>

      {/* Tournament Cards */}
      <section className="container py-12">
        <div className="grid grid-cols-1 gap-4">
          {TOURNAMENTS_2025_26.map((t, i) => {
            const status = STATUS_STYLES[t.status];
            return (
              <div
                key={i}
                className="border flex flex-col sm:flex-row sm:items-center gap-4 p-5"
                style={{ borderColor: '#E8E4D8', backgroundColor: '#FFFFFF' }}
              >
                {/* Left: Goal badge */}
                <div className="flex-shrink-0 flex items-center justify-center" style={{ width: 80, height: 80, backgroundColor: '#1A2B6D0A' }}>
                  <div className="text-center">
                    <Trophy size={20} style={{ color: '#C5A55A', margin: '0 auto 4px' }} />
                    <div className="text-xs font-bold" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>{t.goals}</div>
                  </div>
                </div>

                {/* Middle: Info */}
                <div className="flex-1">
                  <h3 className="text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                    {t.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {t.dateStart} — {t.dateEnd}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {t.venue}
                    </span>
                  </div>
                </div>

                {/* Right: Status */}
                <div className="flex-shrink-0">
                  <span
                    className="inline-block px-3 py-1 text-xs font-semibold"
                    style={{ backgroundColor: status.bg, color: status.text, fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {status.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tournament Committee */}
      <section style={{ backgroundColor: '#F0EDE4' }}>
        <div className="container py-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Tournament Committee
            </h2>
            <div className="gold-rule mx-auto mb-3" style={{ maxWidth: 60 }} />
            <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              Responsible for organizing and overseeing all UAEPF-sanctioned tournaments
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { name: 'Saeed Bin Drai', role: 'Vice Chairman' },
              { name: 'Mohammed Al Raqbani', role: 'Chairman, Handicap Committee' },
              { name: 'Ahmed Al Sammach', role: 'Chairman, Disciplinary Committee' },
              { name: 'Santiago Torreguitar', role: 'Member' },
            ].map(m => (
              <div key={m.name} className="text-center p-4" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E8E4D8' }}>
                <div className="inline-flex items-center justify-center mb-3" style={{ width: 48, height: 48, backgroundColor: '#1A2B6D0A', borderRadius: '50%' }}>
                  <span className="text-lg font-bold" style={{ color: '#1A2B6D', fontFamily: 'Playfair Display, serif' }}>
                    {m.name.split(' ').map(w => w[0]).join('')}
                  </span>
                </div>
                <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>{m.name}</div>
                <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tournament Entry CTA */}
      <section className="container py-12">
        <div className="p-8 text-center" style={{ backgroundColor: '#1A2B6D' }}>
          <h3 className="text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Enter a Tournament
          </h3>
          <p className="text-sm mb-6" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>
            Submit your team entry through the official UAEPF governance forms
          </p>
          <Link href="/forms/tournament-entry">
            <button className="px-6 py-3 text-sm font-semibold flex items-center gap-2 mx-auto" style={{ backgroundColor: '#C5A55A', color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>
              Tournament Entry Form
              <ChevronRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
