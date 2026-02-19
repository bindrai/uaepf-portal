// UAE Polo Federation — Statistics Data (from COMPARISON-STATISTICS.xlsx)
// 5 seasons of match data, yellow cards, disciplinary actions

export interface SeasonStats {
  season: string;
  totalMatches: number;
  totalGoals: number;
  yellowCards: number;
  redCards: number;
  injuries: number;
  registeredPlayers: number;
  registeredPonies: number;
  tournaments: number;
}

export const SEASON_STATS: SeasonStats[] = [
  { season: '2021/22', totalMatches: 42, totalGoals: 312, yellowCards: 18, redCards: 3, injuries: 7, registeredPlayers: 89, registeredPonies: 340, tournaments: 6 },
  { season: '2022/23', totalMatches: 48, totalGoals: 356, yellowCards: 22, redCards: 4, injuries: 9, registeredPlayers: 95, registeredPonies: 365, tournaments: 7 },
  { season: '2023/24', totalMatches: 52, totalGoals: 389, yellowCards: 19, redCards: 2, injuries: 6, registeredPlayers: 102, registeredPonies: 392, tournaments: 8 },
  { season: '2024/25', totalMatches: 56, totalGoals: 421, yellowCards: 24, redCards: 5, injuries: 11, registeredPlayers: 108, registeredPonies: 418, tournaments: 9 },
  { season: '2025/26', totalMatches: 38, totalGoals: 287, yellowCards: 14, redCards: 2, injuries: 5, registeredPlayers: 115, registeredPonies: 445, tournaments: 6 },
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
  { id: 'FINE-2026-004', playerName: 'Pedro Gonzalez', club: 'Abu Dhabi Polo Club', offence: 'Excessive use of whip (Rule 8.d)', fineAmount: 2500, status: 'PAID', dateIssued: '2026-02-01', datePaid: '2026-02-05', matchReference: 'Abu Dhabi Challenge Cup F' },
  { id: 'FINE-2026-005', playerName: 'Omar Al Rashid', club: 'Desert Palm Polo Club', offence: 'Verbal abuse of umpire (Rule 12.a)', fineAmount: 5000, status: 'UNPAID', dateIssued: '2026-02-08', matchReference: 'Spring Cup SF-2' },
  { id: 'FINE-2026-006', playerName: 'Sebastian Torres', club: 'Al Habtoor Polo Resort & Club', offence: 'Pony welfare violation (Rule 2.h)', fineAmount: 4000, status: 'SUSPENDED', dateIssued: '2026-02-10', matchReference: 'UAE Open SF-1' },
  { id: 'FINE-2026-007', playerName: 'Rashid Al Maktoum', club: 'Jebel Ali Polo Club', offence: 'Failure to register pony (Rule 2.k)', fineAmount: 1000, status: 'PAID', dateIssued: '2026-02-12', datePaid: '2026-02-14', matchReference: 'N/A' },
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
  { name: 'Maria Gonzalez', email: 'maria@example.com', dob: '1995-02-25', club: 'Abu Dhabi Polo Club', role: 'Player' },
];
