// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy + gold
// Admin login gate with password protection
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN, FEDERATION } from '@/lib/constants';
import { Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminLoginProps {
  onAuthenticate: () => void;
}

// Default admin password for the prototype
const ADMIN_PASSWORD = 'uaepf2026';

export default function AdminLogin({ onAuthenticate }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate a brief authentication delay
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('uaepf_admin_auth', 'true');
        onAuthenticate();
      } else {
        setError('Invalid password. Please try again.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      <div className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full" style={{ maxWidth: 420 }}>
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center mb-4" style={{ width: 64, height: 64, backgroundColor: '#1A2B6D0A', borderRadius: '50%' }}>
              <Lock size={28} style={{ color: '#1A2B6D' }} />
            </div>
            <h1 className="text-2xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Admin Portal
            </h1>
            <div className="gold-rule mx-auto mb-3" style={{ maxWidth: 60 }} />
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              Restricted access — authorized personnel only
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-white border p-8" style={{ borderColor: '#E8E4D8' }}>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888', letterSpacing: '0.1em' }}>
                  Admin Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 border text-sm pr-12"
                    style={{ borderColor: error ? '#B45309' : '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }}
                    autoFocus
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: '#888', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {error && (
                  <p className="text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#B45309' }}>
                    {error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={loading || !password}
                className="w-full py-3 text-sm font-semibold"
                style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Authenticating...' : 'Access Admin Portal'}
              </Button>
            </form>

            {/* Hint for prototype */}
            <div className="mt-6 p-3 text-center" style={{ backgroundColor: '#FFF8E7', border: '1px solid #C5A55A44' }}>
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Shield size={12} style={{ color: '#C5A55A' }} />
                <span className="text-xs font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                  Prototype Access
                </span>
              </div>
              <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                Password: <code style={{ backgroundColor: '#F0EDE4', padding: '1px 6px', color: '#1A2B6D', fontWeight: 600 }}>uaepf2026</code>
              </p>
            </div>
          </div>

          {/* Federation branding */}
          <div className="text-center mt-6">
            <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#AAA' }}>
              {FEDERATION.name} &middot; Digital Governance Portal
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
