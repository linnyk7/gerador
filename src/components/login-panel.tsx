'use client';

import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type LoginPanelProps = {
  onLogin: (platform: 'android' | 'ios') => void;
};

const VALID_PASSWORD = '171';

export default function LoginPanel({ onLogin }: LoginPanelProps) {
  const [platform, setPlatform] = useState<'android' | 'ios' | ''>('');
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
        onLogin(platform as 'android' | 'ios');
      }
      setIsLoading(false);
    }, 500);
  };
  
  const isButtonDisabled = !platform || !password || isLoading;

  return (
    <Card className="bg-card/50 backdrop-blur-sm border border-primary/20 w-full">
      <CardHeader>
        <CardTitle className="text-center text-2xl text-foreground">Login</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-base text-muted-foreground">Plataforma</Label>
          <RadioGroup
            value={platform}
            onValueChange={(value: 'android' | 'ios') => setPlatform(value)}
            className="flex gap-4 p-2 bg-background/50 rounded-lg border border-border"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="android" id="android" />
              <Label htmlFor="android">Android</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="ios" id="ios" />
              <Label htmlFor="ios">iOS</Label>
            </div>
          </RadioGroup>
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
