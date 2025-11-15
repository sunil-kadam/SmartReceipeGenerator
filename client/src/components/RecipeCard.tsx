import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Flame, Heart } from "lucide-react";
import StarRating from "./StarRating";
import type { DietaryPreference } from "./DietaryPreferences";

export interface Recipe {
  id: string;
  title: string;
  image: string;
  cookTime: number;
  difficulty: "Easy" | "Medium" | "Hard";
  rating: number;
  dietary: DietaryPreference[];
  isSaved?: boolean;
}

interface RecipeCardProps {
  recipe: Recipe;
  onToggleSave?: (id: string) => void;
  onClick?: (id: string) => void;
}

export default function RecipeCard({ recipe, onToggleSave, onClick }: RecipeCardProps) {
  const difficultyColor = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  return (
    <Card 
      className="overflow-hidden hover-elevate cursor-pointer group"
      onClick={() => onClick?.(recipe.id)}
      data-testid={`card-recipe-${recipe.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave?.(recipe.id);
          }}
          data-testid={`button-save-${recipe.id}`}
        >
          <Heart
            className={`h-4 w-4 ${recipe.isSaved ? 'fill-primary text-primary' : ''}`}
          />
        </Button>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-serif text-xl font-semibold text-white mb-2" data-testid={`text-title-${recipe.id}`}>
            {recipe.title}
          </h3>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span data-testid={`text-time-${recipe.id}`}>{recipe.cookTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Flame className="h-4 w-4" />
              <Badge 
                variant="secondary" 
                className={`text-xs ${difficultyColor[recipe.difficulty]}`}
                data-testid={`badge-difficulty-${recipe.id}`}
              >
                {recipe.difficulty}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <StarRating rating={recipe.rating} readonly size="sm" />
          {recipe.dietary.length > 0 && (
            <div className="flex gap-1.5">
              {recipe.dietary.slice(0, 2).map((diet) => (
                <Badge key={diet} variant="outline" className="text-xs">
                  {diet}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
