import { Suspense } from 'react';
import AuthCard from '@/components/auth-card';
import { enabledOAuthProviders } from '@/lib/oauth-config';
import { connection } from 'next/server';

async function SignUpContent() {
  await connection();
  return (
    <AuthCard
      providers={enabledOAuthProviders}
      title="Create an account"
      description="Join 100K+ researchers using AI-powered search with real-time citations."
      mode="sign-up"
    />
  );
}

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpContent />
    </Suspense>
  );
}
