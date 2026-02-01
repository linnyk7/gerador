'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AndroidPanel from '@/components/android-panel';
import IosPanel from '@/components/ios-panel';

export default function KizaruGeradorPanel() {
  return (
    <Tabs defaultValue="android" className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-lg p-1 h-auto">
        <TabsTrigger value="android" className="text-base py-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-md rounded-md">Android</TabsTrigger>
        <TabsTrigger value="ios" className="text-base py-2 data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-md rounded-md">iOS</TabsTrigger>
      </TabsList>
      <TabsContent value="android" className="mt-6">
        <AndroidPanel />
      </TabsContent>
      <TabsContent value="ios" className="mt-6">
        <IosPanel />
      </TabsContent>
    </Tabs>
  );
}
