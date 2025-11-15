import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export interface Filters {
  cookTime: number[];
  difficulty: string[];
  dietary: string[];
}

interface FilterSidebarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onClear: () => void;
}

const difficultyOptions = ["Easy", "Medium", "Hard"];
const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto"];

export default function FilterSidebar({ filters, onChange, onClear }: FilterSidebarProps) {
  const toggleDifficulty = (difficulty: string) => {
    const newDifficulty = filters.difficulty.includes(difficulty)
      ? filters.difficulty.filter((d) => d !== difficulty)
      : [...filters.difficulty, difficulty];
    onChange({ ...filters, difficulty: newDifficulty });
  };

  const toggleDietary = (dietary: string) => {
    const newDietary = filters.dietary.includes(dietary)
      ? filters.dietary.filter((d) => d !== dietary)
      : [...filters.dietary, dietary];
    onChange({ ...filters, dietary: newDietary });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-lg">Filters</CardTitle>
        <Button variant="ghost" size="sm" onClick={onClear} data-testid="button-clear-filters">
          Clear all
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Cooking Time (max)</Label>
          <div className="space-y-2">
            <Slider
              value={filters.cookTime}
              onValueChange={(value) => onChange({ ...filters, cookTime: value })}
              max={120}
              step={5}
              className="w-full"
              data-testid="slider-cook-time"
            />
            <p className="text-sm text-muted-foreground">{filters.cookTime[0]} minutes</p>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Difficulty</Label>
          <div className="space-y-2">
            {difficultyOptions.map((difficulty) => (
              <div key={difficulty} className="flex items-center gap-2">
                <Checkbox
                  id={`difficulty-${difficulty}`}
                  checked={filters.difficulty.includes(difficulty)}
                  onCheckedChange={() => toggleDifficulty(difficulty)}
                  data-testid={`checkbox-difficulty-${difficulty.toLowerCase()}`}
                />
                <Label
                  htmlFor={`difficulty-${difficulty}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {difficulty}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Dietary Restrictions</Label>
          <div className="space-y-2">
            {dietaryOptions.map((dietary) => (
              <div key={dietary} className="flex items-center gap-2">
                <Checkbox
                  id={`dietary-${dietary}`}
                  checked={filters.dietary.includes(dietary)}
                  onCheckedChange={() => toggleDietary(dietary)}
                  data-testid={`checkbox-dietary-${dietary.toLowerCase()}`}
                />
                <Label
                  htmlFor={`dietary-${dietary}`}
                  className="text-sm font-normal cursor-pointer"
                >
                  {dietary}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
