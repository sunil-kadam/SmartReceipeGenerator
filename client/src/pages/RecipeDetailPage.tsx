import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import RecipeDetail, { RecipeDetailData } from "@/components/RecipeDetail";
import Header from "@/components/Header";
import pastaImage from "@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png";
import saladImage from "@assets/generated_images/Chicken_salad_recipe_photo_316332e6.png";
import stirFryImage from "@assets/generated_images/Beef_stir_fry_photo_06b5d053.png";

export default function RecipeDetailPage() {
  const [, params] = useRoute("/recipe/:id");
  const [, setLocation] = useLocation();
  const [savedRecipes, setSavedRecipes] = useState<Set<string>>(new Set(["1"]));

  const recipesData: Record<string, RecipeDetailData> = {
    "1": {
      id: "1",
      title: "Creamy Pasta Carbonara",
      image: pastaImage,
      cookTime: 25,
      difficulty: "Medium",
      servings: 4,
      rating: 4.5,
      ingredients: [
        "400g spaghetti",
        "200g pancetta or bacon, diced",
        "4 large eggs",
        "100g Parmesan cheese, grated",
        "2 cloves garlic, minced",
        "Salt and black pepper to taste",
        "Fresh parsley for garnish",
      ],
      instructions: [
        "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
        "While pasta cooks, fry the pancetta in a large skillet over medium heat until crispy, about 5-7 minutes. Add garlic and cook for 1 minute.",
        "In a bowl, whisk together eggs and Parmesan cheese. Season with black pepper.",
        "Reserve 1 cup of pasta water, then drain the pasta. Add hot pasta to the skillet with pancetta.",
        "Remove from heat and quickly stir in the egg mixture, tossing constantly. Add pasta water as needed to create a creamy sauce.",
        "Season with salt and pepper. Serve immediately, garnished with extra Parmesan and fresh parsley.",
      ],
      nutrition: {
        calories: 520,
        protein: 24,
        carbs: 62,
        fat: 18,
      },
      dietary: ["vegetarian"],
      isSaved: savedRecipes.has("1"),
    },
    "2": {
      id: "2",
      title: "Grilled Chicken Salad",
      image: saladImage,
      cookTime: 20,
      difficulty: "Easy",
      servings: 2,
      rating: 4.8,
      ingredients: [
        "2 chicken breasts",
        "4 cups mixed salad greens",
        "1 cup cherry tomatoes, halved",
        "1 avocado, sliced",
        "1/4 cup balsamic vinegar",
        "2 tbsp olive oil",
        "Salt and pepper to taste",
      ],
      instructions: [
        "Season chicken breasts with salt and pepper.",
        "Grill chicken over medium-high heat for 6-7 minutes per side until cooked through.",
        "Let chicken rest for 5 minutes, then slice.",
        "Arrange salad greens on plates, top with tomatoes and avocado.",
        "Add sliced chicken on top.",
        "Drizzle with balsamic vinegar and olive oil. Serve immediately.",
      ],
      nutrition: {
        calories: 380,
        protein: 32,
        carbs: 18,
        fat: 22,
      },
      dietary: ["gluten-free"],
      isSaved: savedRecipes.has("2"),
    },
    "3": {
      id: "3",
      title: "Beef Stir Fry",
      image: stirFryImage,
      cookTime: 30,
      difficulty: "Medium",
      servings: 4,
      rating: 4.3,
      ingredients: [
        "500g beef sirloin, thinly sliced",
        "2 bell peppers, sliced",
        "1 cup broccoli florets",
        "2 carrots, julienned",
        "3 cloves garlic, minced",
        "3 tbsp soy sauce",
        "2 tbsp oyster sauce",
        "1 tbsp cornstarch",
        "2 tbsp vegetable oil",
      ],
      instructions: [
        "Mix beef with cornstarch and 1 tbsp soy sauce. Let marinate for 10 minutes.",
        "Heat oil in a wok or large skillet over high heat.",
        "Add beef and stir-fry for 2-3 minutes until browned. Remove and set aside.",
        "Add vegetables to the wok and stir-fry for 3-4 minutes.",
        "Return beef to the wok. Add remaining soy sauce, oyster sauce, and garlic.",
        "Stir-fry for 2 more minutes until everything is well combined and heated through. Serve hot over rice.",
      ],
      nutrition: {
        calories: 420,
        protein: 36,
        carbs: 24,
        fat: 20,
      },
      dietary: [],
      isSaved: savedRecipes.has("3"),
    },
  };

  const recipe = params?.id ? recipesData[params.id] : null;

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">Recipe not found</h2>
          <button
            onClick={() => setLocation("/")}
            className="text-primary hover:underline"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  const handleToggleSave = () => {
    const newSaved = new Set(savedRecipes);
    if (newSaved.has(recipe.id)) {
      newSaved.delete(recipe.id);
    } else {
      newSaved.add(recipe.id);
    }
    setSavedRecipes(newSaved);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <RecipeDetail
        recipe={{ ...recipe, isSaved: savedRecipes.has(recipe.id) }}
        onBack={() => setLocation("/")}
        onToggleSave={handleToggleSave}
        onRatingChange={(rating) => console.log("Rating changed:", rating)}
      />
    </div>
  );
}
