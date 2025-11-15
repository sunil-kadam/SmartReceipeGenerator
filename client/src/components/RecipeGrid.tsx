import RecipeCard, { Recipe } from "./RecipeCard";

interface RecipeGridProps {
  recipes: Recipe[];
  onToggleSave?: (id: string) => void;
  onRecipeClick?: (id: string) => void;
}

export default function RecipeGrid({ recipes, onToggleSave, onRecipeClick }: RecipeGridProps) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-muted-foreground">No recipes found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onToggleSave={onToggleSave}
          onClick={onRecipeClick}
        />
      ))}
    </div>
  );
}
