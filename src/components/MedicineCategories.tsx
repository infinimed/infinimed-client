'use client';
import React, { ReactNode, useState } from 'react';

type MedicineCategoriesProps = {
  children?: ReactNode;
};

type IMedicineCategory = {
  id: number;
  value: string;
  label: string;
};
const MedicineCategories: React.FC<MedicineCategoriesProps> = () => {
  const [showMore, setShowMore] = useState<boolean>(false);
  const data: IMedicineCategory[] = [
    {
      id: 1,
      value: 'recommended',
      label: 'Recommended For You',
    },
    {
      id: 2,
      value: 'cardiac',
      label: 'Cardiac',
    },
    {
      id: 3,
      value: 'orthopaedic',
      label: 'Orthopaedic',
    },
    {
      id: 4,
      value: 'diabetic',
      label: 'Diabetic',
    },
    {
      id: 5,
      value: 'cardiac',
      label: 'Cardiac',
    },
    {
      id: 6,
      value: 'orthopaedic',
      label: 'Orthopaedic',
    },
    {
      id: 7,
      value: 'diabetic',
      label: 'Diabetic',
    },
  ];

  return (
    <div className="w-full flex flex-wrap items-center gap-2">
      {data.slice(0, showMore ? data.length : 3).map((category) => (
        <div
          key={category.id}
          className="ui-chip bg-[#283b77] text-white"
        >
          {category.label}
        </div>
      ))}
      <button
        type="button"
        className="ui-link px-2"
        onClick={() => {
          setShowMore((prev) => !prev);
        }}
      >
        {' '}
        Show {showMore ? 'less' : 'more'}
      </button>
    </div>
  );
};
export default MedicineCategories;
