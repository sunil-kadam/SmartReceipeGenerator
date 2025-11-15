import RecipeGrid from '../RecipeGrid';
import { Recipe } from '../RecipeCard';
import pastaImage from '@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png';
import saladImage from '@assets/generated_images/Chicken_salad_recipe_photo_316332e6.png';
import stirFryImage from '@assets/generated_images/Beef_stir_fry_photo_06b5d053.png';

export default function RecipeGridExample() {
  const recipes: Recipe[] = [
    {
      id: '1',
      title: 'Creamy Pasta Carbonara',
      image: pastaImage,
      cookTime: 25,
      difficulty: 'Medium',
      rating: 4.5,
      dietary: ['vegetarian'],
      isSaved: false
    },
    {
      id: '2',
      title: 'Grilled Chicken Salad',
      image: saladImage,
      cookTime: 20,
      difficulty: 'Easy',
      rating: 4.8,
      dietary: ['gluten-free'],
      isSaved: true
    },
    {
      id: '3',
      title: 'Beef Stir Fry',
      image: stirFryImage,
      cookTime: 30,
      difficulty: 'Medium',
      rating: 4.3,
      dietary: [],
      isSaved: false
    }
  ];

  return (
    <div className="p-4">
      <RecipeGrid 
        recipes={recipes}
        onToggleSave={(id) => console.log('Toggle save:', id)}
        onRecipeClick={(id) => console.log('Clicked recipe:', id)}
      />
    </div>
  );
}
