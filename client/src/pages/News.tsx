// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN } from '@/lib/constants';
import { Calendar, ExternalLink } from 'lucide-react';

interface NewsItem {
  title: string;
  date: string;
  year: number;
  url: string;
}

const NEWS_ITEMS: NewsItem[] = [
  { title: 'Habtoor Polo Crowned Silver Cup 2026 Champions', date: '13 Feb 2026', year: 2026, url: 'https://uaepolofederation.com/news/' },
  { title: 'Habtoor Polo Team Claims Victory at the Sir Winston Churchill Cup!', date: '15 Dec 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'Jehangiri Polo Team Clinches Victory in the UAE National Day Cup!', date: '15 Dec 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'End of UAE Polo season handicap changes', date: '15 Apr 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'Ghantoot Claims Thrilling Victory Over Habtoor in Extra Chukka', date: '12 Mar 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'Bhansali Polo Defends Title in a Thrilling Dubai Challenge Cup 2025 Final!', date: '9 Mar 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'UAE Polo Clinches Stunning Sixth Triumph in Dubai Gold Cup 2025 Final', date: '24 Feb 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
  { title: 'Jehangiri Polo Claims Victory Over Dubai Wolves in an Epic Clash', date: '13 Feb 2025', year: 2025, url: 'https://uaepolofederation.com/news/' },
];

export default function News() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Banner */}
      <section className="relative" style={{ minHeight: 240 }}>
        <div className="absolute inset-0">
          <img src={CDN.governanceBg} alt="Polo News" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.75) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 240, paddingTop: 48, paddingBottom: 48 }}>
          <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
            Latest Updates
          </div>
          <h1 className="text-3xl sm:text-4xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            News
          </h1>
          <div className="gold-rule mb-4" style={{ maxWidth: 80 }} />
        </div>
      </section>

      {/* News List */}
      <section className="container py-12">
        <div className="grid grid-cols-1 gap-4" style={{ maxWidth: 800 }}>
          {NEWS_ITEMS.map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-5 p-5 border no-underline transition-all hover:shadow-md"
              style={{ borderColor: '#E8E4D8', backgroundColor: '#FFFFFF' }}
            >
              {/* Date badge */}
              <div className="flex-shrink-0 text-center" style={{ width: 56 }}>
                <div className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                  {item.date.split(' ')[0]}
                </div>
                <div className="text-xs uppercase" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                  {item.date.split(' ')[1]}
                </div>
                <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#AAA' }}>
                  {item.year}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base leading-snug mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                  {item.title}
                </h3>
                <div className="flex items-center gap-1 text-xs" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif' }}>
                  Read on uaepolofederation.com
                  <ExternalLink size={10} />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* More link */}
        <div className="mt-8 text-center">
          <a
            href="https://uaepolofederation.com/news/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold no-underline"
            style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}
          >
            View All News on uaepolofederation.com
            <ExternalLink size={14} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
