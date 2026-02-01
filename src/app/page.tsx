'use client';

import { useState } from 'react';
import HackerBackground from '@/components/hacker-background';
import KizaruPainel from '@/components/sensi-gen-panel';
import LoginPanel from '@/components/login-panel';
import AuthLoadingOverlay from '@/components/auth-loading-overlay';

type LoginData = {
  platform: 'android' | 'ios';
  deviceModel: string;
};


export default function Home() {
  const [loginData, setLoginData] = useState<LoginData | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const handleLogin = (data: LoginData) => {
    setIsAuthLoading(true);
    setTimeout(() => {
      setLoginData(data);
      setIsAuthLoading(false);
    }, 2500);
  };

  return (
    <>
      <AuthLoadingOverlay isLoading={isAuthLoading} />
      <HackerBackground />
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
        <div className="w-full max-w-md mx-auto">
          <header className="mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline tracking-wider text-stroke-glow-primary uppercase">
              KIZARU PAINEL
            </h1>
            {!loginData && (
              <p className="mt-2 text-lg text-muted-foreground">
                Acesso restrito. Por favor, faça o login.
              </p>
            )}
            {loginData && (
               <p className="mt-2 text-lg text-muted-foreground">
                Perfil para {loginData.deviceModel} ({loginData.platform === 'android' ? 'Android' : 'iOS'})
              </p>
            )}
          </header>
          
          <div className="w-full">
            {loginData ? (
              <div className="animate-in fade-in-0 zoom-in-95 duration-500">
                <KizaruPainel platform={loginData.platform} deviceModel={loginData.deviceModel} />
              </div>
            ) : (
              !isAuthLoading && <LoginPanel onLogin={handleLogin} />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
