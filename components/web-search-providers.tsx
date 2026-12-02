'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { ConfiguredWebSearchProviders } from '@/lib/search/web-search-providers';

const WebSearchProvidersContext = createContext<ConfiguredWebSearchProviders | null>(null);

export function WebSearchProviders({
  providers,
  children,
}: {
  providers: ConfiguredWebSearchProviders;
  children: ReactNode;
}) {
  return <WebSearchProvidersContext.Provider value={providers}>{children}</WebSearchProvidersContext.Provider>;
}

export function useWebSearchProviders() {
  const providers = useContext(WebSearchProvidersContext);
  if (!providers) throw new Error('Web search providers are missing from the root layout');
  return providers;
}
