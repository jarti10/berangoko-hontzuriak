import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { AppShell } from '../components/AppShell';
import { MatchCard, TrainingCard } from '../components/EventCard';
import { useUpcomingEvents } from '../hooks';
import { filterEventsByKind } from '../services';
import { useApp } from '../store/AppContext';

type Filter = 'all' | 'training' | 'match';

export function CalendarScreen() {
  const [filter, setFilter] = useState<Filter>('all');
  const { state } = useApp();
  const { events: allEvents } = useUpcomingEvents();
  const events = filterEventsByKind(allEvents, filter);

  return (
    <AppShell title="Calendario">
      <div className="space-y-4 px-4 py-4">
        <div className="grid grid-cols-3 gap-2 rounded-lg bg-[#111] p-1">
          {(['all', 'training', 'match'] as Filter[]).map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-md px-2 py-2 text-sm font-black ${filter === item ? 'bg-[var(--team-accent)] text-black' : 'text-gray-400'}`}
            >
              {item === 'all' ? 'Todo' : item === 'training' ? 'Entrenos' : 'Partidos'}
            </button>
          ))}
        </div>

        <section>
          <p className="mb-3 text-xs font-black uppercase tracking-wide text-gray-500">Proximas semanas</p>
          <div className="space-y-3">
            {events.map((event) => {
              const dayLabel = format(event.date, "EEEE d MMM", { locale: es });
              if (event.kind === 'training') {
                return (
                  <div key={event.event.id}>
                    <p className="mb-1 text-xs font-bold capitalize text-gray-500">{dayLabel}</p>
                    <TrainingCard training={event.event} attendance={state.attendances[event.event.id]?.status ?? 'sin_responder'} />
                  </div>
                );
              }
              return (
                <div key={event.event.id}>
                  <p className="mb-1 text-xs font-bold capitalize text-gray-500">{dayLabel}</p>
                  <MatchCard match={event.event} teamName={state.team.shortName} attendance={state.attendances[event.event.id]?.status ?? 'sin_responder'} />
                </div>
              );
            })}
          </div>
        </section>

        {events.length === 0 && (
          <p className="rounded-lg border border-white/10 bg-[#111] p-6 text-center text-sm text-gray-500">
            No hay eventos proximos para mostrar.
          </p>
        )}
      </div>
    </AppShell>
  );
}
