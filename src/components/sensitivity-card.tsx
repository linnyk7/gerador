import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import React from "react";

type SensitivityCardProps = {
  title: string;
  value: string;
  icon?: React.ElementType;
};

export default function SensitivityCard({ title, value, icon: Icon }: SensitivityCardProps) {

  return (
    <Card className="bg-black/50 backdrop-blur-sm border border-primary/40 shadow-lg shadow-primary/10 flex flex-col justify-start text-center">
      <CardHeader className="p-4">
        <div className="flex justify-center items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
            <CardTitle className="text-sm font-medium text-muted-foreground capitalize">{title.replace(/_/g, ' ')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-xl font-bold text-foreground break-words">{value}</p>
      </CardContent>
    </Card>
  );
}

SensitivityCard.Skeleton = function SensitivityCardSkeleton() {
  return (
    <Card className="bg-card/70 border-border/50">
      <CardHeader>
        <Skeleton className="h-5 w-2/3 mx-auto" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-1/3 mx-auto" />
      </CardContent>
    </Card>
  )
}
