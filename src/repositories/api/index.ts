import type { AppRepositories } from '../types';

export interface ApiRepositoriesConfig {
  baseUrl?: string;
}

export function createApiRepositories(_config: ApiRepositoriesConfig): AppRepositories {
  throw new Error('Data source "api" is not implemented yet. Use VITE_DATA_SOURCE=mock for local development.');
}
