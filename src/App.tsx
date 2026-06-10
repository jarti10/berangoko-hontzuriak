import { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { RepositoryProvider } from './providers';
import { registerLocalNotificationClickHandler } from './services/localNotificationService';
import { AppProvider, useApp } from './store/AppContext';

import { LoginScreen }            from './screens/LoginScreen';
import { HomeScreen }             from './screens/HomeScreen';
import { TrainingDetailScreen }   from './screens/TrainingDetailScreen';
import { MatchDetailScreen }      from './screens/MatchDetailScreen';
import { CalendarScreen }         from './screens/CalendarScreen';
import { LockerRoomScreen }       from './screens/LockerRoomScreen';
import { CreatePostScreen }       from './screens/CreatePostScreen';
import { TeamScreen }             from './screens/TeamScreen';
import { TeamSettingsScreen }     from './screens/TeamSettingsScreen';
import { PlayerProfileScreen }    from './screens/PlayerProfileScreen';
import { EditPlayerProfileScreen} from './screens/EditPlayerProfileScreen';
import { CoachScreen }            from './screens/CoachScreen';
import { SettingsScreen }         from './screens/SettingsScreen';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function AppRoutes() {
  const { state } = useApp();
  const nav = useNavigate();

  useEffect(() => {
    let removeListener: (() => void) | undefined;

    void registerLocalNotificationClickHandler((path) => {
      nav(path);
    }).then((handle) => {
      removeListener = () => {
        void handle?.remove();
      };
    });

    return () => {
      removeListener?.();
    };
  }, [nav]);

  return (
    <Routes>
      <Route path="/login" element={state.isLoggedIn ? <Navigate to="/" replace /> : <LoginScreen />} />
      <Route path="/" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
      <Route path="/training/:id" element={<ProtectedRoute><TrainingDetailScreen /></ProtectedRoute>} />
      <Route path="/match/:id" element={<ProtectedRoute><MatchDetailScreen /></ProtectedRoute>} />
      <Route path="/calendar" element={<ProtectedRoute><CalendarScreen /></ProtectedRoute>} />
      <Route path="/locker-room" element={<ProtectedRoute><LockerRoomScreen /></ProtectedRoute>} />
      <Route path="/locker-room/create" element={<ProtectedRoute><CreatePostScreen /></ProtectedRoute>} />
      <Route path="/team" element={<ProtectedRoute><TeamScreen /></ProtectedRoute>} />
      <Route path="/team/settings" element={<ProtectedRoute><TeamSettingsScreen /></ProtectedRoute>} />
      <Route path="/player/:id" element={<ProtectedRoute><PlayerProfileScreen /></ProtectedRoute>} />
      <Route path="/player/current/edit" element={<ProtectedRoute><EditPlayerProfileScreen /></ProtectedRoute>} />
      <Route path="/coach" element={<ProtectedRoute><CoachScreen /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><SettingsScreen /></ProtectedRoute>} />
      <Route path="/settings" element={<Navigate to="/profile" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <HashRouter>
      <RepositoryProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
      </RepositoryProvider>
    </HashRouter>
  );
}
