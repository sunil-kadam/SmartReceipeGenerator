import RecipeCard, { Recipe } from '../RecipeCard';
import pastaImage from '@assets/generated_images/Pasta_carbonara_recipe_photo_4fb8dc78.png';

export default function RecipeCardExample() {
  const recipe: Recipe = {
    id: '1',
    title: 'Creamy Pasta Carbonara',
    image: pastaImage,
    cookTime: 25,
    difficulty: 'Medium',
    rating: 4.5,
    dietary: ['vegetarian'],
    isSaved: false
  };

  return (
    <div className="p-4 max-w-sm">
      <RecipeCard 
        recipe={recipe} 
        onToggleSave={(id) => console.log('Toggle save:', id)}
        onClick={(id) => console.log('Clicked recipe:', id)}
      />
    </div>
  );
}
