import { Suspense } from 'react';
import AuthCard from '@/components/auth-card';
import { enabledOAuthProviders } from '@/lib/oauth-config';
import { connection } from 'next/server';

async function SignInContent() {
  await connection();
  return (
    <AuthCard
      providers={enabledOAuthProviders}
      title="Welcome back"
      description="Sign in to access your research history and continue where you left off."
      mode="sign-in"
    />
  );
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInContent />
    </Suspense>
  );
}
