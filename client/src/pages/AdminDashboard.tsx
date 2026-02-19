// Design: "Equestrian Institutional" — navy sidebar, gold accents, Playfair Display headings
import Header from '@/components/Header';
import AdminSidebar from '@/components/AdminSidebar';
import { SEASON_STATS, FINES_DATA, TOURNAMENT_DATA, YELLOW_CARD_LEADERS, DISCIPLINARY_DATA } from '@/lib/statsData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, Trophy, AlertTriangle, Activity, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';

const CHART_COLORS = ['#1A2B6D', '#C5A55A', '#2D7A3A', '#B45309', '#6B1D1D'];

export default function AdminDashboard() {
  const currentSeason = SEASON_STATS[SEASON_STATS.length - 1];
  const prevSeason = SEASON_STATS[SEASON_STATS.length - 2];
  const [selectedSeason, setSelectedSeason] = useState(currentSeason.season);

  const unpaidFines = FINES_DATA.filter(f => f.status === 'UNPAID').length;
  const totalFinesAmount = FINES_DATA.filter(f => f.status === 'UNPAID').reduce((sum, f) => sum + f.fineAmount, 0);

  // Chart data: Matches & Teams by season
  const matchTeamData = SEASON_STATS.map(s => ({
    season: s.season,
    Matches: s.totalMatches,
    Teams: s.totalTeams,
  }));

  // Disciplinary data
  const disciplinaryChartData = SEASON_STATS.map(s => ({
    season: s.season,
    'Yellow Cards': s.yellowCards,
    'Disciplinary Actions': s.disciplinaryActions,
  }));

  // Tournament growth
  const tournamentGrowthData = SEASON_STATS.map(s => ({
    season: s.season,
    Tournaments: s.tournaments,
  }));

  const pieData = [
    { name: 'Paid', value: FINES_DATA.filter(f => f.status === 'PAID').length },
    { name: 'Unpaid', value: FINES_DATA.filter(f => f.status === 'UNPAID').length },
    { name: 'Suspended', value: FINES_DATA.filter(f => f.status === 'SUSPENDED').length },
  ];

  // Yellow card leaders for selected season
  const ycLeaders = YELLOW_CARD_LEADERS[selectedSeason] || [];

  // Tournament breakdown for selected season
  const tournamentBreakdown = TOURNAMENT_DATA
    .filter(t => t.seasons[selectedSeason])
    .map(t => ({
      name: t.name,
      teams: t.seasons[selectedSeason].teams,
      matches: t.seasons[selectedSeason].matches,
      category: t.category,
    }))
    .sort((a, b) => b.matches - a.matches);

  // Disciplinary actions for selected season
  const seasonDisciplinary = DISCIPLINARY_DATA.filter(d => d.season === selectedSeason);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {/* Title */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
                Statistics Dashboard
              </h1>
              <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                Source: COMPARISON-STATISTICS.xlsx &middot; 5 seasons of official data
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>Season:</span>
              <select
                value={selectedSeason}
                onChange={e => setSelectedSeason(e.target.value)}
                className="text-sm border px-3 py-1.5"
                style={{ fontFamily: 'DM Sans, sans-serif', borderColor: '#D4D0C8', color: '#1A2B6D' }}
              >
                {SEASON_STATS.map(s => (
                  <option key={s.season} value={s.season}>{s.season}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile admin nav */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            <Link href="/admin">
              <span className="px-3 py-1.5 text-xs whitespace-nowrap" style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}>Dashboard</span>
            </Link>
            <Link href="/admin/fines">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Fines</span>
            </Link>
            <Link href="/admin/birthday">
              <span className="px-3 py-1.5 text-xs border whitespace-nowrap" style={{ borderColor: '#D4D0C8', color: '#666', fontFamily: 'DM Sans, sans-serif' }}>Birthday</span>
            </Link>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: Activity, label: 'Total Matches', value: currentSeason.totalMatches, change: `${currentSeason.totalMatches - prevSeason.totalMatches >= 0 ? '+' : ''}${currentSeason.totalMatches - prevSeason.totalMatches} vs prev` },
              { icon: Trophy, label: 'Tournaments', value: currentSeason.tournaments, change: `${currentSeason.tournaments - prevSeason.tournaments >= 0 ? '+' : ''}${currentSeason.tournaments - prevSeason.tournaments} vs prev` },
              { icon: AlertTriangle, label: 'Unpaid Fines', value: unpaidFines, change: `AED ${totalFinesAmount.toLocaleString()}` },
              { icon: Zap, label: 'Yellow Cards', value: currentSeason.yellowCards, change: `${currentSeason.yellowCards - prevSeason.yellowCards >= 0 ? '+' : ''}${currentSeason.yellowCards - prevSeason.yellowCards} vs prev` },
            ].map(kpi => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="p-4 bg-white border" style={{ borderColor: '#E8E4D8' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} style={{ color: '#C5A55A' }} />
                    <span className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>{kpi.label}</span>
                  </div>
                  <div className="text-2xl font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                    {kpi.value}
                  </div>
                  <div className="text-xs mt-1" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C5A55A' }}>
                    {kpi.change}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Matches & Teams Trend */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Matches & Teams by Season
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={matchTeamData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Bar dataKey="Matches" fill="#1A2B6D" name="Matches" />
                    <Bar dataKey="Teams" fill="#C5A55A" name="Teams" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Yellow Cards & Disciplinary Trend */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Yellow Cards & Disciplinary Actions by Season
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={disciplinaryChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Line type="monotone" dataKey="Yellow Cards" stroke="#C5A55A" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Disciplinary Actions" stroke="#6B1D1D" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Tournament Growth */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Tournaments per Season
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tournamentGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Bar dataKey="Tournaments" fill="#2D7A3A" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Yellow Card Leaders */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Yellow Card Leaders — {selectedSeason}
              </h3>
              <div className="space-y-3">
                {ycLeaders.map((yc, i) => (
                  <div key={yc.player} className="flex items-center gap-3">
                    <span className="text-xs font-bold w-5 text-center" style={{ fontFamily: 'DM Sans, sans-serif', color: '#C5A55A' }}>
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <div className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>{yc.player}</div>
                      <div className="h-1.5 mt-1 rounded-full" style={{ backgroundColor: '#F0ECE0' }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(yc.count / (ycLeaders[0]?.count || 1)) * 100}%`,
                            backgroundColor: i === 0 ? '#C5A55A' : '#1A2B6D',
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-bold" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                      {yc.count}
                    </span>
                  </div>
                ))}
                {ycLeaders.length === 0 && (
                  <p className="text-sm text-center py-8" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                    No yellow card data for this season
                  </p>
                )}
              </div>
            </div>

            {/* Fines Status Pie */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Fines Status
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={{ fontSize: 11, fontFamily: 'DM Sans' }}>
                      {pieData.map((_, i) => (
                        <Cell key={i} fill={['#2D7A3A', '#B45309', '#6B1D1D'][i]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontFamily: 'DM Sans', fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Tournament Breakdown Table */}
          <div className="bg-white border p-5 mb-8" style={{ borderColor: '#E8E4D8' }}>
            <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
              Tournament Breakdown — {selectedSeason}
            </h3>
            {tournamentBreakdown.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #E8E4D8' }}>
                      <th className="text-left py-2 pr-4" style={{ color: '#888', fontWeight: 500 }}>Tournament</th>
                      <th className="text-center py-2 px-4" style={{ color: '#888', fontWeight: 500 }}>Category</th>
                      <th className="text-center py-2 px-4" style={{ color: '#888', fontWeight: 500 }}>Teams</th>
                      <th className="text-center py-2 px-4" style={{ color: '#888', fontWeight: 500 }}>Matches</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tournamentBreakdown.map(t => (
                      <tr key={t.name} style={{ borderBottom: '1px solid #F0ECE0' }}>
                        <td className="py-2.5 pr-4" style={{ color: '#1A2B6D', fontWeight: 500 }}>{t.name}</td>
                        <td className="text-center py-2.5 px-4">
                          <span
                            className="px-2 py-0.5 text-xs"
                            style={{
                              backgroundColor: t.category === 'High' ? '#1A2B6D' : t.category === 'Med' ? '#C5A55A' : '#888',
                              color: '#fff',
                            }}
                          >
                            {t.category}
                          </span>
                        </td>
                        <td className="text-center py-2.5 px-4" style={{ color: '#333' }}>{t.teams}</td>
                        <td className="text-center py-2.5 px-4" style={{ color: '#333' }}>{t.matches}</td>
                      </tr>
                    ))}
                    <tr style={{ borderTop: '2px solid #1A2B6D' }}>
                      <td className="py-2.5 pr-4 font-bold" style={{ color: '#1A2B6D' }}>Total</td>
                      <td></td>
                      <td className="text-center py-2.5 px-4 font-bold" style={{ color: '#1A2B6D' }}>
                        {tournamentBreakdown.reduce((s, t) => s + t.teams, 0)}
                      </td>
                      <td className="text-center py-2.5 px-4 font-bold" style={{ color: '#1A2B6D' }}>
                        {tournamentBreakdown.reduce((s, t) => s + t.matches, 0)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-center py-6" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                No tournament data for this season
              </p>
            )}
          </div>

          {/* Disciplinary Actions for Season */}
          <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
            <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
              Disciplinary Actions — {selectedSeason}
            </h3>
            {seasonDisciplinary.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #E8E4D8' }}>
                      <th className="text-left py-2 pr-4" style={{ color: '#888', fontWeight: 500 }}>Player</th>
                      <th className="text-right py-2 px-4" style={{ color: '#888', fontWeight: 500 }}>Fine (AED)</th>
                      <th className="text-left py-2 px-4" style={{ color: '#888', fontWeight: 500 }}>Suspension</th>
                    </tr>
                  </thead>
                  <tbody>
                    {seasonDisciplinary.map((d, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #F0ECE0' }}>
                        <td className="py-2.5 pr-4" style={{ color: '#1A2B6D', fontWeight: 500 }}>{d.player}</td>
                        <td className="text-right py-2.5 px-4" style={{ color: '#B45309', fontWeight: 600 }}>
                          {d.fine.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-4">
                          {d.suspension ? (
                            <span className="px-2 py-0.5 text-xs" style={{ backgroundColor: '#6B1D1D', color: '#fff' }}>
                              {d.suspension}
                            </span>
                          ) : (
                            <span className="text-xs" style={{ color: '#888' }}>Fine only</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-center py-6" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
                No disciplinary actions recorded for {selectedSeason}
              </p>
            )}
          </div>

          {/* Data source note */}
          <div className="mt-6 p-3 border-l-2" style={{ borderColor: '#C5A55A', backgroundColor: '#FAF8F0' }}>
            <p className="text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              <strong style={{ color: '#1A2B6D' }}>Data Source:</strong> COMPARISON-STATISTICS.xlsx — Official UAE Polo Federation records.
              Covers seasons 2021/22 through 2025/26 (current). Includes match data across {TOURNAMENT_DATA.length} tournaments,
              yellow card records for {Object.values(YELLOW_CARD_LEADERS).flat().length} player entries,
              and {DISCIPLINARY_DATA.length} disciplinary actions.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
