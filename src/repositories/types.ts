import type { AttendanceRepository } from './attendanceRepository';
import type { EventRepository } from './eventRepository';
import type { TeamRepository } from './teamRepository';
import type { UserRepository } from './userRepository';
import type { WallRepository } from './wallRepository';

export interface AppRepositories {
  users: UserRepository;
  teams: TeamRepository;
  events: EventRepository;
  attendance: AttendanceRepository;
  wall: WallRepository;
}
