import type { TeamTheme } from '../types/app';

export const THEMES: TeamTheme[] = [
  { id: 'hontzuriak', name: 'Hontzuriak', primary: '#080808', secondary: '#F4F1EA', accent: '#FF4D00' },
  { id: 'orange', name: 'Naranja', primary: '#f97316', secondary: '#ffffff', accent: '#fed7aa' },
  { id: 'blue',   name: 'Azul',   primary: '#1e40af', secondary: '#ffffff', accent: '#93c5fd' },
  { id: 'green',  name: 'Verde',  primary: '#16a34a', secondary: '#ffffff', accent: '#86efac' },
  { id: 'red',    name: 'Rojo',   primary: '#dc2626', secondary: '#ffffff', accent: '#fca5a5' },
];

export const DEFAULT_THEME = THEMES[0];
