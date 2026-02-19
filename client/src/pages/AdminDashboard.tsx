// Design: "Equestrian Institutional" — navy sidebar, gold accents, Playfair Display headings
import Header from '@/components/Header';
import AdminSidebar from '@/components/AdminSidebar';
import { SEASON_STATS, FINES_DATA } from '@/lib/statsData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { Users, Trophy, AlertTriangle, DollarSign, TrendingUp, Activity } from 'lucide-react';
import { Link } from 'wouter';

const CHART_COLORS = ['#1A2B6D', '#C5A55A', '#2D7A3A', '#B45309', '#6B1D1D'];

export default function AdminDashboard() {
  const currentSeason = SEASON_STATS[SEASON_STATS.length - 1];
  const prevSeason = SEASON_STATS[SEASON_STATS.length - 2];

  const unpaidFines = FINES_DATA.filter(f => f.status === 'UNPAID').length;
  const suspendedPlayers = FINES_DATA.filter(f => f.status === 'SUSPENDED').length;
  const totalFinesAmount = FINES_DATA.filter(f => f.status === 'UNPAID').reduce((sum, f) => sum + f.fineAmount, 0);

  const disciplinaryData = SEASON_STATS.map(s => ({
    season: s.season,
    'Yellow Cards': s.yellowCards,
    'Red Cards': s.redCards,
    Injuries: s.injuries,
  }));

  const growthData = SEASON_STATS.map(s => ({
    season: s.season,
    Players: s.registeredPlayers,
    Ponies: s.registeredPonies,
  }));

  const pieData = [
    { name: 'Paid', value: FINES_DATA.filter(f => f.status === 'PAID').length },
    { name: 'Unpaid', value: FINES_DATA.filter(f => f.status === 'UNPAID').length },
    { name: 'Suspended', value: FINES_DATA.filter(f => f.status === 'SUSPENDED').length },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-2xl mb-1" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>
              Statistics Dashboard
            </h1>
            <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
              Season {currentSeason.season} &middot; Data from COMPARISON-STATISTICS
            </p>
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
              { icon: Users, label: 'Registered Players', value: currentSeason.registeredPlayers, change: `+${currentSeason.registeredPlayers - prevSeason.registeredPlayers}` },
              { icon: Trophy, label: 'Tournaments', value: currentSeason.tournaments, change: `${currentSeason.tournaments - prevSeason.tournaments >= 0 ? '+' : ''}${currentSeason.tournaments - prevSeason.tournaments}` },
              { icon: AlertTriangle, label: 'Unpaid Fines', value: unpaidFines, change: `AED ${totalFinesAmount.toLocaleString()}` },
              { icon: Activity, label: 'Total Matches', value: currentSeason.totalMatches, change: `${currentSeason.totalGoals} goals` },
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

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Match & Goals Trend */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Matches & Goals by Season
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={SEASON_STATS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Bar dataKey="totalMatches" fill="#1A2B6D" name="Matches" />
                    <Bar dataKey="totalGoals" fill="#C5A55A" name="Goals" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Disciplinary Trend */}
            <div className="bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Disciplinary Actions by Season
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={disciplinaryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Line type="monotone" dataKey="Yellow Cards" stroke="#C5A55A" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Red Cards" stroke="#B45309" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Injuries" stroke="#6B1D1D" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Registration Growth */}
            <div className="lg:col-span-2 bg-white border p-5" style={{ borderColor: '#E8E4D8' }}>
              <h3 className="text-sm font-semibold mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#1A2B6D' }}>
                Registration Growth
              </h3>
              <div style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D8" />
                    <XAxis dataKey="season" tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <YAxis tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#888' }} />
                    <Tooltip contentStyle={{ fontFamily: 'DM Sans', fontSize: 12 }} />
                    <Line type="monotone" dataKey="Players" stroke="#1A2B6D" strokeWidth={2} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="Ponies" stroke="#2D7A3A" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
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
        </main>
      </div>
    </div>
  );
}
