import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import PhotoUpload from "./PhotoUpload";
import IngredientInput from "./IngredientInput";
import DietaryPreferences, { DietaryPreference } from "./DietaryPreferences";
import { Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_ingredient_spread_banner_e2180bd7.png";

interface HeroProps {
  ingredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
  dietary: DietaryPreference[];
  onDietaryChange: (dietary: DietaryPreference[]) => void;
  onGenerateRecipes: () => void;
}

export default function Hero({
  ingredients,
  onIngredientsChange,
  dietary,
  onDietaryChange,
  onGenerateRecipes,
}: HeroProps) {
  const handlePhotoSelect = (file: File) => {
    console.log('Photo selected:', file);
  };

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="max-w-4xl w-full space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white">
              Turn Your Ingredients Into Delicious Meals
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
              Upload a photo or list your ingredients, and let AI create personalized recipes just for you
            </p>
            <p className="text-sm text-white/70">Join 50,000+ home cooks</p>
          </div>

          <Card className="bg-background/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardContent className="p-6">
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="text" data-testid="tab-text-input">Text Input</TabsTrigger>
                  <TabsTrigger value="photo" data-testid="tab-photo-input">Photo Upload</TabsTrigger>
                </TabsList>
                
                <TabsContent value="text" className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold mb-3 text-left">Your Ingredients</h3>
                    <IngredientInput
                      ingredients={ingredients}
                      onChange={onIngredientsChange}
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="photo" className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold mb-3 text-left">Upload Photo</h3>
                    <PhotoUpload onPhotoSelect={handlePhotoSelect} />
                  </div>
                </TabsContent>

                <div className="space-y-4 pt-4">
                  <div>
                    <h3 className="text-sm font-semibold mb-3 text-left">Dietary Preferences (Optional)</h3>
                    <DietaryPreferences selected={dietary} onChange={onDietaryChange} />
                  </div>

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={onGenerateRecipes}
                    disabled={ingredients.length === 0}
                    data-testid="button-generate-recipes"
                  >
                    <Sparkles className="h-5 w-5 mr-2" />
                    Generate Recipes
                  </Button>
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
