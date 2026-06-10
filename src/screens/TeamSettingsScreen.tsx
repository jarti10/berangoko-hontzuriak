import { AppShell } from '../components/AppShell';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

export function TeamSettingsScreen() {
  return (
    <AppShell title="Ajustes del equipo" showBack noNav>
      <div className="px-4 py-4 space-y-6">
        <section>
          <h2 className="font-semibold text-white mb-1">Color del equipo</h2>
          <p className="text-sm text-gray-400 mb-4">Elige los colores que identifican a Berangoko Hontzuriak.</p>
          <ThemeSwitcher />
          <p className="mt-3 text-xs text-gray-600">
            {/* TODO: en fase 2, sincronizar con Supabase para que todos los usuarios vean el mismo tema */}
            Los colores solo se guardan localmente en este dispositivo.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
