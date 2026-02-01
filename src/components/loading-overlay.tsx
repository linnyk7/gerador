'use client';

import { Loader2 } from 'lucide-react';

type LoadingOverlayProps = {
  isLoading: boolean;
  text?: string;
};

export default function LoadingOverlay({ isLoading, text = 'Gerando sensi ideal...' }: LoadingOverlayProps) {
  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 animate-in fade-in-0 duration-300">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
        <p className="text-lg text-foreground">{text}</p>
      </div>
    </div>
  );
}
