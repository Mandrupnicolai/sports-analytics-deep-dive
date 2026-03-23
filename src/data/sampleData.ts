export type TeamId = "AUR" | "BLA" | "CRI" | "DYN";

export type Team = {
  id: TeamId;
  name: string;
  primary: string;
  secondary: string;
};

export type Match = {
  round: number;
  team: TeamId;
  opponent: TeamId;
  points: number;
  xgFor: number;
  xgAgainst: number;
  shotsFor: number;
  shotsAgainst: number;
};

export type PlayerId = "p1" | "p2" | "p3" | "p4" | "p5" | "p6";

export type Player = {
  id: PlayerId;
  name: string;
  team: TeamId;
  position: "FW" | "MF" | "DF" | "GK";
  minutes: number;
  goals: number;
  assists: number;
  xg: number;
  xa: number;
  shots: number;
  pressures: number;
  progressivePasses: number;
  tackles: number;
};

export const TEAMS: Team[] = [
  { id: "AUR", name: "Aurora FC", primary: "#7c5cff", secondary: "#2dd4bf" },
  { id: "BLA", name: "Blaze United", primary: "#f59e0b", secondary: "#7c5cff" },
  { id: "CRI", name: "Crimson Town", primary: "#ef4444", secondary: "#f59e0b" },
  { id: "DYN", name: "Dynamos SC", primary: "#22c55e", secondary: "#2dd4bf" }
];

export const MATCHES: Match[] = [
  { round: 1, team: "AUR", opponent: "BLA", points: 3, xgFor: 1.9, xgAgainst: 0.8, shotsFor: 14, shotsAgainst: 9 },
  { round: 2, team: "AUR", opponent: "CRI", points: 1, xgFor: 1.2, xgAgainst: 1.3, shotsFor: 12, shotsAgainst: 11 },
  { round: 3, team: "AUR", opponent: "DYN", points: 3, xgFor: 2.1, xgAgainst: 0.9, shotsFor: 16, shotsAgainst: 8 },
  { round: 4, team: "AUR", opponent: "BLA", points: 0, xgFor: 0.9, xgAgainst: 1.7, shotsFor: 9, shotsAgainst: 15 },
  { round: 5, team: "AUR", opponent: "CRI", points: 3, xgFor: 1.6, xgAgainst: 1.0, shotsFor: 13, shotsAgainst: 10 },
  { round: 6, team: "AUR", opponent: "DYN", points: 1, xgFor: 1.4, xgAgainst: 1.4, shotsFor: 11, shotsAgainst: 12 },
  { round: 7, team: "AUR", opponent: "BLA", points: 3, xgFor: 2.0, xgAgainst: 1.0, shotsFor: 17, shotsAgainst: 10 },
  { round: 8, team: "AUR", opponent: "CRI", points: 1, xgFor: 1.1, xgAgainst: 1.1, shotsFor: 10, shotsAgainst: 10 },
  { round: 9, team: "AUR", opponent: "DYN", points: 3, xgFor: 1.8, xgAgainst: 0.7, shotsFor: 15, shotsAgainst: 7 },
  { round: 10, team: "AUR", opponent: "BLA", points: 1, xgFor: 1.3, xgAgainst: 1.2, shotsFor: 12, shotsAgainst: 12 },
  { round: 11, team: "AUR", opponent: "CRI", points: 3, xgFor: 2.2, xgAgainst: 1.0, shotsFor: 18, shotsAgainst: 9 },
  { round: 12, team: "AUR", opponent: "DYN", points: 0, xgFor: 0.8, xgAgainst: 1.6, shotsFor: 8, shotsAgainst: 14 },

  { round: 1, team: "BLA", opponent: "AUR", points: 0, xgFor: 0.8, xgAgainst: 1.9, shotsFor: 9, shotsAgainst: 14 },
  { round: 2, team: "BLA", opponent: "DYN", points: 3, xgFor: 1.7, xgAgainst: 0.9, shotsFor: 14, shotsAgainst: 10 },
  { round: 3, team: "BLA", opponent: "CRI", points: 1, xgFor: 1.2, xgAgainst: 1.2, shotsFor: 12, shotsAgainst: 12 },
  { round: 4, team: "BLA", opponent: "AUR", points: 3, xgFor: 1.7, xgAgainst: 0.9, shotsFor: 15, shotsAgainst: 9 },
  { round: 5, team: "BLA", opponent: "DYN", points: 1, xgFor: 1.1, xgAgainst: 1.1, shotsFor: 10, shotsAgainst: 11 },
  { round: 6, team: "BLA", opponent: "CRI", points: 3, xgFor: 2.0, xgAgainst: 1.0, shotsFor: 16, shotsAgainst: 10 },
  { round: 7, team: "BLA", opponent: "AUR", points: 0, xgFor: 1.0, xgAgainst: 2.0, shotsFor: 10, shotsAgainst: 17 },
  { round: 8, team: "BLA", opponent: "DYN", points: 1, xgFor: 1.4, xgAgainst: 1.5, shotsFor: 12, shotsAgainst: 13 },
  { round: 9, team: "BLA", opponent: "CRI", points: 0, xgFor: 0.9, xgAgainst: 1.8, shotsFor: 9, shotsAgainst: 15 },
  { round: 10, team: "BLA", opponent: "AUR", points: 1, xgFor: 1.2, xgAgainst: 1.3, shotsFor: 12, shotsAgainst: 12 },
  { round: 11, team: "BLA", opponent: "DYN", points: 3, xgFor: 1.9, xgAgainst: 0.8, shotsFor: 16, shotsAgainst: 9 },
  { round: 12, team: "BLA", opponent: "CRI", points: 1, xgFor: 1.3, xgAgainst: 1.3, shotsFor: 12, shotsAgainst: 12 },

  { round: 1, team: "CRI", opponent: "DYN", points: 1, xgFor: 1.0, xgAgainst: 1.0, shotsFor: 10, shotsAgainst: 10 },
  { round: 2, team: "CRI", opponent: "AUR", points: 1, xgFor: 1.3, xgAgainst: 1.2, shotsFor: 11, shotsAgainst: 12 },
  { round: 3, team: "CRI", opponent: "BLA", points: 1, xgFor: 1.2, xgAgainst: 1.2, shotsFor: 12, shotsAgainst: 12 },
  { round: 4, team: "CRI", opponent: "DYN", points: 3, xgFor: 1.8, xgAgainst: 1.0, shotsFor: 15, shotsAgainst: 10 },
  { round: 5, team: "CRI", opponent: "AUR", points: 0, xgFor: 1.0, xgAgainst: 1.6, shotsFor: 10, shotsAgainst: 13 },
  { round: 6, team: "CRI", opponent: "BLA", points: 0, xgFor: 1.0, xgAgainst: 2.0, shotsFor: 10, shotsAgainst: 16 },
  { round: 7, team: "CRI", opponent: "DYN", points: 0, xgFor: 0.7, xgAgainst: 1.6, shotsFor: 8, shotsAgainst: 14 },
  { round: 8, team: "CRI", opponent: "AUR", points: 1, xgFor: 1.1, xgAgainst: 1.1, shotsFor: 10, shotsAgainst: 10 },
  { round: 9, team: "CRI", opponent: "BLA", points: 3, xgFor: 1.8, xgAgainst: 0.9, shotsFor: 15, shotsAgainst: 9 },
  { round: 10, team: "CRI", opponent: "DYN", points: 1, xgFor: 1.4, xgAgainst: 1.4, shotsFor: 13, shotsAgainst: 13 },
  { round: 11, team: "CRI", opponent: "AUR", points: 0, xgFor: 1.0, xgAgainst: 2.2, shotsFor: 9, shotsAgainst: 18 },
  { round: 12, team: "CRI", opponent: "BLA", points: 1, xgFor: 1.3, xgAgainst: 1.3, shotsFor: 12, shotsAgainst: 12 },

  { round: 1, team: "DYN", opponent: "CRI", points: 1, xgFor: 1.0, xgAgainst: 1.0, shotsFor: 10, shotsAgainst: 10 },
  { round: 2, team: "DYN", opponent: "BLA", points: 0, xgFor: 0.9, xgAgainst: 1.7, shotsFor: 10, shotsAgainst: 14 },
  { round: 3, team: "DYN", opponent: "AUR", points: 0, xgFor: 0.9, xgAgainst: 2.1, shotsFor: 8, shotsAgainst: 16 },
  { round: 4, team: "DYN", opponent: "CRI", points: 0, xgFor: 1.0, xgAgainst: 1.8, shotsFor: 10, shotsAgainst: 15 },
  { round: 5, team: "DYN", opponent: "BLA", points: 1, xgFor: 1.1, xgAgainst: 1.1, shotsFor: 11, shotsAgainst: 10 },
  { round: 6, team: "DYN", opponent: "AUR", points: 1, xgFor: 1.4, xgAgainst: 1.4, shotsFor: 12, shotsAgainst: 11 },
  { round: 7, team: "DYN", opponent: "CRI", points: 3, xgFor: 1.6, xgAgainst: 0.7, shotsFor: 14, shotsAgainst: 8 },
  { round: 8, team: "DYN", opponent: "BLA", points: 1, xgFor: 1.5, xgAgainst: 1.4, shotsFor: 13, shotsAgainst: 12 },
  { round: 9, team: "DYN", opponent: "AUR", points: 0, xgFor: 0.7, xgAgainst: 1.8, shotsFor: 7, shotsAgainst: 15 },
  { round: 10, team: "DYN", opponent: "CRI", points: 1, xgFor: 1.4, xgAgainst: 1.4, shotsFor: 13, shotsAgainst: 13 },
  { round: 11, team: "DYN", opponent: "BLA", points: 0, xgFor: 0.8, xgAgainst: 1.9, shotsFor: 9, shotsAgainst: 16 },
  { round: 12, team: "DYN", opponent: "AUR", points: 3, xgFor: 1.6, xgAgainst: 0.8, shotsFor: 14, shotsAgainst: 8 }
];

export const PLAYERS: Player[] = [
  { id: "p1", name: "M. Larsen", team: "AUR", position: "FW", minutes: 920, goals: 8, assists: 3, xg: 6.9, xa: 2.4, shots: 38, pressures: 140, progressivePasses: 18, tackles: 7 },
  { id: "p2", name: "S. Okoye", team: "AUR", position: "MF", minutes: 980, goals: 2, assists: 6, xg: 2.1, xa: 4.9, shots: 16, pressures: 210, progressivePasses: 62, tackles: 22 },
  { id: "p3", name: "A. Herrera", team: "BLA", position: "FW", minutes: 900, goals: 7, assists: 2, xg: 7.4, xa: 1.6, shots: 41, pressures: 120, progressivePasses: 14, tackles: 6 },
  { id: "p4", name: "J. Novak", team: "BLA", position: "DF", minutes: 1040, goals: 1, assists: 1, xg: 0.8, xa: 0.9, shots: 7, pressures: 180, progressivePasses: 38, tackles: 34 },
  { id: "p5", name: "K. Silva", team: "CRI", position: "MF", minutes: 1005, goals: 4, assists: 4, xg: 3.2, xa: 3.1, shots: 22, pressures: 230, progressivePasses: 55, tackles: 28 },
  { id: "p6", name: "T. Mensah", team: "DYN", position: "FW", minutes: 875, goals: 6, assists: 3, xg: 5.6, xa: 2.2, shots: 33, pressures: 155, progressivePasses: 20, tackles: 9 }
];

