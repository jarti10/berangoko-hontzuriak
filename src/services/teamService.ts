import type { Player } from '../types';

export function groupPlayersByPosition(players: Player[]) {
  return {
    guards: players.filter((player) => player.position === 'guard'),
    forwards: players.filter((player) => player.position === 'forward'),
    centers: players.filter((player) => player.position === 'center'),
  };
}
