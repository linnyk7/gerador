'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import HackerBackground from './hacker-background';

type AuthLoadingOverlayProps = {
  isLoading: boolean;
};

const loadingTexts = [
  'Validando acesso…',
  'Verificando dispositivo…',
  'Carregando sistema…',
  'Aplicando protocolo KIZARU…',
];

export default function AuthLoadingOverlay({ isLoading }: AuthLoadingOverlayProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setCurrentTextIndex(0);
      return;
    }

    const intervalId = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % loadingTexts.length);
    }, 750);

    return () => clearInterval(intervalId);
  }, [isLoading]);
  
  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center animate-in fade-in-0 duration-500">
      <HackerBackground />
      <div className="relative z-10 flex flex-col items-center justify-center gap-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline tracking-wider text-stroke-glow-primary uppercase animate-pulse">
          KIZARU PAINEL
        </h1>
        <div className="flex flex-col items-center gap-4 mt-4">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />
          <p className="text-lg text-foreground transition-opacity duration-300 min-h-[28px]">
            {loadingTexts[currentTextIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}
