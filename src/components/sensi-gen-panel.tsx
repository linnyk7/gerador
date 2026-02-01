'use client';

import { useState, ReactNode, useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateAndroidSettings, generateIosSettings } from '@/lib/sensi-generator';
import SensitivityCard from './sensitivity-card';
import { Separator } from './ui/separator';
import LoadingOverlay from './loading-overlay';
import { Progress } from './ui/progress';
import { Card } from '@/components/ui/card';
import { CheckCircle, Cpu, Info, MousePointer2, Move, RefreshCw, SlidersHorizontal, BarChart, Dna, Gauge, Scan, Smartphone } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';


type SensitivityLevel = 'low' | 'medium' | 'high';
type Settings = { [key: string]: string | number | boolean };
type KizaruPainelProps = {
  platform: 'android' | 'ios';
  deviceModel: string;
};
type Profile = {
  settings: Settings;
  level: SensitivityLevel;
}

const COOLDOWN_MINUTES = 3;
const COOLDOWN_MS = COOLDOWN_MINUTES * 60 * 1000;

const loadingSteps = [
  'Analisando dispositivo…',
  'Calibrando resposta…',
  'Validando perfil…',
];

const getProfileInfo = (level: SensitivityLevel) => {
  switch (level) {
    case 'low':
      return { name: 'PRECISION', stability: 'Alta estabilidade', progress: 90 };
    case 'medium':
      return { name: 'BALANCED', stability: 'Estabilidade balanceada', progress: 75 };
    case 'high':
      return { name: 'AGGRESSIVE', stability: 'Resposta agressiva', progress: 60 };
  }
};

const iconMapping: { [key: string]: React.ElementType } = {
  'DPI': Cpu,
  'Velocidade do cursor': MousePointer2,
  'Escala de animação': SlidersHorizontal,
  'Escaneamento Automático': Scan,
  'Pausar no Primeiro Item': Gauge,
  'Repetição de Movimento': RefreshCw,
  'Pressão Longa': Gauge,
  'Ciclos': RefreshCw,
  'Cursor Móvel': Move,
  'Velocidade do Cursor Móvel': MousePointer2,
  'Teclas do Mouse': Smartphone,
  'Sensibilidade do Rastreamento': Dna,
  'Tolerância do Movimento': BarChart,
}

export default function KizaruPainel({ platform, deviceModel }: KizaruPainelProps) {
  const [sensitivityLevel, setSensitivityLevel] = useState<SensitivityLevel>('medium');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const [nextGenerationTime, setNextGenerationTime] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState<string | null>(null);
  const [cooldownMessage, setCooldownMessage] = useState('Sistema pronto para nova calibração.');

  const { toast } = useToast();

  useEffect(() => {
    const storedTime = localStorage.getItem('nextGenerationTime');
    if (storedTime) {
      const time = parseInt(storedTime, 10);
      if (time > Date.now()) {
        setNextGenerationTime(time);
      }
    }
  }, []);

  useEffect(() => {
    if (!nextGenerationTime || nextGenerationTime <= Date.now()) {
      return;
    }

    setCooldownMessage('Sistema em recarga para estabilização do perfil.');

    const intervalId = setInterval(() => {
      const now = Date.now();
      const timeLeft = nextGenerationTime - now;

      if (timeLeft <= 0) {
        clearInterval(intervalId);
        setRemainingTime(null);
        setNextGenerationTime(null);
        localStorage.removeItem('nextGenerationTime');
        setCooldownMessage('Sistema pronto para nova calibração.');
      } else {
        const minutes = Math.floor(timeLeft / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        setRemainingTime(`${minutes}:${String(seconds).padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [nextGenerationTime]);

  const handleGenerate = () => {
    if (nextGenerationTime && nextGenerationTime > Date.now()) return;

    setIsLoading(true);
    setProfile(null);
    setLoadingStep(0);

    const stepDuration = 800; // 0.8s per step

    const runStep = (step: number) => {
      if (step >= loadingSteps.length) {
        try {
          const newSettings = platform === 'android'
            ? generateAndroidSettings(sensitivityLevel)
            : generateIosSettings(sensitivityLevel);
          
          if (newSettings && Object.keys(newSettings).length > 0) {
            setProfile({ settings: newSettings, level: sensitivityLevel });
            toast({
              title: 'Configuração otimizada com sucesso',
              description: 'Seu novo perfil de sensibilidade está ativo.',
            });
            const nextTime = Date.now() + COOLDOWN_MS;
            localStorage.setItem('nextGenerationTime', String(nextTime));
            setNextGenerationTime(nextTime);
          } else {
            throw new Error('A geração não retornou configurações válidas.');
          }
        } catch (error) {
          setProfile(null);
          toast({
            variant: 'destructive',
            title: 'Erro na Geração',
            description: error instanceof Error ? error.message : 'Tente novamente.',
          });
        } finally {
          setIsLoading(false);
        }
        return;
      }

      setLoadingStep(step);
      setTimeout(() => runStep(step + 1), stepDuration);
    };

    runStep(0);
  };

  const handleReset = () => {
    setProfile(null);
  }
  
  const GeneratorView = () => (
    <div className="space-y-8 rounded-lg bg-black/50 backdrop-blur-sm border border-primary/20 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className='flex-1'>
          <h3 className="text-lg font-medium text-foreground">Nível de Sensibilidade</h3>
          <p className="text-sm text-muted-foreground">Escolha o tipo de perfil desejado.</p>
        </div>
        <RadioGroup
          value={sensitivityLevel}
          onValueChange={(value: SensitivityLevel) => setSensitivityLevel(value)}
          className="flex gap-2 sm:gap-4 p-2 bg-background/50 rounded-lg border border-border"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="low" id="sensi-low" />
            <Label htmlFor="sensi-low">Baixa</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="medium" id="sensi-medium" />
            <Label htmlFor="sensi-medium">Média</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="high" id="sensi-high" />
            <Label htmlFor="sensi-high">Alta</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator className="bg-primary/20" />
      
      <div className="flex flex-col items-center text-center">
        <Button 
            onClick={handleGenerate} 
            disabled={isLoading || !!remainingTime} 
            className="w-full text-lg uppercase font-bold py-6 bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
        >
          {isLoading
            ? 'Aplicando...'
            : remainingTime
            ? `Aguarde ${remainingTime} para gerar novamente`
            : 'Aplicar Perfil'}
        </Button>
        <p className="text-xs text-muted-foreground mt-3 h-4">
            {!isLoading && cooldownMessage}
        </p>
      </div>
    </div>
  );

  const ResultView = () => {
    if (!profile) return null;
    const profileInfo = getProfileInfo(profile.level);

    return (
      <div className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
        <Card className="bg-black/50 backdrop-blur-sm border border-primary/40 shadow-lg shadow-primary/10 text-center p-6">
          <h2 className="text-2xl font-bold uppercase text-primary">KIZARU • {profileInfo.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <p className="text-sm font-medium text-green-400">Perfil validado para Free Fire</p>
          </div>
        </Card>

        <Alert className="bg-black/50 backdrop-blur-sm border-primary/40 text-foreground">
            <Info className="h-4 w-4 text-primary" />
            <AlertDescription>
                Após gerar a sensibilidade, aplique todas as configurações em seu telefone e abra o jogo para ativar o perfil.
            </AlertDescription>
        </Alert>

        <Card className="bg-black/50 backdrop-blur-sm border border-primary/40 shadow-lg shadow-primary/10 p-6">
          <Label className="text-muted-foreground">{profileInfo.stability}</Label>
          <Progress value={profileInfo.progress} className="mt-2 h-2" />
        </Card>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(profile.settings).map(([key, value]) => {
            const displayValue = typeof value === 'boolean' ? (value ? 'Ativado' : 'Desativado') : String(value);
            return (
              <SensitivityCard 
                key={key} 
                title={key} 
                value={displayValue}
                icon={iconMapping[key]}
              />
            )
          })}
        </div>
        
        <div className="text-center pt-4">
          <h3 className="text-xl font-bold text-foreground">Perfil ativo com sucesso</h3>
        </div>

        <Button onClick={handleReset} variant="outline" className="w-full text-lg py-6">
          Gerar Novo Perfil
        </Button>
      </div>
    );
  };


  return (
    <>
      <LoadingOverlay isLoading={isLoading} text={loadingSteps[loadingStep]} />
      {profile ? <ResultView /> : <GeneratorView />}
    </>
  );
}
