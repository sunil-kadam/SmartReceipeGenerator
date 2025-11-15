import IngredientInput from '../IngredientInput';
import { useState } from 'react';

export default function IngredientInputExample() {
  const [ingredients, setIngredients] = useState<string[]>(['Chicken', 'Tomatoes']);

  return (
    <div className="p-4 max-w-xl">
      <IngredientInput ingredients={ingredients} onChange={setIngredients} />
    </div>
  );
}
