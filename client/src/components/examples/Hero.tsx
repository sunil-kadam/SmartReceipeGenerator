import Hero from '../Hero';
import { useState } from 'react';
import { DietaryPreference } from '../DietaryPreferences';

export default function HeroExample() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [dietary, setDietary] = useState<DietaryPreference[]>([]);

  return (
    <Hero
      ingredients={ingredients}
      onIngredientsChange={setIngredients}
      dietary={dietary}
      onDietaryChange={setDietary}
      onGenerateRecipes={() => console.log('Generate recipes')}
    />
  );
}
