// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy + gold
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BOARD_MEMBERS } from '@/lib/boardData';
import { CDN } from '@/lib/constants';

export default function Board() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Page Header */}
      <section className="relative" style={{ minHeight: 200 }}>
        <div className="absolute inset-0">
          <img src={CDN.governanceBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(26,43,109,0.85)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 200, paddingTop: 40, paddingBottom: 40 }}>
          <h1 className="text-3xl mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Board of Directors
          </h1>
          <div className="gold-rule mb-3" style={{ maxWidth: 80 }} />
          <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>
            The governing body of the UAE Polo Federation
          </p>
        </div>
      </section>

      <div className="container py-12">
        {/* Chairman - Featured */}
        <div className="mb-12 text-center">
          <div className="inline-block">
            <img
              src={BOARD_MEMBERS[0].image}
              alt={BOARD_MEMBERS[0].name}
              className="object-cover mx-auto mb-4"
              style={{ width: 140, height: 140, border: '3px solid #C5A55A' }}
            />
            <h2 className="text-xl mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              {BOARD_MEMBERS[0].name}
            </h2>
            <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C5A55A' }}>
              {BOARD_MEMBERS[0].title}
            </div>
          </div>
        </div>

        <div className="gold-rule mb-12" />

        {/* Other Board Members */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {BOARD_MEMBERS.slice(1).map(member => (
            <div key={member.name} className="text-center">
              <img
                src={member.image}
                alt={member.name}
                className="object-cover mx-auto mb-3"
                style={{ width: 100, height: 100, border: '2px solid #E8E4D8' }}
              />
              <h3 className="text-sm mb-0.5" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D', fontWeight: 600 }}>
                {member.name}
              </h3>
              <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C5A55A' }}>
                {member.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
