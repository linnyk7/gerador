'use client';

import { useState } from 'react';
import HackerBackground from '@/components/hacker-background';
import KizaruGeradorPanel from '@/components/sensi-gen-panel';
import LoginPanel from '@/components/login-panel';

export default function Home() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [platform, setPlatform] = useState<'android' | 'ios' | null>(null);

  const handleLogin = (selectedPlatform: 'android' | 'ios') => {
    setPlatform(selectedPlatform);
    setLoggedIn(true);
  };

  return (
    <>
      <HackerBackground />
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
        <div className="w-full max-w-md mx-auto">
          <header className="mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline tracking-wider text-stroke-glow-primary uppercase">
              Kizaru Gerador
            </h1>
            {!loggedIn && (
              <p className="mt-2 text-lg text-muted-foreground">
                Acesse o painel para gerar sua sensibilidade
              </p>
            )}
            {loggedIn && (
               <p className="mt-2 text-lg text-muted-foreground">
                Gere sua sensibilidade ideal para {platform === 'android' ? 'Android' : 'iOS'}
              </p>
            )}
          </header>
          
          {loggedIn && platform ? (
            <KizaruGeradorPanel platform={platform} />
          ) : (
            <LoginPanel onLogin={handleLogin} />
          )}
        </div>
      </main>
    </>
  );
}
