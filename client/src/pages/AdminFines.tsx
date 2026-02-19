// Design: "Equestrian Institutional" — navy sidebar, gold accents
import Header from '@/components/Header';
import AdminSidebar from '@/components/AdminSidebar';
import { FINES_DATA, FineRecord } from '@/lib/statsData';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { Link } from 'wouter';

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  PAID: { bg: '#E8F5E9', color: '#2D7A3A', label: 'PAID' },
  UNPAID: { bg: '#FFF3E0', color: '#B45309', label: 'UNPAID' },
  SUSPENDED: { bg: '#FFEBEE', color: '#C62828', label: 'SUSPENDED' },
};

export default function AdminFines() {
  const [fines, setFines] = useState<FineRecord[]>(FINES_DATA);
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = fines.filter(f => {
    const matchesFilter = filter === 'all' || f.status === filter;
    const matchesSearch = !search || f.playerName.toLowerCase().includes(search.toLowerCase()) || f.id.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleMarkPaid = (id: string) => {
    setFines(prev => prev.map(f => f.id === id ? { ...f, status: 'PAID' as const, datePaid: new Date().toISOString().split('T')[0] } : f));
    toast.success('Fine marked as PAID', { description: `Reference: ${id}` });
  };

  const handleSuspend = (id: string) => {
    setFines(prev => prev.map(f => f.id === id ? { ...f, status: 'SUSPENDED' as const } : f));
    toast.error('Player SUSPENDED', { description: `Reference: ${id} — Player blocked from tournament entry` });
  };

  const unpaidTotal = fines.filter(f => f.status === 'UNPAID').reduce((sum, f) => sum + f.fineAmount, 0);
  const suspendedCount = fines.filter(f => f.status === 'SUSPENDED').length;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          <div className="mb-8">
            <h1 className="text-2xl mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Fines Management System
            </h1>
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              UNPAID → PAID or SUSPENDED &middot; RED status blocks tournament entry
            </p>
          </div>

          {/* Mobile admin nav */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            <Link href="/admin">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Dashboard</span>
            </Link>
            <Link href="/admin/fines">
              <span className="px-3 py-1.5 text-xs whitespace-nowrap" style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}>Fines</span>
            </Link>
            <Link href="/admin/birthday">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Birthday</span>
            </Link>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 border" style={{ backgroundColor: '#FFF3E0', borderColor: '#FFE0B2' }}>
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={16} style={{ color: '#B45309' }} />
                <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#B45309' }}>Unpaid Fines</span>
              </div>
              <div className="text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#B45309' }}>
                AED {unpaidTotal.toLocaleString()}
              </div>
            </div>
            <div className="p-4 border" style={{ backgroundColor: '#FFEBEE', borderColor: '#FFCDD2' }}>
              <div className="flex items-center gap-2 mb-1">
                <XCircle size={16} style={{ color: '#C62828' }} />
                <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C62828' }}>Suspended Players</span>
              </div>
              <div className="text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C62828' }}>
                {suspendedCount}
              </div>
            </div>
            <div className="p-4 border" style={{ backgroundColor: '#E8F5E9', borderColor: '#C8E6C9' }}>
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle size={16} style={{ color: '#2D7A3A' }} />
                <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#2D7A3A' }}>Paid This Season</span>
              </div>
              <div className="text-xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#2D7A3A' }}>
                {fines.filter(f => f.status === 'PAID').length}
              </div>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#999' }} />
              <input
                type="text"
                placeholder="Search by player name or reference..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border text-sm"
                style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }}
              />
            </div>
            <div className="flex gap-2">
              {['all', 'UNPAID', 'PAID', 'SUSPENDED'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-3 py-2 text-xs border"
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    backgroundColor: filter === f ? '#1A2B6D' : 'transparent',
                    color: filter === f ? '#FAFAF5' : '#666',
                    borderColor: filter === f ? '#1A2B6D' : '#D4D0C8',
                  }}
                >
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>

          {/* Fines Table */}
          <div className="bg-white border overflow-x-auto" style={{ borderColor: '#E8E4D8' }}>
            <table className="w-full" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8F7F2' }}>
                  {['Reference', 'Player', 'Club', 'Offence', 'Amount', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#1A2B6D', borderBottom: '2px solid #E8E4D8' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(fine => {
                  const status = STATUS_STYLES[fine.status];
                  return (
                    <tr key={fine.id} className="border-b" style={{ borderColor: '#F0EDE4' }}>
                      <td className="px-4 py-3 text-xs font-mono" style={{ color: '#1A2B6D' }}>{fine.id}</td>
                      <td className="px-4 py-3 text-sm font-semibold" style={{ color: '#333' }}>{fine.playerName}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#666' }}>{fine.club}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#666', maxWidth: 200 }}>{fine.offence}</td>
                      <td className="px-4 py-3 text-sm font-semibold" style={{ color: '#1A2B6D' }}>AED {fine.fineAmount.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs font-semibold" style={{ backgroundColor: status.bg, color: status.color }}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: '#888' }}>{fine.dateIssued}</td>
                      <td className="px-4 py-3">
                        {fine.status === 'UNPAID' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleMarkPaid(fine.id)}
                              className="px-2 py-1 text-xs"
                              style={{ backgroundColor: '#E8F5E9', color: '#2D7A3A', fontFamily: 'DM Sans, sans-serif' }}
                            >
                              Mark Paid
                            </button>
                            <button
                              onClick={() => handleSuspend(fine.id)}
                              className="px-2 py-1 text-xs"
                              style={{ backgroundColor: '#FFEBEE', color: '#C62828', fontFamily: 'DM Sans, sans-serif' }}
                            >
                              Suspend
                            </button>
                          </div>
                        )}
                        {fine.status === 'SUSPENDED' && (
                          <button
                            onClick={() => handleMarkPaid(fine.id)}
                            className="px-2 py-1 text-xs"
                            style={{ backgroundColor: '#E8F5E9', color: '#2D7A3A', fontFamily: 'DM Sans, sans-serif' }}
                          >
                            Clear & Pay
                          </button>
                        )}
                        {fine.status === 'PAID' && (
                          <span className="text-xs" style={{ color: '#999' }}>
                            Paid {fine.datePaid}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Logic Explanation */}
          <div className="mt-8 p-5 border" style={{ backgroundColor: '#FFF8E7', borderColor: '#C5A55A44' }}>
            <h3 className="text-sm font-semibold mb-3" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
              Fines Logic (from PoloFederationFinesManagementSystem.docx)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <div>
                <div className="font-semibold mb-1" style={{ color: '#B45309' }}>UNPAID (Yellow)</div>
                <p style={{ color: '#666' }}>Fine issued, payment pending. Player can still compete but receives warnings.</p>
              </div>
              <div>
                <div className="font-semibold mb-1" style={{ color: '#C62828' }}>SUSPENDED (Red)</div>
                <p style={{ color: '#666' }}>Auto-suspended after non-payment deadline. Blocked from all tournament entry until cleared.</p>
              </div>
              <div>
                <div className="font-semibold mb-1" style={{ color: '#2D7A3A' }}>PAID (Green)</div>
                <p style={{ color: '#666' }}>Fine settled. Player status restored to good standing. Tournament entry re-enabled.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
