'use client';
import Button from '@/components/Button';
import StarRating from '@/components/StarRating';
import { useState } from 'react';

const questions = [
  {
    id: 1,
    tag: 'professionalism',
    question: 'How professional was the service provider?',
  },
  {
    id: 2,
    tag: 'communication',
    question: 'How would you rate their communication skills?',
  },
  {
    id: 3,
    tag: 'empathy',
    question: 'How empathetic were they during the service?',
  },
  {
    id: 4,
    tag: 'serviceEffectiveness',
    question: 'How effective was the service they provided?',
  },
];

const RatingPage = () => {
  const [ratings, setRatings] = useState<{ [key: string]: number }>({
    professionalism: 0,
    communication: 0,
    empathy: 0,
    serviceEffectiveness: 0,
  });

  const handleRatingSelect = (tag: string, rating: number) => {
    setRatings((prevRatings) => ({
      ...prevRatings,
      [tag]: rating,
    }));
  };

  return (
    <div className="max-w-[720px] mx-auto px-6 py-14 flex flex-col gap-6">
      <h1 className="t-display">Rate the Service</h1>

      <div className="flex flex-col gap-4 lg:gap-0">
        {questions.map((q) => (
          <div
            key={q.id}
            className="flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-4 lg:border-b lg:border-gray-100 lg:py-3"
          >
            <h2 className="t-sub font-medium">
              {q.id}. {q.question}
            </h2>
            <StarRating
              onRatingSelect={(rating) => handleRatingSelect(q.tag, rating)}
            />
          </div>
        ))}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="block"
        className="lg:max-w-[320px]"
        onClick={() => console.log('Selected Ratings:', ratings)}
      >
        Submit Ratings
      </Button>
    </div>
  );
};

export default RatingPage;
