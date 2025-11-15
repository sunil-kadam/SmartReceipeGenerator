import { useState } from "react";
import Header from "@/components/Header";
import RecipeGrid from "@/components/RecipeGrid";
import { Recipe } from "@/components/RecipeCard";
import { useLocation } from "wouter";
import pastaImage from "@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png";
import saladImage from "@assets/generated_images/Chicken_salad_recipe_photo_316332e6.png";

export default function SavedRecipes() {
  const [, setLocation] = useLocation();
  const [savedRecipes, setSavedRecipes] = useState<Set<string>>(new Set(["1", "2"]));

  const allRecipes: Recipe[] = [
    {
      id: "1",
      title: "Creamy Pasta Carbonara",
      image: pastaImage,
      cookTime: 25,
      difficulty: "Medium",
      rating: 4.5,
      dietary: ["vegetarian"],
      isSaved: true,
    },
    {
      id: "2",
      title: "Grilled Chicken Salad",
      image: saladImage,
      cookTime: 20,
      difficulty: "Easy",
      rating: 4.8,
      dietary: ["gluten-free"],
      isSaved: true,
    },
  ];

  const handleToggleSave = (id: string) => {
    const newSaved = new Set(savedRecipes);
    if (newSaved.has(id)) {
      newSaved.delete(id);
    } else {
      newSaved.add(id);
    }
    setSavedRecipes(newSaved);
  };

  const displayedRecipes = allRecipes.filter((recipe) => savedRecipes.has(recipe.id));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold mb-2">
            Saved Recipes
          </h2>
          <p className="text-muted-foreground">
            Your favorite recipes, all in one place
          </p>
        </div>

        {displayedRecipes.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground mb-4">
              You haven't saved any recipes yet
            </p>
            <p className="text-sm text-muted-foreground">
              Start exploring and save your favorites!
            </p>
          </div>
        ) : (
          <RecipeGrid
            recipes={displayedRecipes}
            onToggleSave={handleToggleSave}
            onRecipeClick={(id) => setLocation(`/recipe/${id}`)}
          />
        )}
      </div>
    </div>
  );
}
