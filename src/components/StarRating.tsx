import { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface StarRatingProps {
  maxStars?: number;
  initialRating?: number;
  onRatingSelect?: (rating: number) => void;
  readOnly?: boolean;
}

const StarRating = ({
  maxStars = 5,
  initialRating = 0,
  onRatingSelect = () => {},
  readOnly = false,
}: StarRatingProps) => {
  const [currentRating, setCurrentRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (rating: number) => {
    if (!readOnly) {
      setCurrentRating(rating);
      onRatingSelect(rating);
    }
  };

  const handleMouseEnter = (rating: number) => {
    if (!readOnly) {
      setHoverRating(rating);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  return (
    <div className="flex items-center -ml-2 lg:ml-0">
      {Array.from({ length: maxStars }, (_, index) => {
        const starValue = index + 1;
        return (
          <button
            type="button"
            key={starValue}
            aria-label={`${starValue} stars`}
            className="w-12 h-12 flex items-center justify-center cursor-pointer"
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleMouseEnter(starValue)}
            onMouseLeave={handleMouseLeave}
          >
            <FaStar
              aria-hidden="true"
              className={`w-8 h-8 ${
                (hoverRating || currentRating) >= starValue
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;
