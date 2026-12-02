'use client';

import { parseAsString, useQueryState } from 'nuqs';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { OAuthProvider } from '@/lib/oauth-config';
import { OAuthButtons } from './oauth-buttons';

interface AuthCardProps {
  title: string;
  description: string;
  mode?: 'sign-in' | 'sign-up';
  providers: OAuthProvider[];
}

export default function AuthCard({ title, description, mode = 'sign-in', providers }: AuthCardProps) {
  const [callbackURL] = useQueryState('redirect', parseAsString.withDefault('/'));

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-light tracking-tight text-foreground font-be-vietnam-pro mb-3">{title}</h1>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{description}</p>
      </div>

      {/* Value props - only on sign up */}
      {mode === 'sign-up' && (
        <div className="flex items-center justify-center gap-3 mb-8">
          {['Free to start', 'No credit card', 'Cancel anytime'].map((label) => (
            <span key={label} className="text-[10px] text-muted-foreground bg-muted/40 px-2.5 py-1 rounded-full">
              {label}
            </span>
          ))}
        </div>
      )}

      {/* Auth Buttons */}
      <div className="space-y-3">
        <OAuthButtons providers={providers} callbackURL={callbackURL} />
      </div>

      {/* Pro upsell - on sign up */}
      {mode === 'sign-up' && (
        <div className="mt-6 p-3.5 rounded-xl border border-border/30 bg-muted/20 flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-primary/60 shrink-0" />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            <span className="text-foreground font-medium">Pro starts at $5/mo</span> for students. Unlimited research,
            all models, voice mode & more.
          </p>
        </div>
      )}

      {/* Switch Auth Mode */}
      <div className="mt-8 text-center">
        <span className="text-sm text-muted-foreground">
          {mode === 'sign-in' ? "Don't have an account? " : 'Already have an account? '}
        </span>
        <Link
          href={
            mode === 'sign-in'
              ? `/sign-up${callbackURL !== '/' ? `?redirect=${encodeURIComponent(callbackURL)}` : ''}`
              : `/sign-in${callbackURL !== '/' ? `?redirect=${encodeURIComponent(callbackURL)}` : ''}`
          }
          className="text-sm font-medium text-foreground hover:underline underline-offset-4 transition-colors"
        >
          {mode === 'sign-in' ? 'Sign up' : 'Sign in'}
        </Link>
      </div>

      {/* Legal */}
      <p className="mt-6 text-[11px] text-center text-muted-foreground leading-relaxed">
        By continuing, you agree to our{' '}
        <Link
          href="/terms"
          className="text-foreground/70 hover:text-foreground underline-offset-2 hover:underline transition-colors"
        >
          Terms
        </Link>{' '}
        and{' '}
        <Link
          href="/privacy-policy"
          className="text-foreground/70 hover:text-foreground underline-offset-2 hover:underline transition-colors"
        >
          Privacy Policy
        </Link>
      </p>
    </div>
  );
}
