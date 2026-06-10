import { describe, expect, it } from 'vitest';
import { mockRepositories } from './index';

describe('mockRepositories', () => {
  it('implements the app repository contract for local data', async () => {
    const user = await mockRepositories.users.getCurrentUser();
    const team = await mockRepositories.teams.getCurrentTeam();
    const events = await mockRepositories.events.getUpcomingEvents(team.id);
    const posts = await mockRepositories.wall.getWallPosts(team.id);

    expect(user.player.name).toBeTruthy();
    expect(team.id).toBeTruthy();
    expect(events.length).toBeGreaterThan(0);
    expect(posts.length).toBeGreaterThan(0);
  });

  it('saves attendance responses through the mock attendance repository', async () => {
    const team = await mockRepositories.teams.getCurrentTeam();
    const user = await mockRepositories.users.getCurrentUser();

    await mockRepositories.attendance.saveAttendanceResponse({
      eventId: 'event-test',
      userId: user.id,
      teamId: team.id,
      status: 'voy',
    });

    const responses = await mockRepositories.attendance.getMyAttendanceResponses(user.id, team.id);
    expect(responses['event-test']).toMatchObject({ status: 'voy' });
  });
});
