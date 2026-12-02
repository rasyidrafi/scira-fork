// https://env.t3.gg/docs/nextjs#create-your-schema
import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';
import { getConfiguredWebSearchProviders } from '../lib/search/web-search-providers';

const optionalApiKey = z.string().trim().transform((key) => key || undefined).optional();

export const serverEnv = createEnv({
  server: {
    XAI_API_KEY: z.string().min(1),
    OPENAI_API_KEY: z.string().min(1),
    // ANTHROPIC_API_KEY: z.string().min(1),
    GROQ_API_KEY: z.string().min(1),
    GOOGLE_GENERATIVE_AI_API_KEY: z.string().min(1),
    DAYTONA_API_KEY: z.string().min(1),
    DATABASE_URL: z.string().min(1),
    BETTER_AUTH_SECRET: z.string().min(1),
    GOOGLE_CLIENT_ID: z.string().optional(),
    GOOGLE_CLIENT_SECRET: z.string().optional(),
    GITHUB_CLIENT_ID: z.string().optional(),
    GITHUB_CLIENT_SECRET: z.string().optional(),
    TWITTER_CLIENT_ID: z.string().optional(),
    TWITTER_CLIENT_SECRET: z.string().optional(),
    MICROSOFT_CLIENT_ID: z.string().optional(),
    MICROSOFT_CLIENT_SECRET: z.string().optional(),
    REDIS_URL: z.string().min(1),
    UPSTASH_REDIS_REST_URL: z.string().min(1),
    UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
    ELEVENLABS_API_KEY: z.string().min(1),
    TAVILY_API_KEY: optionalApiKey,
    EXA_API_KEY: optionalApiKey,
    VALYU_API_KEY: z.string().min(1),
    TMDB_API_KEY: z.string().min(1),
    YT_ENDPOINT: z.string().min(1),
    FIRECRAWL_API_KEY: optionalApiKey,
    TINYFISH_API_KEY: optionalApiKey,
    NOTTE_API_KEY: z.string().optional(),
    PARALLEL_API_KEY: optionalApiKey,
    OPENWEATHER_API_KEY: z.string().min(1),
    GOOGLE_MAPS_API_KEY: z.string().min(1),
    AMADEUS_API_KEY: z.string().min(1),
    AMADEUS_API_SECRET: z.string().min(1),
    CRON_SECRET: z.string().min(1),
    BLOB_READ_WRITE_TOKEN: z.string().min(1),
    SMITHERY_API_KEY: z.string().min(1),
    COINGECKO_API_KEY: z.string().min(1),
    SUPADATA_API_KEY: z.string().min(1),
    QSTASH_TOKEN: z.string().min(1),
    RESEND_API_KEY: z.string().min(1),
    SUPERMEMORY_API_KEY: z.string().min(1),
    SPOTIFY_CLIENT_ID: z.string().min(1),
    SPOTIFY_CLIENT_SECRET: z.string().min(1),
    MCP_CREDENTIALS_ENCRYPTION_KEY: z.string().min(1),
    MCP_OAUTH_CALLBACK_ORIGIN: z.string().url().optional(),
    ALLOWED_ORIGINS: z.string().optional().default('http://localhost:3000'),
    GITHUB_MCP_CLIENT_ID: z.string().optional(),
    GITHUB_MCP_CLIENT_SECRET: z.string().optional(),
    BOX_MCP_CLIENT_ID: z.string().optional(),
    BOX_MCP_CLIENT_SECRET: z.string().optional(),
    DROPBOX_MCP_CLIENT_ID: z.string().optional(),
    DROPBOX_MCP_CLIENT_SECRET: z.string().optional(),
    SLACK_MCP_CLIENT_ID: z.string().optional(),
    SLACK_MCP_CLIENT_SECRET: z.string().optional(),
    HUBSPOT_MCP_CLIENT_ID: z.string().optional(),
    HUBSPOT_MCP_CLIENT_SECRET: z.string().optional(),
    UPSTASH_BOX_API_KEY: z.string().optional(),
  },
  experimental__runtimeEnv: process.env,
});

export const configuredWebSearchProviders = getConfiguredWebSearchProviders(serverEnv);

const credentials = {
  google: [serverEnv.GOOGLE_CLIENT_ID, serverEnv.GOOGLE_CLIENT_SECRET],
  github: [serverEnv.GITHUB_CLIENT_ID, serverEnv.GITHUB_CLIENT_SECRET],
  twitter: [serverEnv.TWITTER_CLIENT_ID, serverEnv.TWITTER_CLIENT_SECRET],
  microsoft: [serverEnv.MICROSOFT_CLIENT_ID, serverEnv.MICROSOFT_CLIENT_SECRET],
} as const;

export type OAuthProvider = keyof typeof credentials;

type OAuthCredentials = { clientId: string; clientSecret: string; prompt?: 'select_account' };
export const socialProviders: Partial<Record<OAuthProvider, OAuthCredentials>> = {};
export const enabledOAuthProviders: OAuthProvider[] = [];

for (const provider of Object.keys(credentials) as OAuthProvider[]) {
  const [id, secret] = credentials[provider];
  const clientId = id?.trim();
  const clientSecret = secret?.trim();
  if (clientId && clientSecret) {
    socialProviders[provider] =
      provider === 'microsoft' ? { clientId, clientSecret, prompt: 'select_account' } : { clientId, clientSecret };
    enabledOAuthProviders.push(provider);
  }
}

if (enabledOAuthProviders.length === 0) {
  throw new Error(
    'OAuth requires at least one complete client ID and secret pair. Configure GOOGLE, GITHUB, TWITTER, or MICROSOFT _CLIENT_ID and _CLIENT_SECRET.',
  );
}
