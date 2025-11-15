import StarRating from '../StarRating';
import { useState } from 'react';

export default function StarRatingExample() {
  const [rating, setRating] = useState(4);

  return (
    <div className="p-4 space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Interactive</p>
        <StarRating rating={rating} onRatingChange={setRating} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Readonly</p>
        <StarRating rating={3.5} readonly />
      </div>
    </div>
  );
}
