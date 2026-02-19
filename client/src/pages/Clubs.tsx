// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN } from '@/lib/constants';
import { MapPin, Mail, Globe, User, ExternalLink } from 'lucide-react';

interface Club {
  name: string;
  shortName: string;
  poloManager: string;
  email: string;
  website: string;
  websiteDisplay: string;
  location: string;
}

const CLUBS: Club[] = [
  {
    name: 'Al Habtoor Polo Resort & Club',
    shortName: 'AHPR',
    poloManager: 'Mr Tomas Iriarte',
    email: 'tomas@alhabtoorpoloclub.com',
    website: 'https://alhabtoorpolovillas.com/',
    websiteDisplay: 'alhabtoorpolovillas.com',
    location: 'Dubai, UAE',
  },
  {
    name: 'Ghantoot Racing & Polo Club',
    shortName: 'GRPC',
    poloManager: 'Mr Hicham Bekar',
    email: 'abpv@grpc.ae',
    website: 'https://www.grpc.ae/',
    websiteDisplay: 'www.grpc.ae',
    location: 'Abu Dhabi, UAE',
  },
  {
    name: 'Desert Palm Polo Club',
    shortName: 'DPEC',
    poloManager: 'Mr Martin Valent',
    email: 'polo@desertpalmpolo.com',
    website: 'https://desertpalmdubai.com/',
    websiteDisplay: 'desertpalmdubai.com',
    location: 'Dubai, UAE',
  },
  {
    name: 'Dubai Polo & Equestrian Club',
    shortName: 'DPEC',
    poloManager: '',
    email: '',
    website: 'https://www.poloclubdubai.com/',
    websiteDisplay: 'poloclubdubai.com',
    location: 'Dubai, UAE',
  },
];

export default function Clubs() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Banner */}
      <section className="relative" style={{ minHeight: 260 }}>
        <div className="absolute inset-0">
          <img src={CDN.governanceBg} alt="Polo Clubs" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.75) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 260, paddingTop: 48, paddingBottom: 48 }}>
          <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
            Affiliated Clubs
          </div>
          <h1 className="text-3xl sm:text-4xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Polo Clubs
          </h1>
          <div className="gold-rule mb-4" style={{ maxWidth: 80 }} />
          <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5BB', maxWidth: 520 }}>
            The four affiliated polo clubs of the UAE Polo Federation, providing world-class facilities for the sport.
          </p>
        </div>
      </section>

      {/* Club Cards */}
      <section className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLUBS.map((club) => (
            <div
              key={club.name}
              className="border overflow-hidden"
              style={{ borderColor: '#E8E4D8', backgroundColor: '#FFFFFF' }}
            >
              {/* Club Header */}
              <div className="p-6" style={{ backgroundColor: '#1A2B6D' }}>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 flex items-center justify-center" style={{ width: 48, height: 48, backgroundColor: '#C5A55A22', borderRadius: '50%' }}>
                    <span className="text-sm font-bold" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif' }}>
                      {club.shortName}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
                      {club.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs mt-1" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
                      <MapPin size={11} />
                      {club.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Club Details */}
              <div className="p-6 space-y-3">
                {club.poloManager && (
                  <div className="flex items-center gap-3">
                    <User size={14} style={{ color: '#C5A55A', flexShrink: 0 }} />
                    <div>
                      <div className="text-xs" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>Polo Manager</div>
                      <div className="text-sm font-semibold" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>{club.poloManager}</div>
                    </div>
                  </div>
                )}
                {club.email && (
                  <div className="flex items-center gap-3">
                    <Mail size={14} style={{ color: '#C5A55A', flexShrink: 0 }} />
                    <div>
                      <div className="text-xs" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>Contact</div>
                      <a href={`mailto:${club.email}`} className="text-sm no-underline" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>
                        {club.email}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Globe size={14} style={{ color: '#C5A55A', flexShrink: 0 }} />
                  <div>
                    <div className="text-xs" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>Website</div>
                    <a href={club.website} target="_blank" rel="noopener noreferrer" className="text-sm no-underline flex items-center gap-1" style={{ color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}>
                      {club.websiteDisplay}
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
