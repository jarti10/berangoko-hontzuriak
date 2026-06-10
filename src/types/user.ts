export type Role = 'player' | 'coach';

export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'guard' | 'forward' | 'center';
  avatarInitials: string;
  bio?: string;
  personalPhrase?: string;
  height?: string;
  age?: number;
  joinedYear?: number;
}

export interface Coach {
  id: string;
  name: string;
  avatarInitials: string;
}

export interface CurrentUser {
  id: string;
  role: Role;
  player: Player;
}
