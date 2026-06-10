export type EventKind = 'training' | 'match';

export interface Training {
  id: string;
  teamId: string;
  date: string;
  endDate: string;
  location: string;
  notes?: string;
  isPast: boolean;
}

export interface Match {
  id: string;
  teamId: string;
  date: string;
  opponent: string;
  isHome: boolean;
  venue?: string;
  competition: string;
  externalUrl?: string;
  scoreHome?: number;
  scoreAway?: number;
  isPast: boolean;
}

export type TeamEvent =
  | { kind: 'training'; event: Training; date: Date }
  | { kind: 'match'; event: Match; date: Date };
