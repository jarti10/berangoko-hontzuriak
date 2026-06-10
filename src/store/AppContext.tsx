import React, { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import { useRepositories } from '../providers';
import type {
  AbsenceReason,
  AppState,
  AttendanceStatus,
  Player,
  Role,
  TeamProfile,
  TeamTheme,
  WallPost,
} from '../types/app';

type Action =
  | { type: 'HYDRATE'; state: Partial<AppState> }
  | { type: 'LOGIN'; role: Role }
  | { type: 'LOGOUT' }
  | { type: 'SET_ROLE'; role: Role }
  | { type: 'SET_THEME'; theme: TeamTheme }
  | {
      type: 'SET_ATTENDANCE';
      eventId: string;
      status: AttendanceStatus;
      reason?: AbsenceReason;
      comment?: string;
    }
  | { type: 'ADD_POST'; post: WallPost }
  | { type: 'UPDATE_PLAYER'; updates: Partial<Player> };

const STORAGE_KEY = 'hontzapp_v2';

const FALLBACK_THEME: TeamTheme = {
  id: 'hontzuriak',
  name: 'Hontzuriak',
  primary: '#080808',
  secondary: '#F4F1EA',
  accent: '#FF4D00',
};

const FALLBACK_TEAM: TeamProfile = {
  id: 'team-local',
  name: 'Berangoko Hontzuriak',
  shortName: 'Hontzuriak',
  category: 'Senior masculino',
  season: '2025-26',
  motto: 'Defentsa, erritmoa eta taldea.',
  logoInitial: 'H',
};

const FALLBACK_PLAYER: Player = {
  id: 'p1',
  name: 'Jugador Hontzuriak',
  number: 7,
  position: 'guard',
  avatarInitials: 'JH',
};

type PersistedState = Pick<AppState, 'isLoggedIn' | 'role' | 'theme' | 'team' | 'attendances' | 'currentPlayerData'>;

function readStorage(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<PersistedState>) : {};
  } catch {
    return {};
  }
}

function buildInitial(): AppState {
  const p = readStorage();
  return {
    isLoggedIn: p.isLoggedIn ?? true,
    role: p.role ?? 'player',
    currentPlayerId: p.currentPlayerData?.id ?? FALLBACK_PLAYER.id,
    theme: p.theme ?? FALLBACK_THEME,
    team: p.team ?? FALLBACK_TEAM,
    attendances: p.attendances ?? {},
    wallPosts: [],
    currentPlayerData: p.currentPlayerData ?? FALLBACK_PLAYER,
  };
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.state };
    case 'LOGIN':
      return { ...state, isLoggedIn: true, role: action.role };
    case 'LOGOUT':
      return {
        ...state,
        isLoggedIn: false,
        role: 'player',
        attendances: {},
      };
    case 'SET_ROLE':
      return { ...state, role: action.role };
    case 'SET_THEME':
      return { ...state, theme: action.theme };
    case 'SET_ATTENDANCE':
      return {
        ...state,
        attendances: {
          ...state.attendances,
          [action.eventId]: {
            status: action.status,
            reason: action.reason,
            comment: action.comment,
          },
        },
      };
    case 'ADD_POST':
      return { ...state, wallPosts: [action.post, ...state.wallPosts] };
    case 'UPDATE_PLAYER':
      return { ...state, currentPlayerData: { ...state.currentPlayerData, ...action.updates } };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const repositories = useRepositories();
  const [state, baseDispatch] = useReducer(reducer, undefined, buildInitial);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const [currentUser, team, theme] = await Promise.all([
        repositories.users.getCurrentUser(),
        repositories.teams.getCurrentTeam(),
        repositories.teams.getTeamTheme(state.team.id),
      ]);
      const [attendances, wallPosts] = await Promise.all([
        repositories.attendance.getMyAttendanceResponses(currentUser.id, team.id),
        repositories.wall.getWallPosts(team.id),
      ]);

      if (cancelled) return;

      baseDispatch({
        type: 'HYDRATE',
        state: {
          role: currentUser.role,
          currentPlayerId: currentUser.id,
          currentPlayerData: currentUser.player,
          team,
          theme,
          attendances,
          wallPosts,
        },
      });
    }

    void hydrate();

    return () => {
      cancelled = true;
    };
  }, [repositories]);

  const dispatch = useCallback<React.Dispatch<Action>>(
    (action) => {
      if (action.type === 'SET_ROLE') {
        void repositories.users.setCurrentRole(action.role);
      }

      if (action.type === 'SET_ATTENDANCE') {
        void repositories.attendance.saveAttendanceResponse({
          eventId: action.eventId,
          userId: state.currentPlayerId,
          teamId: state.team.id,
          status: action.status,
          reason: action.reason,
          comment: action.comment,
        });
      }

      if (action.type === 'ADD_POST') {
        void repositories.wall.createWallPost(action.post);
      }

      if (action.type === 'UPDATE_PLAYER') {
        void repositories.users.updateCurrentUserProfile(action.updates);
      }

      baseDispatch(action);
    },
    [repositories, state.currentPlayerId, state.team.id],
  );

  useEffect(() => {
    const { wallPosts: _wallPosts, currentPlayerId: _currentPlayerId, ...toSave } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }, [state]);

  useEffect(() => {
    document.documentElement.style.setProperty('--team-primary', state.theme.primary);
    document.documentElement.style.setProperty('--team-secondary', state.theme.secondary);
    document.documentElement.style.setProperty('--team-accent', state.theme.accent);
    document.documentElement.style.setProperty('--team-gold', '#D8A83F');
  }, [state.theme]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
