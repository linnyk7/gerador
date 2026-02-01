'use client';

import AndroidPanel from '@/components/android-panel';
import IosPanel from '@/components/ios-panel';
import { cn } from '@/lib/utils';

type KizaruGeradorPanelProps = {
  platform: 'android' | 'ios';
};

export default function KizaruGeradorPanel({ platform }: KizaruGeradorPanelProps) {
  return (
    <div className="w-full">
      <div className={cn(platform === 'android' ? 'block' : 'hidden')}>
        <AndroidPanel />
      </div>
      <div className={cn(platform === 'ios' ? 'block' : 'hidden')}>
        <IosPanel />
      </div>
    </div>
  );
}
