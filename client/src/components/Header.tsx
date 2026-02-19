// Design: "Equestrian Institutional" — Playfair Display headings, navy + gold
import { Link, useLocation } from 'wouter';
import { CDN, FEDERATION } from '@/lib/constants';
import { Menu, X, Shield, Lock } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Governance Forms', href: '/forms' },
  { label: 'Board', href: '/board' },
];

export default function Header() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAdmin = location.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 border-b" style={{ backgroundColor: '#1A2B6D', borderColor: '#C5A55A33' }}>
      {/* Gold accent line */}
      <div className="h-1" style={{ background: 'linear-gradient(to right, #C5A55A, #D4BC7C, #C5A55A)' }} />
      
      <div className="container flex items-center justify-between" style={{ height: 72 }}>
        {/* Logo + Name */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <img
            src={CDN.logo}
            alt={FEDERATION.name}
            className="object-contain"
            style={{ height: 48, width: 48 }}
          />
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-wider uppercase" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em' }}>
              {FEDERATION.name}
            </div>
            <div className="text-xs" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
              Digital Governance Portal
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-sm no-underline transition-colors"
              style={{
                color: location === item.href ? '#C5A55A' : '#FAFAF5CC',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: location === item.href ? 600 : 400,
                borderBottom: location === item.href ? '2px solid #C5A55A' : '2px solid transparent',
              }}
            >
              {item.label}
            </Link>
          ))}
          <div className="w-px h-6 mx-2" style={{ backgroundColor: '#FAFAF533' }} />
          <Link
            href="/admin"
            className="flex items-center gap-2 px-4 py-2 text-sm no-underline transition-colors"
            style={{
              color: isAdmin ? '#C5A55A' : '#FAFAF5AA',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: isAdmin ? 600 : 400,
            }}
          >
            <Lock size={14} />
            Admin Portal
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: '#FAFAF5' }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t" style={{ borderColor: '#C5A55A33', backgroundColor: '#1A2B6D' }}>
          {NAV_ITEMS.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-6 py-3 text-sm no-underline"
              style={{
                color: location === item.href ? '#C5A55A' : '#FAFAF5CC',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: location === item.href ? 600 : 400,
              }}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="flex items-center gap-2 px-6 py-3 text-sm no-underline border-t"
            style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif', borderColor: '#C5A55A33' }}
            onClick={() => setMobileOpen(false)}
          >
            <Lock size={14} />
            Admin Portal
          </Link>
        </div>
      )}
    </header>
  );
}
