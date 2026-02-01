import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";

type SensitivityCardProps = {
  title: string;
  value: string;
  min?: number;
  max?: number;
};

export default function SensitivityCard({ title, value, min, max }: SensitivityCardProps) {
  const numericValue = parseFloat(value);
  const isNumeric = !isNaN(numericValue) && Number.isFinite(numericValue);

  return (
    <Card className="bg-card/70 border-border/50 flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-base font-medium text-muted-foreground capitalize">{title.replace(/_/g, ' ')}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-primary break-words">{value}</p>
        {isNumeric && (min !== undefined) && (max !== undefined) && (
          <Slider
            value={[numericValue]}
            min={min}
            max={max}
            disabled
            className="mt-4"
          />
        )}
      </CardContent>
    </Card>
  );
}

SensitivityCard.Skeleton = function SensitivityCardSkeleton() {
  return (
    <Card className="bg-card/70 border-border/50">
      <CardHeader>
        <Skeleton className="h-5 w-2/3" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-1/3" />
         <Skeleton className="h-4 w-full mt-4" />
      </CardContent>
    </Card>
  )
}
