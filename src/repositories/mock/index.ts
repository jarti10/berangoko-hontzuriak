import { mockAttendanceRepository } from '../attendanceRepository';
import { mockEventRepository } from '../eventRepository';
import { mockTeamRepository } from '../teamRepository';
import { mockUserRepository } from '../userRepository';
import { mockWallRepository } from '../wallRepository';
import type { AppRepositories } from '../types';

export const mockRepositories: AppRepositories = {
  users: mockUserRepository,
  teams: mockTeamRepository,
  events: mockEventRepository,
  attendance: mockAttendanceRepository,
  wall: mockWallRepository,
};
