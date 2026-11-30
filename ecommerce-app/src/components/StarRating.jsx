// Read-only stars, rounded to the nearest whole star.
function StarRating({ value }) {

  const filled = Math.round(value);

  return (
    <span className="stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(number => (
        <span
          key={number}
          className={number <= filled ? 'star filled' : 'star'}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export default StarRating;