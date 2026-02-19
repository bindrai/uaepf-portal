// Design: "Equestrian Institutional" — Playfair Display headings, DM Sans body, navy #1A2B6D + gold #C5A55A
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CDN } from '@/lib/constants';
import { Search, ChevronDown, ChevronUp, Users, UserCheck, UserX } from 'lucide-react';
import { useState, useMemo } from 'react';
import { ACTIVE_PLAYERS, INACTIVE_PLAYERS, PLAYER_STATS, type Player } from '@/lib/playersData';

function getHandicapColor(h: number): string {
  if (h >= 7) return '#B45309';
  if (h >= 4) return '#1A2B6D';
  if (h >= 1) return '#2D7A3A';
  if (h === 0) return '#666';
  return '#9B1C1C';
}

function getTypeBadge(t: string): { bg: string; text: string } {
  switch (t) {
    case 'Pro': return { bg: '#1A2B6D11', text: '#1A2B6D' };
    case 'Patron': return { bg: '#C5A55A22', text: '#8B6914' };
    case 'Amateur': return { bg: '#2D7A3A11', text: '#2D7A3A' };
    case 'Junior': return { bg: '#5B21B611', text: '#5B21B6' };
    default: return { bg: '#88888811', text: '#888' };
  }
}

export default function Members() {
  const [search, setSearch] = useState('');
  const [clubFilter, setClubFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [tab, setTab] = useState<'active' | 'inactive'>('active');

  const sourceData = tab === 'active' ? ACTIVE_PLAYERS : INACTIVE_PLAYERS;

  const filtered = useMemo(() => {
    let list = [...sourceData];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.nationality.toLowerCase().includes(q));
    }
    if (clubFilter !== 'all') {
      list = list.filter(p => p.club === clubFilter);
    }
    if (typeFilter !== 'all') {
      list = list.filter(p => p.type === typeFilter);
    }
    list.sort((a, b) => sortDir === 'desc' ? b.handicap - a.handicap : a.handicap - b.handicap);
    return list;
  }, [sourceData, search, clubFilter, typeFilter, sortDir]);

  const clubs = useMemo(() => Array.from(new Set(sourceData.map(p => p.club))).filter(Boolean).sort(), [sourceData]);
  const types = useMemo(() => Array.from(new Set(sourceData.map(p => p.type))).filter(Boolean).sort(), [sourceData]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />

      {/* Hero Banner */}
      <section className="relative" style={{ minHeight: 260 }}>
        <div className="absolute inset-0">
          <img src={CDN.adminBg} alt="Polo Players" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,43,109,0.92) 0%, rgba(26,43,109,0.75) 100%)' }} />
        </div>
        <div className="relative container flex flex-col justify-center" style={{ minHeight: 260, paddingTop: 48, paddingBottom: 48 }}>
          <div className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: '#C5A55A', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
            Official Records — As of 12 Jan 2026
          </div>
          <h1 className="text-3xl sm:text-4xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#FAFAF5' }}>
            Players &amp; Handicaps
          </h1>
          <div className="gold-rule mb-4" style={{ maxWidth: 80 }} />
          <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5BB', maxWidth: 520 }}>
            Complete registry of {PLAYER_STATS.totalActive} active and {PLAYER_STATS.totalInactive} inactive registered players across all affiliated clubs.
          </p>
        </div>
      </section>

      {/* Summary Stats */}
      <section style={{ backgroundColor: '#1A2B6D' }}>
        <div className="container py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#C5A55A' }}>{PLAYER_STATS.totalActive}</div>
            <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>Active Players</div>
          </div>
          <div>
            <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#C5A55A' }}>{PLAYER_STATS.totalInactive}</div>
            <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>Inactive Players</div>
          </div>
          <div>
            <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#C5A55A' }}>{Object.keys(PLAYER_STATS.clubCounts).length}</div>
            <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>Clubs</div>
          </div>
          <div>
            <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#C5A55A' }}>{Object.keys(PLAYER_STATS.nationalityCounts).length}</div>
            <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#FAFAF5AA' }}>Nationalities</div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="container" style={{ paddingTop: 24 }}>
        <div className="flex gap-1 border-b" style={{ borderColor: '#E8E4D8' }}>
          <button
            onClick={() => { setTab('active'); setClubFilter('all'); setTypeFilter('all'); setSearch(''); }}
            className="flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-colors"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              color: tab === 'active' ? '#1A2B6D' : '#888',
              borderColor: tab === 'active' ? '#C5A55A' : 'transparent',
              backgroundColor: 'transparent',
            }}
          >
            <UserCheck size={15} />
            Active ({PLAYER_STATS.totalActive})
          </button>
          <button
            onClick={() => { setTab('inactive'); setClubFilter('all'); setTypeFilter('all'); setSearch(''); }}
            className="flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-colors"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              color: tab === 'inactive' ? '#1A2B6D' : '#888',
              borderColor: tab === 'inactive' ? '#C5A55A' : 'transparent',
              backgroundColor: 'transparent',
            }}
          >
            <UserX size={15} />
            Inactive ({PLAYER_STATS.totalInactive})
          </button>
        </div>
      </section>

      {/* Filters */}
      <section className="container py-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#888' }} />
            <input
              type="text"
              placeholder="Search by name or nationality..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border text-sm"
              style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif' }}
            />
          </div>
          <select
            value={clubFilter}
            onChange={e => setClubFilter(e.target.value)}
            className="px-4 py-2.5 border text-sm"
            style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif', minWidth: 200 }}
          >
            <option value="all">All Clubs</option>
            {clubs.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 border text-sm"
            style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif', minWidth: 130 }}
          >
            <option value="all">All Types</option>
            {types.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <button
            onClick={() => setSortDir(d => d === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-2 px-4 py-2.5 border text-sm"
            style={{ borderColor: '#D4D0C8', fontFamily: 'DM Sans, sans-serif', backgroundColor: '#FFFFFF' }}
          >
            HC {sortDir === 'desc' ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
        <div className="text-xs mt-2" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
          Showing {filtered.length} of {sourceData.length} {tab} players
        </div>
      </section>

      {/* Player Table */}
      <section className="container pb-12">
        <div className="overflow-x-auto">
          <table className="w-full" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            <thead>
              <tr style={{ backgroundColor: '#1A2B6D' }}>
                <th className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#C5A55A' }}>#</th>
                <th className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#C5A55A' }}>Player</th>
                <th className="text-center px-4 py-3 text-xs font-semibold" style={{ color: '#C5A55A' }}>Type</th>
                <th className="text-center px-4 py-3 text-xs font-semibold" style={{ color: '#C5A55A' }}>HC</th>
                <th className="text-left px-4 py-3 text-xs font-semibold hidden sm:table-cell" style={{ color: '#C5A55A' }}>Nationality</th>
                <th className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#C5A55A' }}>Club</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => {
                const typeBadge = getTypeBadge(p.type);
                return (
                  <tr
                    key={`${p.name}-${i}`}
                    style={{ backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#F8F7F2', borderBottom: '1px solid #E8E4D8' }}
                  >
                    <td className="px-4 py-3 text-xs" style={{ color: '#888' }}>{i + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium" style={{ color: '#1A2B6D' }}>{p.name}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="inline-block px-2 py-0.5 text-xs font-semibold"
                        style={{ backgroundColor: typeBadge.bg, color: typeBadge.text }}
                      >
                        {p.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="inline-block px-3 py-1 text-sm font-bold"
                        style={{ color: getHandicapColor(p.handicap), backgroundColor: `${getHandicapColor(p.handicap)}11`, fontFamily: 'Playfair Display, serif' }}
                      >
                        {p.handicap}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs hidden sm:table-cell" style={{ color: '#666' }}>{p.nationality}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: '#666' }}>{p.club}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Users size={32} style={{ color: '#D4D0C8', margin: '0 auto 8px' }} />
            <p className="text-sm" style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}>No players found matching your criteria.</p>
          </div>
        )}
      </section>

      {/* Source */}
      <section className="container pb-8">
        <div className="text-xs text-center" style={{ color: '#AAA', fontFamily: 'DM Sans, sans-serif' }}>
          Source: UAE Polo Federation Official Handicap List — As of 12 January 2026
        </div>
      </section>

      <Footer />
    </div>
  );
}
