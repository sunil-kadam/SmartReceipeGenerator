import RecipeDetail, { RecipeDetailData } from '../RecipeDetail';
import pastaImage from '@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png';

export default function RecipeDetailExample() {
  const recipe: RecipeDetailData = {
    id: '1',
    title: 'Creamy Pasta Carbonara',
    image: pastaImage,
    cookTime: 25,
    difficulty: 'Medium',
    servings: 4,
    rating: 4.5,
    ingredients: [
      '400g spaghetti',
      '200g pancetta or bacon, diced',
      '4 large eggs',
      '100g Parmesan cheese, grated',
      '2 cloves garlic, minced',
      'Salt and black pepper to taste',
      'Fresh parsley for garnish'
    ],
    instructions: [
      'Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.',
      'While pasta cooks, fry the pancetta in a large skillet over medium heat until crispy, about 5-7 minutes. Add garlic and cook for 1 minute.',
      'In a bowl, whisk together eggs and Parmesan cheese. Season with black pepper.',
      'Reserve 1 cup of pasta water, then drain the pasta. Add hot pasta to the skillet with pancetta.',
      'Remove from heat and quickly stir in the egg mixture, tossing constantly. Add pasta water as needed to create a creamy sauce.',
      'Season with salt and pepper. Serve immediately, garnished with extra Parmesan and fresh parsley.'
    ],
    nutrition: {
      calories: 520,
      protein: 24,
      carbs: 62,
      fat: 18
    },
    dietary: ['vegetarian'],
    isSaved: false
  };

  return (
    <RecipeDetail 
      recipe={recipe}
      onBack={() => console.log('Back clicked')}
      onToggleSave={() => console.log('Toggle save')}
      onRatingChange={(rating) => console.log('Rating changed:', rating)}
    />
  );
}
