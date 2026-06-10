import type { AppRepositories } from '../types';

export interface SupabaseRepositoriesConfig {
  url?: string;
  anonKey?: string;
}

export function createSupabaseRepositories(_config: SupabaseRepositoriesConfig): AppRepositories {
  throw new Error('Data source "supabase" is not implemented yet. Use VITE_DATA_SOURCE=mock for local development.');
}
