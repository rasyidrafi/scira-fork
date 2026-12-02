import dynamic from 'next/dynamic';
import React from 'react';
import { connection } from 'next/server';
import { enabledOAuthProviders } from '@/lib/oauth-config';

const ChatInterface = dynamic(() => import('@/components/chat-interface').then((m) => m.ChatInterface), {
  ssr: true,
  loading: () => <div style={{ minHeight: 240 }} />,
});

import { InstallPrompt } from '@/components/InstallPrompt';

const Home = async () => {
  await connection();
  return (
    <React.Fragment>
      <ChatInterface providers={enabledOAuthProviders} />
      <InstallPrompt />
    </React.Fragment>
  );
};

export default Home;
