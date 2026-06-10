import React, { createContext, useContext, useMemo } from 'react';
import { createRepositoriesFromEnv } from '../config/dataSource';
import type { AppRepositories } from '../repositories';

const RepositoryContext = createContext<AppRepositories | null>(null);

interface Props {
  repositories?: AppRepositories;
  children: React.ReactNode;
}

export function RepositoryProvider({ repositories, children }: Props) {
  const value = useMemo(() => repositories ?? createRepositoriesFromEnv(), [repositories]);
  return <RepositoryContext.Provider value={value}>{children}</RepositoryContext.Provider>;
}

export function useRepositories() {
  const repositories = useContext(RepositoryContext);
  if (!repositories) throw new Error('useRepositories must be used within RepositoryProvider');
  return repositories;
}
