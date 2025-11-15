import NutritionalInfo from '../NutritionalInfo';

export default function NutritionalInfoExample() {
  return (
    <div className="p-4 max-w-sm">
      <NutritionalInfo calories={450} protein={28} carbs={42} fat={18} />
    </div>
  );
}
