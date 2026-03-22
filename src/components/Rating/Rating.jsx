import { useState } from 'react';
import './Rating.css';

const STAR_SIZE = {
  sm: 14,
  md: 18,
  lg: 24,
};

export default function Rating({
  rating = 0,
  count,
  size = 'md',
  showCount = false,
  interactive = false,
  onRate,
}) {
  const [hoverRating, setHoverRating] = useState(0);
  const starSize = STAR_SIZE[size] || STAR_SIZE.md;
  const displayRating = interactive && hoverRating ? hoverRating : rating;

  const handleClick = (starIndex) => {
    if (interactive && onRate) {
      onRate(starIndex);
    }
  };

  const handleMouseEnter = (starIndex) => {
    if (interactive) {
      setHoverRating(starIndex);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  const renderStar = (index) => {
    const fillPercent = Math.min(Math.max(displayRating - (index - 1), 0), 1) * 100;
    const isFull = fillPercent >= 100;
    const isHalf = fillPercent > 0 && fillPercent < 100;

    return (
      <span
        key={index}
        className={`rating-star ${interactive ? 'interactive' : ''} ${isFull ? 'full' : isHalf ? 'half' : 'empty'}`}
        onClick={() => handleClick(index)}
        onMouseEnter={() => handleMouseEnter(index)}
        style={{ width: starSize, height: starSize }}
        role={interactive ? 'button' : 'img'}
        aria-label={`Star ${index}`}
        aria-pressed={interactive ? index === Math.round(displayRating) : undefined}
      >
        <svg
          viewBox="0 0 24 24"
          width={starSize}
          height={starSize}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background star (outline) */}
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            fill={isFull ? '#f59e0b' : isHalf ? '#f59e0b' : 'none'}
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Half fill clip */}
          {isHalf && (
            <defs>
              <clipPath id={`half-clip-${index}`}>
                <rect x="0" y="0" width="50%" height="100%" />
              </clipPath>
            </defs>
          )}
          {isHalf && (
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill="#f59e0b"
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              clipPath={`url(#half-clip-${index})`}
            />
          )}
        </svg>
      </span>
    );
  };

  return (
    <div
      className={`rating-container rating-${size} ${interactive ? 'rating-interactive' : ''}`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map((index) => renderStar(index))}
      </div>
      {showCount && count !== undefined && (
        <span className="rating-count">({count.toLocaleString()})</span>
      )}
      {!showCount && count !== undefined && (
        <span className="rating-score">{displayRating.toFixed(1)}</span>
      )}
    </div>
  );
}
