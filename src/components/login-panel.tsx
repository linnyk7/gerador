'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Smartphone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type LoginPanelProps = {
  onLogin: (data: { platform: 'android' | 'ios', deviceModel: string }) => void;
};

const VALID_PASSWORD = '171';

const IosIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
        <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
);


export default function LoginPanel({ onLogin }: LoginPanelProps) {
  const [platform, setPlatform] = useState<'android' | 'ios' | ''>('');
  const [deviceModel, setDeviceModel] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLoginClick = () => {
    if (password !== VALID_PASSWORD) {
      toast({
        variant: 'destructive',
        title: 'Acesso negado',
        description: 'A senha informada está incorreta.',
      });
      return;
    }

    setIsLoading(true);

    // Simulate a network request
    setTimeout(() => {
      if(platform) {
        onLogin({ platform: platform as 'android' | 'ios', deviceModel });
      }
      setIsLoading(false);
    }, 500);
  };
  
  const isButtonDisabled = !platform || !password || !deviceModel || isLoading;

  return (
    <Card className="bg-card/50 backdrop-blur-sm border border-primary/20 w-full">
      <CardHeader>
        <CardTitle className="text-center text-2xl text-foreground">ACESSO RESTRITO</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <Label className="text-base text-muted-foreground">Plataforma</Label>
            <div className="grid grid-cols-2 gap-4">
                <Card 
                    onClick={() => setPlatform('android')}
                    className={cn(
                        "cursor-pointer transition-all duration-300",
                        platform === 'android' 
                        ? 'border-primary text-primary shadow-lg shadow-primary/20' 
                        : 'border-border/50 text-muted-foreground opacity-70 hover:opacity-100'
                    )}
                >
                    <CardContent className="flex flex-col items-center justify-center p-4 gap-2">
                        <Smartphone className="h-8 w-8" />
                        <span className="font-semibold">Android</span>
                    </CardContent>
                </Card>
                <Card 
                    onClick={() => setPlatform('ios')}
                    className={cn(
                        "cursor-pointer transition-all duration-300",
                        platform === 'ios' 
                        ? 'border-primary text-primary shadow-lg shadow-primary/20' 
                        : 'border-border/50 text-muted-foreground opacity-70 hover:opacity-100'
                    )}
                >
                    <CardContent className="flex flex-col items-center justify-center p-4 gap-2">
                        <IosIcon className="h-8 w-8" />
                        <span className="font-semibold">iOS</span>
                    </CardContent>
                </Card>
            </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="deviceModel" className="text-base text-muted-foreground">Modelo do Dispositivo</Label>
          <Input
            id="deviceModel"
            type="text"
            value={deviceModel}
            onChange={(e) => setDeviceModel(e.target.value)}
            placeholder="Ex: iPhone 15, Samsung S24"
            className="text-center text-lg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password"  className="text-base text-muted-foreground">Senha</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                    setPassword(value);
                }
            }}
            inputMode="numeric"
            placeholder="Apenas números"
            className="text-center text-lg"
          />
        </div>

        <Button 
            onClick={handleLoginClick} 
            disabled={isButtonDisabled} 
            className="w-full text-lg py-6 bg-primary hover:bg-primary/90 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : null}
          Entrar
        </Button>
      </CardContent>
    </Card>
  );
}
