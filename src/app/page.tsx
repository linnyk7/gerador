import HackerBackground from '@/components/hacker-background';
import KizaruGeradorPanel from '@/components/sensi-gen-panel';

export default function Home() {
  return (
    <>
      <HackerBackground />
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
        <div className="w-full max-w-4xl mx-auto">
          <header className="mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline text-primary tracking-wider">
              Kizaru Gerador
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Gere sua sensibilidade ideal para Android & iOS
            </p>
          </header>
          <KizaruGeradorPanel />
        </div>
      </main>
    </>
  );
}
