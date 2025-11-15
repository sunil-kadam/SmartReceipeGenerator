import { Badge } from "@/components/ui/badge";
import { Leaf, Wheat, Milk, Beef } from "lucide-react";

export type DietaryPreference = 
  | "vegetarian" 
  | "vegan" 
  | "gluten-free" 
  | "dairy-free" 
  | "keto";

interface DietaryPreferencesProps {
  selected: DietaryPreference[];
  onChange: (preferences: DietaryPreference[]) => void;
}

const preferences: { value: DietaryPreference; label: string; icon: any }[] = [
  { value: "vegetarian", label: "Vegetarian", icon: Leaf },
  { value: "vegan", label: "Vegan", icon: Leaf },
  { value: "gluten-free", label: "Gluten-Free", icon: Wheat },
  { value: "dairy-free", label: "Dairy-Free", icon: Milk },
  { value: "keto", label: "Keto", icon: Beef },
];

export default function DietaryPreferences({ selected, onChange }: DietaryPreferencesProps) {
  const togglePreference = (pref: DietaryPreference) => {
    if (selected.includes(pref)) {
      onChange(selected.filter((p) => p !== pref));
    } else {
      onChange([...selected, pref]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {preferences.map(({ value, label, icon: Icon }) => {
        const isSelected = selected.includes(value);
        return (
          <button
            key={value}
            onClick={() => togglePreference(value)}
            data-testid={`dietary-${value}`}
            className={`toggle-elevate ${isSelected ? 'toggle-elevated' : ''}`}
          >
            <Badge
              variant={isSelected ? "default" : "secondary"}
              className="px-4 py-2 text-sm font-medium cursor-pointer no-default-hover-elevate no-default-active-elevate"
            >
              <Icon className="h-3.5 w-3.5 mr-1.5" />
              {label}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
