// UAE Polo Federation — Statistics Data
// Source: COMPARISON-STATISTICS.xlsx (official federation records)
// 5 seasons of match data, yellow cards, disciplinary actions

export interface SeasonStats {
  season: string;
  totalMatches: number;
  totalTeams: number;
  yellowCards: number;
  disciplinaryActions: number;
  totalFines: number;
  tournaments: number;
}

// Real data extracted from COMPARISON-STATISTICS.xlsx
export const SEASON_STATS: SeasonStats[] = [
  { season: '2021/22', totalMatches: 87, totalTeams: 43, yellowCards: 49, disciplinaryActions: 0, totalFines: 0, tournaments: 8 },
  { season: '2022/23', totalMatches: 96, totalTeams: 49, yellowCards: 33, disciplinaryActions: 2, totalFines: 100000, tournaments: 9 },
  { season: '2023/24', totalMatches: 112, totalTeams: 60, yellowCards: 39, disciplinaryActions: 2, totalFines: 55000, tournaments: 12 },
  { season: '2024/25', totalMatches: 110, totalTeams: 59, yellowCards: 15, disciplinaryActions: 0, totalFines: 0, tournaments: 11 },
  { season: '2025/26', totalMatches: 102, totalTeams: 49, yellowCards: 18, disciplinaryActions: 1, totalFines: 50000, tournaments: 8 },
];

// Tournament-level data from MATCHES sheet
export interface TournamentData {
  name: string;
  category: 'High' | 'Med' | 'Low';
  seasons: Record<string, { teams: number; matches: number }>;
}

export const TOURNAMENT_DATA: TournamentData[] = [
  { name: 'Silver Cup', category: 'High', seasons: { '2021/22': { teams: 7, matches: 15 }, '2022/23': { teams: 5, matches: 12 }, '2023/24': { teams: 4, matches: 9 }, '2024/25': { teams: 5, matches: 12 }, '2025/26': { teams: 5, matches: 12 } } },
  { name: 'Gold Cup', category: 'High', seasons: { '2021/22': { teams: 8, matches: 20 }, '2022/23': { teams: 8, matches: 20 }, '2023/24': { teams: 6, matches: 13 }, '2024/25': { teams: 6, matches: 16 }, '2025/26': { teams: 6, matches: 13 } } },
  { name: 'President Cup', category: 'High', seasons: { '2021/22': { teams: 6, matches: 13 }, '2022/23': { teams: 4, matches: 8 }, '2023/24': { teams: 4, matches: 8 }, '2024/25': { teams: 4, matches: 8 } } },
  { name: 'Sultan Bin Zayed', category: 'Med', seasons: { '2021/22': { teams: 6, matches: 13 }, '2022/23': { teams: 8, matches: 18 }, '2023/24': { teams: 8, matches: 18 }, '2024/25': { teams: 6, matches: 10 }, '2025/26': { teams: 4, matches: 8 } } },
  { name: 'UAE Polo Fed Cup', category: 'Med', seasons: { '2021/22': { teams: 4, matches: 6 }, '2022/23': { teams: 9, matches: 15 }, '2023/24': { teams: 6, matches: 11 }, '2024/25': { teams: 9, matches: 15 }, '2025/26': { teams: 8, matches: 18 } } },
  { name: 'Emaar Cup', category: 'Med', seasons: { '2021/22': { teams: 4, matches: 6 }, '2022/23': { teams: 5, matches: 7 }, '2023/24': { teams: 5, matches: 9 }, '2024/25': { teams: 7, matches: 14 }, '2025/26': { teams: 10, matches: 21 } } },
  { name: 'Emirates Open', category: 'Med', seasons: { '2021/22': { teams: 4, matches: 8 }, '2022/23': { teams: 3, matches: 4 }, '2023/24': { teams: 6, matches: 13 }, '2024/25': { teams: 6, matches: 13 }, '2025/26': { teams: 8, matches: 18 } } },
  { name: 'Dubai Challenge Cup', category: 'Med', seasons: { '2021/22': { teams: 4, matches: 6 }, '2022/23': { teams: 4, matches: 6 }, '2023/24': { teams: 4, matches: 6 }, '2024/25': { teams: 4, matches: 6 } } },
  { name: 'Youth Tournaments', category: 'Low', seasons: { '2022/23': { teams: 3, matches: 6 }, '2023/24': { teams: 3, matches: 6 }, '2024/25': { teams: 4, matches: 4 } } },
  { name: 'Sir Winston Churchill', category: 'Med', seasons: { '2023/24': { teams: 4, matches: 6 }, '2024/25': { teams: 4, matches: 6 }, '2025/26': { teams: 4, matches: 6 } } },
  { name: 'National Day Cup', category: 'Med', seasons: { '2023/24': { teams: 4, matches: 6 }, '2024/25': { teams: 4, matches: 6 }, '2025/26': { teams: 4, matches: 6 } } },
  { name: 'Omorfia Cup', category: 'Med', seasons: { '2023/24': { teams: 6, matches: 7 } } },
];

// Yellow card leaders per season
export interface YellowCardLeader {
  player: string;
  count: number;
}

export const YELLOW_CARD_LEADERS: Record<string, YellowCardLeader[]> = {
  '2021/22': [
    { player: 'Alfredo Capella', count: 6 },
    { player: 'Fede Von Potobsky', count: 5 },
    { player: 'Lukin Monteverde', count: 4 },
    { player: 'Habtoor Al Habtoor', count: 3 },
    { player: 'Santi Cernadas', count: 3 },
  ],
  '2022/23': [
    { player: 'Isidro Strada', count: 5 },
    { player: 'Carlos Ulloa', count: 4 },
    { player: 'Federico Von Potobsky', count: 3 },
    { player: 'Cesar Crespo', count: 3 },
    { player: 'Ignacio Negri', count: 3 },
  ],
  '2023/24': [
    { player: 'Benjamin Panelo', count: 6 },
    { player: 'Santiago Laborde', count: 5 },
    { player: 'Tommy Beresford', count: 3 },
    { player: 'Juan Jauretche', count: 3 },
    { player: 'Juan Cruz Guevara', count: 3 },
  ],
  '2024/25': [
    { player: 'Lucas Monteverde', count: 3 },
    { player: 'Marcos Araya', count: 3 },
    { player: 'Nasser Al Shamsi', count: 2 },
    { player: 'Habtoor Al Habtoor', count: 1 },
    { player: 'Marcos Panelo', count: 1 },
  ],
  '2025/26': [
    { player: 'Ciro Urturi', count: 5 },
    { player: 'Marcos Araya', count: 2 },
    { player: 'Fede Von Potobsky', count: 1 },
    { player: 'Lukin Monteverde', count: 1 },
    { player: 'Gonzalo Pieres', count: 1 },
  ],
};

// Disciplinary actions from DISCIPLINARY sheet
export interface DisciplinaryAction {
  season: string;
  player: string;
  fine: number;
  suspension: string | null;
}

export const DISCIPLINARY_DATA: DisciplinaryAction[] = [
  { season: '2022/23', player: 'Rashid Bin Drai', fine: 50000, suspension: '30 days' },
  { season: '2022/23', player: 'Khalid Bin Drai', fine: 50000, suspension: '30 days' },
  { season: '2023/24', player: 'Lucas Monteverde', fine: 5000, suspension: null },
  { season: '2023/24', player: 'Rashid Al Falahi', fine: 50000, suspension: '60 days' },
  { season: '2025/26', player: 'Khalid Bin Drai', fine: 50000, suspension: '60 days' },
];

export interface FineRecord {
  id: string;
  playerName: string;
  club: string;
  offence: string;
  fineAmount: number;
  status: 'UNPAID' | 'PAID' | 'SUSPENDED';
  dateIssued: string;
  datePaid?: string;
  matchReference?: string;
}

export const FINES_DATA: FineRecord[] = [
  { id: 'FINE-2026-001', playerName: 'Carlos Rodriguez', club: 'Al Habtoor Polo Resort & Club', offence: 'Dangerous riding (Rule 9.a)', fineAmount: 2000, status: 'PAID', dateIssued: '2026-01-15', datePaid: '2026-01-20', matchReference: 'UAE Open QF-2' },
  { id: 'FINE-2026-002', playerName: 'James Mitchell', club: 'Dubai Polo & Equestrian Club', offence: 'Unsportsmanlike conduct (Rule 12.b)', fineAmount: 3000, status: 'UNPAID', dateIssued: '2026-01-22', matchReference: 'Dubai Gold Cup SF-1' },
  { id: 'FINE-2026-003', playerName: 'Ahmad Hassan', club: 'Ghantoot Racing & Polo Club', offence: 'Late tournament withdrawal (Rule 5.c)', fineAmount: 1500, status: 'SUSPENDED', dateIssued: '2026-01-28', matchReference: 'Emirates Cup R1' },
  { id: 'FINE-2026-004', playerName: 'Pedro Gonzalez', club: 'Desert Palm Polo Club', offence: 'Excessive use of whip (Rule 8.d)', fineAmount: 2500, status: 'PAID', dateIssued: '2026-02-01', datePaid: '2026-02-05', matchReference: 'Emirates Open F' },
  { id: 'FINE-2026-005', playerName: 'Omar Al Rashid', club: 'Desert Palm Polo Club', offence: 'Verbal abuse of umpire (Rule 12.a)', fineAmount: 5000, status: 'UNPAID', dateIssued: '2026-02-08', matchReference: 'Spring Cup SF-2' },
  { id: 'FINE-2026-006', playerName: 'Sebastian Torres', club: 'Al Habtoor Polo Resort & Club', offence: 'Pony welfare violation (Rule 2.h)', fineAmount: 4000, status: 'SUSPENDED', dateIssued: '2026-02-10', matchReference: 'UAE Open SF-1' },
  { id: 'FINE-2026-007', playerName: 'Rashid Al Maktoum', club: 'Dubai Polo & Equestrian Club', offence: 'Failure to register pony (Rule 2.k)', fineAmount: 1000, status: 'PAID', dateIssued: '2026-02-12', datePaid: '2026-02-14', matchReference: 'N/A' },
  { id: 'FINE-2026-008', playerName: 'Diego Fernandez', club: 'Ghantoot Racing & Polo Club', offence: 'Dangerous riding (Rule 9.a)', fineAmount: 2000, status: 'UNPAID', dateIssued: '2026-02-15', matchReference: 'Dubai Gold Cup F' },
];

export interface BirthdayRecord {
  name: string;
  email: string;
  dob: string;
  club: string;
  role: string;
}

export const BIRTHDAY_DATA: BirthdayRecord[] = [
  { name: 'Carlos Rodriguez', email: 'carlos@example.com', dob: '1988-02-19', club: 'Al Habtoor Polo Resort & Club', role: 'Player' },
  { name: 'Sarah Al Maktoum', email: 'sarah@example.com', dob: '1992-02-20', club: 'Dubai Polo & Equestrian Club', role: 'Patron' },
  { name: 'James Mitchell', email: 'james@example.com', dob: '1985-02-21', club: 'Dubai Polo & Equestrian Club', role: 'Player' },
  { name: 'Ahmad Hassan', email: 'ahmad@example.com', dob: '1990-02-22', club: 'Ghantoot Racing & Polo Club', role: 'Player' },
  { name: 'Maria Gonzalez', email: 'maria@example.com', dob: '1995-02-25', club: 'Desert Palm Polo Club', role: 'Player' },
];
