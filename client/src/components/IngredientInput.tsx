import { X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface IngredientInputProps {
  ingredients: string[];
  onChange: (ingredients: string[]) => void;
}

const commonIngredients = [
  "Chicken", "Beef", "Tomatoes", "Onions", "Garlic", "Pasta", "Rice",
  "Cheese", "Eggs", "Milk", "Flour", "Butter", "Olive Oil", "Salt",
  "Pepper", "Basil", "Oregano", "Bell Peppers", "Carrots", "Broccoli"
];

export default function IngredientInput({ ingredients, onChange }: IngredientInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (value.length > 0) {
      const filtered = commonIngredients.filter(
        (ing) =>
          ing.toLowerCase().includes(value.toLowerCase()) &&
          !ingredients.includes(ing)
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const addIngredient = (ingredient: string) => {
    if (ingredient && !ingredients.includes(ingredient)) {
      onChange([...ingredients, ingredient]);
      setInputValue("");
      setSuggestions([]);
    }
  };

  const removeIngredient = (ingredient: string) => {
    onChange(ingredients.filter((i) => i !== ingredient));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      addIngredient(inputValue.trim());
    }
  };

  return (
    <div className="w-full space-y-3">
      <div className="relative">
        <Input
          placeholder="Type ingredients (e.g., chicken, tomatoes)..."
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          data-testid="input-ingredients"
        />
        {suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-popover-border rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => addIngredient(suggestion)}
                className="w-full text-left px-4 py-2 text-sm hover-elevate"
                data-testid={`suggestion-${suggestion.toLowerCase()}`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <Badge
              key={ingredient}
              variant="secondary"
              className="px-3 py-1.5"
              data-testid={`ingredient-${ingredient.toLowerCase()}`}
            >
              {ingredient}
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 ml-1.5 p-0 hover:bg-transparent"
                onClick={() => removeIngredient(ingredient)}
                data-testid={`remove-${ingredient.toLowerCase()}`}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
