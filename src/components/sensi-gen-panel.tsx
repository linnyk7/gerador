'use client';
import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import AndroidPanel from '@/components/android-panel';
import IosPanel from '@/components/ios-panel';
import { cn } from '@/lib/utils';

export default function KizaruGeradorPanel() {
  const [activePanel, setActivePanel] = useState<'android' | 'ios'>('android');

  const handleSliderChange = (value: number[]) => {
    setActivePanel(value[0] === 0 ? 'android' : 'ios');
  };

  return (
    <div className="w-full">
      <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-lg p-4">
        <div className="flex justify-between items-center text-base font-medium mb-3 px-1">
          <span className={cn('transition-colors', activePanel === 'android' ? 'text-primary' : 'text-muted-foreground')}>Android</span>
          <span className={cn('transition-colors', activePanel === 'ios' ? 'text-primary' : 'text-muted-foreground')}>iOS</span>
        </div>
        <Slider
          defaultValue={[0]}
          max={1}
          step={1}
          onValueChange={handleSliderChange}
        />
      </div>

      <div className="mt-6">
        <div className={cn(activePanel === 'android' ? 'block' : 'hidden')}>
          <AndroidPanel />
        </div>
        <div className={cn(activePanel === 'ios' ? 'block' : 'hidden')}>
          <IosPanel />
        </div>
      </div>
    </div>
  );
}
