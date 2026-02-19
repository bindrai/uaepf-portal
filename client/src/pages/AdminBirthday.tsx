// Design: "Equestrian Institutional" — navy sidebar, gold accents
import Header from '@/components/Header';
import AdminSidebar from '@/components/AdminSidebar';
import { BIRTHDAY_DATA } from '@/lib/statsData';
import { CDN } from '@/lib/constants';
import { useState } from 'react';
import { toast } from 'sonner';
import { Cake, Mail, Clock, CheckCircle, Send } from 'lucide-react';
import { Link } from 'wouter';

export default function AdminBirthday() {
  const [sentIds, setSentIds] = useState<Set<string>>(new Set());

  const today = new Date();
  const todayStr = `${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const todayBirthdays = BIRTHDAY_DATA.filter(b => {
    const [, m, d] = b.dob.split('-');
    return `${m}-${d}` === todayStr;
  });

  const upcomingBirthdays = BIRTHDAY_DATA.filter(b => {
    const [, m, d] = b.dob.split('-');
    return `${m}-${d}` !== todayStr;
  }).sort((a, b) => {
    const [, am, ad] = a.dob.split('-');
    const [, bm, bd] = b.dob.split('-');
    return `${am}-${ad}`.localeCompare(`${bm}-${bd}`);
  });

  const handleSend = (name: string) => {
    setSentIds(prev => { const next = new Set(Array.from(prev)); next.add(name); return next; });
    toast.success(`Birthday greeting sent to ${name}!`, {
      description: 'Email dispatched at 8:00 AM UAE time',
    });
  };

  const handleSendAll = () => {
    todayBirthdays.forEach(b => setSentIds(prev => { const next = new Set(Array.from(prev)); next.add(b.name); return next; }));
    toast.success(`Birthday greetings sent to ${todayBirthdays.length} member(s)!`);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <div className="mb-8">
            <h1 className="text-2xl mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Birthday Greetings
            </h1>
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              Automated daily at 8:00 AM UAE time &middot; Personalized emails to all registered members
            </p>
          </div>

          {/* Mobile admin nav */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            <Link href="/admin">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Dashboard</span>
            </Link>
            <Link href="/admin/fines">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Fines</span>
            </Link>
            <Link href="/admin/birthday">
              <span className="px-3 py-1.5 text-xs whitespace-nowrap" style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}>Birthday</span>
            </Link>
          </div>

          {/* Automation Status */}
          <div className="p-5 border mb-8 flex items-center justify-between" style={{ backgroundColor: '#E8F5E9', borderColor: '#C8E6C9' }}>
            <div className="flex items-center gap-3">
              <Clock size={20} style={{ color: '#2D7A3A' }} />
              <div>
                <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#2D7A3A' }}>
                  Automation Active
                </div>
                <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#666' }}>
                  Birthday greetings are sent automatically every day at 8:00 AM UAE time (UTC+4)
                </div>
              </div>
            </div>
            <div className="text-xs px-3 py-1" style={{ backgroundColor: '#2D7A3A', color: '#fff', fontFamily: 'DM Sans, sans-serif' }}>
              ACTIVE
            </div>
          </div>

          {/* Today's Birthdays */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                <Cake size={20} style={{ color: '#C5A55A' }} />
                Today's Birthdays
              </h2>
              {todayBirthdays.length > 0 && (
                <button
                  onClick={handleSendAll}
                  className="flex items-center gap-2 px-4 py-2 text-xs"
                  style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Send size={12} />
                  Send All Greetings
                </button>
              )}
            </div>

            {todayBirthdays.length === 0 ? (
              <div className="p-8 text-center border" style={{ borderColor: '#E8E4D8', backgroundColor: '#fff' }}>
                <Cake size={32} className="mx-auto mb-3" style={{ color: '#D4D0C8' }} />
                <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                  No birthdays today. Check the upcoming list below.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayBirthdays.map(b => (
                  <div key={b.name} className="p-4 bg-white border flex items-center justify-between" style={{ borderColor: '#E8E4D8' }}>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center" style={{ width: 48, height: 48, backgroundColor: '#FFF8E7', border: '2px solid #C5A55A' }}>
                        <Cake size={20} style={{ color: '#C5A55A' }} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>{b.name}</div>
                        <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{b.club} &middot; {b.role}</div>
                        <div className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#999' }}>{b.email}</div>
                      </div>
                    </div>
                    {sentIds.has(b.name) ? (
                      <div className="flex items-center gap-1 text-xs" style={{ color: '#2D7A3A', fontFamily: 'DM Sans, sans-serif' }}>
                        <CheckCircle size={14} />
                        Sent
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSend(b.name)}
                        className="flex items-center gap-2 px-3 py-1.5 text-xs"
                        style={{ backgroundColor: '#C5A55A', color: '#1A2B6D', fontFamily: 'DM Sans, sans-serif' }}
                      >
                        <Mail size={12} />
                        Send Greeting
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Email Template Preview */}
          <div className="mb-8">
            <h2 className="text-lg mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Email Template Preview
            </h2>
            <div className="bg-white border p-6" style={{ borderColor: '#E8E4D8', maxWidth: 560 }}>
              <div className="text-center pb-4 mb-4 border-b" style={{ borderColor: '#E8E4D8' }}>
                <img src={CDN.logo} alt="UAEPF" style={{ height: 48, width: 48 }} className="mx-auto mb-2 object-contain" />
                <div className="text-xs tracking-wider uppercase" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em' }}>
                  UAE Polo Federation
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                  Happy Birthday!
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
                  Dear <strong>[Member Name]</strong>,
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
                  On behalf of the UAE Polo Federation, we wish you a very Happy Birthday! May this year bring you great success both on and off the polo field.
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
                  We are proud to have you as a valued member of our polo community.
                </p>
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif', color: '#555' }}>
                  Warm regards,<br />
                  <strong>Mohammed Al Habtoor</strong><br />
                  <span style={{ color: '#888' }}>Chairman, UAE Polo Federation</span>
                </p>
              </div>
              <div className="text-center pt-4 mt-4 border-t" style={{ borderColor: '#E8E4D8' }}>
                <div className="text-xs" style={{ color: '#999', fontFamily: 'DM Sans, sans-serif' }}>
                  @uaepolofederation &middot; uaepolofederation.com
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Birthdays */}
          <div>
            <h2 className="text-lg mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Upcoming Birthdays
            </h2>
            <div className="bg-white border overflow-x-auto" style={{ borderColor: '#E8E4D8' }}>
              <table className="w-full" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8F7F2' }}>
                    {['Name', 'Club', 'Role', 'Birthday', 'Email'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#1A2B6D', borderBottom: '2px solid #E8E4D8' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {upcomingBirthdays.map(b => (
                    <tr key={b.name} className="border-b" style={{ borderColor: '#F0EDE4' }}>
                      <td className="px-4 py-3 text-sm font-semibold" style={{ color: '#333' }}>{b.name}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#666' }}>{b.club}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#666' }}>{b.role}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#C5A55A', fontWeight: 600 }}>{b.dob}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#888' }}>{b.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
