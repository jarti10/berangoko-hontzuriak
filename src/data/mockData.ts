import type { Coach, Match, Player, TeamProfile, Training, WallPost } from '../types/app';

export const MOCK_TEAM: TeamProfile = {
  id: 'team-hontzuriak-senior-2025',
  name: 'Berangoko Hontzuriak',
  shortName: 'Hontzuriak',
  category: 'Senior masculino',
  season: '2025-26',
  motto: 'Defentsa, erritmoa eta taldea.',
  logoInitial: 'H',
};

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: 'Iker Arana', number: 7, position: 'guard', avatarInitials: 'IA', bio: 'Base del equipo desde 2021.', personalPhrase: 'Primero el equipo.', height: '183', age: 26, joinedYear: 2021 },
  { id: 'p2', name: 'Unai Elorza', number: 12, position: 'forward', avatarInitials: 'UE', personalPhrase: 'Correr y defender.', height: '196', age: 24, joinedYear: 2022 },
  { id: 'p3', name: 'Mikel Uriarte', number: 8, position: 'center', avatarInitials: 'MU', height: '204', age: 28, joinedYear: 2019 },
  { id: 'p4', name: 'Jon Artola', number: 5, position: 'guard', avatarInitials: 'JA', height: '179', age: 23, joinedYear: 2023 },
  { id: 'p5', name: 'Gorka Zubia', number: 14, position: 'forward', avatarInitials: 'GZ', height: '193', age: 27, joinedYear: 2020 },
  { id: 'p6', name: 'Aitor Begiristain', number: 3, position: 'guard', avatarInitials: 'AB', height: '181', age: 25, joinedYear: 2021 },
  { id: 'p7', name: 'Inigo Lazkano', number: 11, position: 'forward', avatarInitials: 'IL', height: '195', age: 29, joinedYear: 2018 },
  { id: 'p8', name: 'Andoni Etxeberria', number: 23, position: 'center', avatarInitials: 'AE', height: '206', age: 30, joinedYear: 2017 },
  { id: 'p9', name: 'Xabier Goikoetxea', number: 6, position: 'guard', avatarInitials: 'XG', height: '182', age: 22, joinedYear: 2024 },
  { id: 'p10', name: 'Oier Alkain', number: 9, position: 'forward', avatarInitials: 'OA', height: '191', age: 26, joinedYear: 2022 },
  { id: 'p11', name: 'Joseba Irigoyen', number: 1, position: 'guard', avatarInitials: 'JI', height: '177', age: 24, joinedYear: 2023 },
  { id: 'p12', name: 'Eneko Mugika', number: 15, position: 'forward', avatarInitials: 'EM', height: '192', age: 27, joinedYear: 2020 },
];

export const MOCK_COACH: Coach = {
  id: 'c1',
  name: 'Patxi Arrizabalaga',
  avatarInitials: 'PA',
};

export const MOCK_TRAININGS: Training[] = [
  { id: 't1', teamId: MOCK_TEAM.id, date: '2026-05-28T19:00:00', endDate: '2026-05-28T20:30:00', location: 'Pabellon Municipal Berangokua', isPast: true },
  { id: 't2', teamId: MOCK_TEAM.id, date: '2026-06-02T19:00:00', endDate: '2026-06-02T20:30:00', location: 'Pabellon Municipal Berangokua', notes: 'Repasamos zona 2-3 y salida de presion.', isPast: false },
  { id: 't3', teamId: MOCK_TEAM.id, date: '2026-06-04T19:00:00', endDate: '2026-06-04T20:30:00', location: 'Pabellon Municipal Berangokua', notes: 'Tiro tras bloqueo directo.', isPast: false },
  { id: 't4', teamId: MOCK_TEAM.id, date: '2026-06-09T19:00:00', endDate: '2026-06-09T20:30:00', location: 'Pabellon Municipal Berangokua', isPast: false },
  { id: 't5', teamId: MOCK_TEAM.id, date: '2026-06-11T19:00:00', endDate: '2026-06-11T20:30:00', location: 'Pabellon Municipal Berangokua', isPast: false },
];

export const MOCK_MATCHES: Match[] = [
  { id: 'm1', teamId: MOCK_TEAM.id, date: '2026-05-24T18:00:00', opponent: 'Sestao Basket', isHome: false, venue: 'Polideportivo Sestao', competition: 'Liga Bizkaia Basket', scoreHome: 72, scoreAway: 85, isPast: true },
  { id: 'm2', teamId: MOCK_TEAM.id, date: '2026-05-31T18:00:00', opponent: 'Mundaka Basket', isHome: true, venue: 'Pabellon Municipal Berangokua', competition: 'Liga Bizkaia Basket', scoreHome: 68, scoreAway: 75, isPast: true },
  { id: 'm3', teamId: MOCK_TEAM.id, date: '2026-06-07T18:00:00', opponent: 'Basauri Basket', isHome: true, venue: 'Pabellon Municipal Berangokua', competition: 'Liga Bizkaia Basket', externalUrl: 'https://bizkaiabasket.com/partido/mock-basauri', isPast: false },
  { id: 'm4', teamId: MOCK_TEAM.id, date: '2026-06-14T12:00:00', opponent: 'Getxo Basket', isHome: false, venue: 'Pabellon Ibarbarrieta', competition: 'Copa Bizkaia', externalUrl: 'https://bizkaiabasket.com/partido/mock-getxo', isPast: false },
];

export const MOCK_WALL_POSTS: WallPost[] = [
  {
    id: 'wp1',
    teamId: MOCK_TEAM.id,
    title: 'Plan de la semana',
    body: 'Entreno del martes: repasamos zona 2-3. Venid todos, es clave antes del partido del domingo.',
    authorId: 'c1',
    authorName: 'Patxi Arrizabalaga',
    authorInitials: 'PA',
    isCoach: true,
    timestamp: '2026-06-01T10:30:00',
    important: true,
    pinned: true,
  },
  {
    id: 'wp3',
    teamId: MOCK_TEAM.id,
    title: 'Material del jueves',
    body: 'Alguien puede traer conos adicionales? Los del pabellon estan rotos.',
    authorId: 'p1',
    authorName: 'Iker Arana',
    authorInitials: 'IA',
    isCoach: false,
    timestamp: '2026-06-01T18:45:00',
  },
  {
    id: 'wp4',
    teamId: MOCK_TEAM.id,
    title: 'Convocatoria Basauri',
    body: 'Recordatorio partido Basauri: quedamos en el pabellon el domingo a las 17:00h. Puntualidad.',
    authorId: 'c1',
    authorName: 'Patxi Arrizabalaga',
    authorInitials: 'PA',
    isCoach: true,
    timestamp: '2026-05-31T08:00:00',
    important: true,
  },
  {
    id: 'wp5',
    teamId: MOCK_TEAM.id,
    title: 'Video del ultimo partido',
    body: 'He revisado el video. Tenemos que hablar de la rotacion defensiva el martes.',
    authorId: 'p2',
    authorName: 'Unai Elorza',
    authorInitials: 'UE',
    isCoach: false,
    timestamp: '2026-05-30T21:30:00',
  },
  {
    id: 'wp2',
    teamId: MOCK_TEAM.id,
    title: 'Vamos equipo',
    body: 'Gran partido el domingo! Pena el resultado pero el equipo lo dio todo. Vamos Hontzuriak!',
    authorId: 'p5',
    authorName: 'Gorka Zubia',
    authorInitials: 'GZ',
    isCoach: false,
    timestamp: '2026-05-29T09:15:00',
  },
];
