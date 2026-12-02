import type { SearchProvider } from '@/lib/utils';

const webSearchKeys = {
  exa: 'EXA_API_KEY',
  firecrawl: 'FIRECRAWL_API_KEY',
  parallel: 'PARALLEL_API_KEY',
  tinyfish: 'TINYFISH_API_KEY',
} as const satisfies Record<SearchProvider, string>;

type WebSearchKey = (typeof webSearchKeys)[SearchProvider];
export type ConfiguredWebSearchProviders = readonly [SearchProvider, ...SearchProvider[]];

export function getConfiguredWebSearchProviders(
  env: Partial<Record<WebSearchKey, string>>,
): ConfiguredWebSearchProviders {
  const providers = (Object.keys(webSearchKeys) as SearchProvider[]).filter(
    (provider) => env[webSearchKeys[provider]]?.trim(),
  );
  const [defaultProvider, ...otherProviders] = providers;
  if (!defaultProvider) {
    throw new Error(`Configure at least one web search provider: ${Object.values(webSearchKeys).join(', ')}`);
  }
  return [defaultProvider, ...otherProviders];
}

export function resolveWebSearchProvider(
  preference: unknown,
  providers: ConfiguredWebSearchProviders,
): SearchProvider {
  return providers.find((provider) => provider === preference) ?? providers[0];
}
