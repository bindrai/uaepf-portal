// Design: "Equestrian Institutional" — navy + gold
import { CDN, FEDERATION } from '@/lib/constants';
import { Link } from 'wouter';
import { Instagram, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A2B6D' }}>
      <div className="gold-rule" />
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & About */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img src={CDN.logo} alt="" style={{ height: 36, width: 36 }} className="object-contain" />
              <div>
                <div className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
                  {FEDERATION.name}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif', maxWidth: 280 }}>
              {FEDERATION.tagline}
            </p>
            <div className="flex items-center gap-4 mt-1">
              <a href="https://www.instagram.com/uaepolofederation.com/" target="_blank" rel="noopener noreferrer" title="Instagram">
                <Instagram size={16} style={{ color: '#FAFAF5AA' }} />
              </a>
              <a href="https://x.com/uaepolofederat1" target="_blank" rel="noopener noreferrer" title="X (Twitter)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FAFAF5AA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              <a href={`mailto:${FEDERATION.email}`} title="Email">
                <Mail size={16} style={{ color: '#FAFAF5AA' }} />
              </a>
              <a href={FEDERATION.website} target="_blank" rel="noopener noreferrer" title="Website">
                <Globe size={16} style={{ color: '#FAFAF5AA' }} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
              Quick Links
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'About', href: '/about' },
                { label: 'Tournaments', href: '/tournaments' },
                { label: 'Clubs', href: '/clubs' },
                { label: 'Players', href: '/members' },
                { label: 'Board', href: '/board' },
                { label: 'News', href: '/news' },
                { label: 'Forms', href: '/forms' },
                { label: 'Admin', href: '/admin' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs no-underline py-1 transition-colors hover:text-white"
                  style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
              Contact
            </div>
            <div className="space-y-2">
              <a href={`mailto:${FEDERATION.email}`} className="flex items-center gap-2 text-xs no-underline" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
                <Mail size={12} style={{ color: '#C5A55A' }} />
                {FEDERATION.email}
              </a>
              <a href={FEDERATION.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs no-underline" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
                <Globe size={12} style={{ color: '#C5A55A' }} />
                uaepolofederation.com
              </a>
              <div className="flex items-center gap-2 text-xs" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
                <Instagram size={12} style={{ color: '#C5A55A' }} />
                {FEDERATION.instagram}
              </div>
            </div>
            <div className="mt-4 text-xs" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
              Photography: <strong style={{ color: '#FAFAF5CC' }}>Khalil Ali</strong>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2" style={{ borderTop: '1px solid #FAFAF511' }}>
          <div className="text-xs" style={{ color: '#FAFAF566', fontFamily: 'DM Sans, sans-serif' }}>
            Affiliated with the Hurlingham Polo Association (HPA)
          </div>
          <div className="text-xs" style={{ color: '#C5A55A66', fontFamily: 'DM Sans, sans-serif' }}>
            PROTOTYPE — For Developer Demonstration Only
          </div>
        </div>
      </div>
    </footer>
  );
}
