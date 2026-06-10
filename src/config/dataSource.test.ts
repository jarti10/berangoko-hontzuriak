import { describe, expect, it } from 'vitest';
import { createRepositoriesFromEnv, resolveDataSource } from './dataSource';

describe('dataSource config', () => {
  it('uses mock by default', () => {
    expect(resolveDataSource(undefined)).toBe('mock');
    expect(resolveDataSource('mock')).toBe('mock');
  });

  it('creates mock repositories for VITE_DATA_SOURCE=mock', async () => {
    const repositories = createRepositoriesFromEnv({ VITE_DATA_SOURCE: 'mock' });
    await expect(repositories.teams.getCurrentTeam()).resolves.toMatchObject({ shortName: 'Hontzuriak' });
  });

  it('fails clearly for unsupported values', () => {
    expect(() => resolveDataSource('local-db')).toThrow('Unsupported VITE_DATA_SOURCE');
  });

  it('keeps future api source explicit but not implemented', () => {
    expect(() => createRepositoriesFromEnv({ VITE_DATA_SOURCE: 'api' })).toThrow('Data source "api" is not implemented yet');
  });
});
