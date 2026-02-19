// Design: "Equestrian Institutional" — navy sidebar with gold accents
import { Link, useLocation } from 'wouter';
import { CDN } from '@/lib/constants';
import { BarChart3, DollarSign, Cake, ArrowLeft, LogOut } from 'lucide-react';

const ADMIN_NAV = [
  { label: 'Statistics Dashboard', href: '/admin', icon: BarChart3 },
  { label: 'Fines Management', href: '/admin/fines', icon: DollarSign },
  { label: 'Birthday Greetings', href: '/admin/birthday', icon: Cake },
];

export default function AdminSidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden lg:flex flex-col" style={{ width: 260, backgroundColor: '#111D4A', minHeight: 'calc(100vh - 77px)' }}>
      <div className="p-5 border-b" style={{ borderColor: '#C5A55A33' }}>
        <div className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
          Admin Portal
        </div>
        <div className="text-xs mt-1" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
          Private — Authorized Access Only
        </div>
      </div>

      <nav className="flex-1 py-3">
        {ADMIN_NAV.map(item => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-5 py-3 text-sm no-underline transition-colors"
              style={{
                color: isActive ? '#C5A55A' : '#FAFAF5AA',
                backgroundColor: isActive ? '#C5A55A11' : 'transparent',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: isActive ? 600 : 400,
                borderLeft: isActive ? '3px solid #C5A55A' : '3px solid transparent',
              }}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-5 border-t" style={{ borderColor: '#C5A55A33' }}>
        <Link
          href="/"
          className="flex items-center gap-2 text-xs no-underline mb-3"
          style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}
        >
          <ArrowLeft size={14} />
          Back to Public Portal
        </Link>
        <button
          onClick={() => {
            sessionStorage.removeItem('uaepf_admin_auth');
            window.location.href = '/admin';
          }}
          className="flex items-center gap-2 text-xs w-full"
          style={{ color: '#C5A55A88', fontFamily: 'DM Sans, sans-serif', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
