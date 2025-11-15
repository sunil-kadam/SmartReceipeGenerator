import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NutritionalInfoProps {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export default function NutritionalInfo({ calories, protein, carbs, fat }: NutritionalInfoProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Nutritional Information</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Calories</p>
            <p className="text-2xl font-semibold" data-testid="text-calories">{calories}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Protein</p>
            <p className="text-2xl font-semibold" data-testid="text-protein">{protein}g</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Carbs</p>
            <p className="text-2xl font-semibold" data-testid="text-carbs">{carbs}g</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Fat</p>
            <p className="text-2xl font-semibold" data-testid="text-fat">{fat}g</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
