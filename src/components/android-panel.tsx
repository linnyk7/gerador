'use client';

import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateAndroidSettings } from '@/lib/sensi-generator';
import SensitivityCard from './sensitivity-card';
import { Separator } from '@/components/ui/separator';
import LoadingOverlay from './loading-overlay';

type AndroidSettings = {
  [key: string]: string | number;
};

const sliderConfig: { [key: string]: { min: number; max: number } } = {
  DPI: { min: 400, max: 900 },
  'Velocidade do cursor': { min: 1, max: 120 },
};

export default function AndroidPanel() {
  const [sensitivityLevel, setSensitivityLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [settings, setSettings] = useState<AndroidSettings | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Analisando dispositivo...');
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsLoading(true);
    setSettings(null);

    // ETAPA 1 – Análise
    setLoadingText('Analisando dispositivo…');
    const step1Duration = Math.random() * 200 + 600; // 0.6s to 0.8s

    setTimeout(() => {
      // ETAPA 2 – Calibração
      setLoadingText('Calibrando sensibilidade…');
      const step2Duration = Math.random() * 200 + 600; // 0.6s to 0.8s

      setTimeout(() => {
        // ETAPA 3 – Otimização
        setLoadingText('Otimizando resposta…');
        const step3Duration = Math.random() * 200 + 600; // 0.6s to 0.8s

        setTimeout(() => {
          try {
            const newSettings = generateAndroidSettings(sensitivityLevel);
            if (newSettings && Object.keys(newSettings).length > 0) {
              setSettings(newSettings as AndroidSettings);
              toast({
                title: 'Configuração otimizada com sucesso',
              });
            } else {
              throw new Error('A geração não retornou configurações válidas.');
            }
          } catch (error) {
            setSettings(null);
            toast({
              variant: 'destructive',
              title: 'Erro na Geração',
              description: error instanceof Error ? error.message : 'Tente novamente.',
            });
          } finally {
            setIsLoading(false);
          }
        }, step3Duration);
      }, step2Duration);
    }, step1Duration);
  };

  return (
    <>
      <LoadingOverlay isLoading={isLoading} text={loadingText} />
      <div className="space-y-8 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className='flex-1'>
            <h3 className="text-lg font-medium text-foreground">Nível de Sensibilidade</h3>
            <p className="text-sm text-muted-foreground">Escolha sua preferência para gerar as configurações.</p>
          </div>
          <RadioGroup
            value={sensitivityLevel}
            onValueChange={(value: 'low' | 'medium' | 'high') => setSensitivityLevel(value)}
            className="flex gap-2 sm:gap-4 p-2 bg-background/50 rounded-lg border border-border"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="low" id="android-low" />
              <Label htmlFor="android-low">Baixa</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="medium" id="android-medium" />
              <Label htmlFor="android-medium">Média</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="high" id="android-high" />
              <Label htmlFor="android-high">Alta</Label>
            </div>
          </RadioGroup>
        </div>

        <Separator className="bg-primary/20" />
        
        <Button onClick={handleGenerate} disabled={isLoading} className="w-full text-lg py-6 bg-primary hover:bg-primary/90 disabled:opacity-50">
          {isLoading ? 'Gerando...' : 'Gerar Sensi'}
        </Button>

        {settings && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
            {Object.entries(settings).map(([key, value]) => {
              const config = sliderConfig[key];
              return (
                <SensitivityCard 
                  key={key} 
                  title={key} 
                  value={String(value)}
                  min={config?.min}
                  max={config?.max}
                />
              )
            })}
          </div>
        )}
        {!settings && !isLoading && (
            <div className="text-center text-muted-foreground py-8">
              <p>Clique em "Gerar Sensi" para começar.</p>
            </div>
          )}
      </div>
    </>
  );
}
