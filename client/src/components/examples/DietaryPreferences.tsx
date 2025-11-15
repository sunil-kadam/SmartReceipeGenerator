import DietaryPreferences, { DietaryPreference } from '../DietaryPreferences';
import { useState } from 'react';

export default function DietaryPreferencesExample() {
  const [selected, setSelected] = useState<DietaryPreference[]>(['vegetarian']);

  return (
    <div className="p-4">
      <DietaryPreferences selected={selected} onChange={setSelected} />
    </div>
  );
}
