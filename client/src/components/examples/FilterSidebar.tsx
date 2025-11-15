import FilterSidebar, { Filters } from '../FilterSidebar';
import { useState } from 'react';

export default function FilterSidebarExample() {
  const [filters, setFilters] = useState<Filters>({
    cookTime: [60],
    difficulty: ['Easy'],
    dietary: ['Vegetarian']
  });

  return (
    <div className="p-4 max-w-sm">
      <FilterSidebar 
        filters={filters} 
        onChange={setFilters}
        onClear={() => setFilters({ cookTime: [120], difficulty: [], dietary: [] })}
      />
    </div>
  );
}
