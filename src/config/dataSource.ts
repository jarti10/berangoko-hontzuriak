import { createApiRepositories, createSupabaseRepositories, mockRepositories } from '../repositories';
import type { AppRepositories } from '../repositories';

export type DataSource = 'mock' | 'api' | 'supabase';

export interface DataSourceEnv {
  VITE_DATA_SOURCE?: string;
  VITE_API_BASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
}

export function resolveDataSource(value?: string): DataSource {
  if (!value || value === 'mock') return 'mock';
  if (value === 'api' || value === 'supabase') return value;
  throw new Error(`Unsupported VITE_DATA_SOURCE="${value}". Expected "mock", "api" or "supabase".`);
}

export function createRepositoriesFromEnv(env: DataSourceEnv = import.meta.env as DataSourceEnv): AppRepositories {
  const dataSource = resolveDataSource(env.VITE_DATA_SOURCE);

  if (dataSource === 'mock') return mockRepositories;

  if (dataSource === 'api') {
    return createApiRepositories({ baseUrl: env.VITE_API_BASE_URL });
  }

  return createSupabaseRepositories({
    url: env.VITE_SUPABASE_URL,
    anonKey: env.VITE_SUPABASE_ANON_KEY,
  });
}
