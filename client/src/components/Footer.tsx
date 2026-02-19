// Design: "Equestrian Institutional" — navy + gold
import { CDN, FEDERATION } from '@/lib/constants';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A2B6D' }}>
      <div className="gold-rule" />
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={CDN.logo} alt="" style={{ height: 36, width: 36 }} className="object-contain" />
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
                {FEDERATION.name}
              </div>
              <div className="text-xs" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
                {FEDERATION.tagline}
              </div>
            </div>
          </div>
          <div className="text-xs text-center md:text-right" style={{ color: '#FAFAF5AA', fontFamily: 'DM Sans, sans-serif' }}>
            <div>Affiliated with the Hurlingham Polo Association (HPA)</div>
            <div className="mt-1">{FEDERATION.instagram} &middot; {FEDERATION.website}</div>
            <div className="mt-1" style={{ color: '#C5A55A88' }}>PROTOTYPE — For Developer Demonstration Only</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
