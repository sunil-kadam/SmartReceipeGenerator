import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RecipeGrid from "@/components/RecipeGrid";
import FilterSidebar, { Filters } from "@/components/FilterSidebar";
import { Recipe } from "@/components/RecipeCard";
import { DietaryPreference } from "@/components/DietaryPreferences";
import { useLocation } from "wouter";
import pastaImage from "@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png";
import saladImage from "@assets/generated_images/Chicken_salad_recipe_photo_316332e6.png";
import stirFryImage from "@assets/generated_images/Beef_stir_fry_photo_06b5d053.png";
import pizzaImage from "@assets/generated_images/Margherita_pizza_recipe_photo_00cf33db.png";
import buddhaImage from "@assets/generated_images/Vegan_buddha_bowl_photo_ad7c7310.png";
import cakeImage from "@assets/generated_images/Chocolate_lava_cake_photo_ab418e03.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [dietary, setDietary] = useState<DietaryPreference[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [savedRecipes, setSavedRecipes] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Filters>({
    cookTime: [120],
    difficulty: [],
    dietary: [],
  });

  const allRecipes: Recipe[] = [
    {
      id: "1",
      title: "Creamy Pasta Carbonara",
      image: pastaImage,
      cookTime: 25,
      difficulty: "Medium",
      rating: 4.5,
      dietary: ["vegetarian"],
      isSaved: savedRecipes.has("1"),
    },
    {
      id: "2",
      title: "Grilled Chicken Salad",
      image: saladImage,
      cookTime: 20,
      difficulty: "Easy",
      rating: 4.8,
      dietary: ["gluten-free"],
      isSaved: savedRecipes.has("2"),
    },
    {
      id: "3",
      title: "Beef Stir Fry",
      image: stirFryImage,
      cookTime: 30,
      difficulty: "Medium",
      rating: 4.3,
      dietary: [],
      isSaved: savedRecipes.has("3"),
    },
    {
      id: "4",
      title: "Margherita Pizza",
      image: pizzaImage,
      cookTime: 45,
      difficulty: "Hard",
      rating: 4.7,
      dietary: ["vegetarian"],
      isSaved: savedRecipes.has("4"),
    },
    {
      id: "5",
      title: "Vegan Buddha Bowl",
      image: buddhaImage,
      cookTime: 35,
      difficulty: "Easy",
      rating: 4.6,
      dietary: ["vegan", "gluten-free"],
      isSaved: savedRecipes.has("5"),
    },
    {
      id: "6",
      title: "Chocolate Lava Cake",
      image: cakeImage,
      cookTime: 40,
      difficulty: "Hard",
      rating: 4.9,
      dietary: ["vegetarian"],
      isSaved: savedRecipes.has("6"),
    },
  ];

  const filteredRecipes = allRecipes.filter((recipe) => {
    if (recipe.cookTime > filters.cookTime[0]) return false;
    if (filters.difficulty.length > 0 && !filters.difficulty.includes(recipe.difficulty)) return false;
    if (filters.dietary.length > 0) {
      const hasMatchingDiet = filters.dietary.some((diet) =>
        recipe.dietary.some((recipeDiet) => 
          recipeDiet.toLowerCase() === diet.toLowerCase()
        )
      );
      if (!hasMatchingDiet) return false;
    }
    return true;
  });

  const handleGenerateRecipes = () => {
    console.log("Generating recipes with:", { ingredients, dietary });
    setShowResults(true);
  };

  const handleToggleSave = (id: string) => {
    const newSaved = new Set(savedRecipes);
    if (newSaved.has(id)) {
      newSaved.delete(id);
    } else {
      newSaved.add(id);
    }
    setSavedRecipes(newSaved);
  };

  const handleClearFilters = () => {
    setFilters({ cookTime: [120], difficulty: [], dietary: [] });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {!showResults ? (
        <Hero
          ingredients={ingredients}
          onIngredientsChange={setIngredients}
          dietary={dietary}
          onDietaryChange={setDietary}
          onGenerateRecipes={handleGenerateRecipes}
        />
      ) : (
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-semibold mb-2">
              Recipes for You
            </h2>
            <p className="text-muted-foreground">
              Found {filteredRecipes.length} delicious recipes based on your ingredients
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24">
                <FilterSidebar
                  filters={filters}
                  onChange={setFilters}
                  onClear={handleClearFilters}
                />
              </div>
            </aside>

            <main className="flex-1">
              <RecipeGrid
                recipes={filteredRecipes}
                onToggleSave={handleToggleSave}
                onRecipeClick={(id) => setLocation(`/recipe/${id}`)}
              />
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
