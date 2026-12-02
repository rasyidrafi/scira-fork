'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { authClient, signIn } from '@/lib/auth-client';
import type { OAuthProvider } from '@/lib/oauth-config';
import { AuthIcons } from './oauth-provider-icons';

const providersById = {
  google: { label: 'Google', Icon: AuthIcons.Google },
  github: { label: 'GitHub', Icon: AuthIcons.Github },
  twitter: { label: 'X', Icon: AuthIcons.Twitter },
  microsoft: { label: 'Microsoft', Icon: AuthIcons.Microsoft },
};

interface OAuthButtonsProps {
  providers: OAuthProvider[];
  callbackURL: string;
}

export function OAuthButtons({ providers, callbackURL }: OAuthButtonsProps) {
  const [pending, setPending] = useState<OAuthProvider | null>(null);
  const [error, setError] = useState(false);
  const lastMethod = authClient.getLastUsedLoginMethod();

  async function continueWith(provider: OAuthProvider) {
    setPending(provider);
    setError(false);

    try {
      const result = await signIn.social({ provider, callbackURL });
      if (!result.error && result.data?.redirect) return;
    } catch {
      // Allow another attempt if the request fails.
    }
    setPending(null);
    setError(true);
  }

  return (
    <>
      {providers.map((provider) => {
        const { label, Icon } = providersById[provider];
        const isLastUsed = lastMethod === provider;

        return (
          <button
            key={provider}
            type="button"
            className={`relative flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border/60
              bg-background text-sm transition-colors hover:bg-muted/30 disabled:cursor-not-allowed disabled:opacity-50
              ${isLastUsed ? 'border-primary/20 ring-1 ring-primary/20' : ''}`}
            disabled={pending !== null}
            aria-busy={pending === provider}
            onClick={() => continueWith(provider)}
          >
            {pending === provider ? (
              <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <Icon className="size-4 shrink-0" aria-hidden="true" />
            )}
            <span className="font-medium text-foreground/80">Continue with {label}</span>
            {isLastUsed && (
              <span className="font-pixel text-[9px] uppercase tracking-wider text-primary/70">Last used</span>
            )}
          </button>
        );
      })}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          Unable to start sign-in. Try again.
        </p>
      )}
    </>
  );
}
