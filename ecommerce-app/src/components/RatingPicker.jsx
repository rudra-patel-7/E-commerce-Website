import { useState } from 'react';

// Five clickable stars. Hover shows a preview, click selects the rating.
function RatingPicker({ value, onChange }) {

  const [hovered, setHovered] = useState(0);

  const shown = hovered || value;

  return (
    <div
      className="rating-picker"
      role="radiogroup"
      aria-label="Your rating"
      onMouseLeave={() => setHovered(0)}
    >
      {[1, 2, 3, 4, 5].map(number => (
        <button
          key={number}
          type="button"
          role="radio"
          aria-checked={value === number}
          aria-label={`${number} star${number > 1 ? 's' : ''}`}
          className={number <= shown ? 'picker-star filled' : 'picker-star'}
          onMouseEnter={() => setHovered(number)}
          onClick={() => onChange(number)}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default RatingPicker;