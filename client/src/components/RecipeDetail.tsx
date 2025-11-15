import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Heart, Share2, Clock, Flame, Users, ChevronLeft } from "lucide-react";
import StarRating from "./StarRating";
import NutritionalInfo from "./NutritionalInfo";
import { useState } from "react";

export interface RecipeDetailData {
  id: string;
  title: string;
  image: string;
  cookTime: number;
  difficulty: string;
  servings: number;
  rating: number;
  ingredients: string[];
  instructions: string[];
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  dietary: string[];
  isSaved?: boolean;
}

interface RecipeDetailProps {
  recipe: RecipeDetailData;
  onBack?: () => void;
  onToggleSave?: () => void;
  onRatingChange?: (rating: number) => void;
}

export default function RecipeDetail({ recipe, onBack, onToggleSave, onRatingChange }: RecipeDetailProps) {
  const [servings, setServings] = useState(recipe.servings);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [userRating, setUserRating] = useState(recipe.rating);

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  const adjustServings = (delta: number) => {
    const newServings = Math.max(1, servings + delta);
    setServings(newServings);
  };

  return (
    <div className="min-h-screen bg-background">
      {onBack && (
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={onBack} data-testid="button-back">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Recipes
          </Button>
        </div>
      )}

      <div className="relative h-[400px] w-full overflow-hidden">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4" data-testid="text-recipe-title">
              {recipe.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span data-testid="text-cook-time">{recipe.cookTime} min</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5" />
                <span data-testid="text-difficulty">{recipe.difficulty}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span data-testid="text-servings">{servings} servings</span>
              </div>
              {recipe.dietary.map((diet) => (
                <Badge key={diet} variant="secondary" className="bg-white/20 text-white border-white/30">
                  {diet}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/3 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
                <CardTitle className="text-lg">Ingredients</CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => adjustServings(-1)}
                    data-testid="button-decrease-servings"
                  >
                    -
                  </Button>
                  <span className="text-sm font-medium w-12 text-center">{servings}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => adjustServings(1)}
                    data-testid="button-increase-servings"
                  >
                    +
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Checkbox
                      id={`ingredient-${index}`}
                      checked={checkedIngredients.has(index)}
                      onCheckedChange={() => toggleIngredient(index)}
                      className="mt-0.5"
                      data-testid={`checkbox-ingredient-${index}`}
                    />
                    <label
                      htmlFor={`ingredient-${index}`}
                      className={`text-sm cursor-pointer ${
                        checkedIngredients.has(index) ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {ingredient}
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>

            <NutritionalInfo {...recipe.nutrition} />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Rate This Recipe</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <StarRating 
                  rating={userRating} 
                  onRatingChange={(rating) => {
                    setUserRating(rating);
                    onRatingChange?.(rating);
                  }} 
                  size="lg"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onToggleSave}
                    data-testid="button-save-recipe"
                  >
                    <Heart className={`h-4 w-4 mr-2 ${recipe.isSaved ? 'fill-primary text-primary' : ''}`} />
                    {recipe.isSaved ? 'Saved' : 'Save'}
                  </Button>
                  <Button variant="outline" data-testid="button-share">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-2/3">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Instructions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {recipe.instructions.map((instruction, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <p className="text-base leading-relaxed pt-1" data-testid={`text-instruction-${index}`}>
                      {instruction}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
