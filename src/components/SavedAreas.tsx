'use client';
// import { useAppSelector } from '@/lib/hooks';
import { Box, Flex } from '@radix-ui/themes';
import React, { ReactNode } from 'react';

type SavedAreasProps = {
  children?: ReactNode;
};

const data: { _id: number; label: string; details: string }[] = [
  {
    _id: 1,
    label: 'Dhanmondi',
    details: 'H57/1, R12/A, Dhanmondi',
  },
  {
    _id: 2,
    label: 'Beribadh',
    details: 'H57/1, R12/A, Beribadh',
  },
];

const SavedAreas: React.FC<SavedAreasProps> = () => {
  const selected = 1;
  // const area = useAppSelector((state) => state.area);

  return (
    <div className="flex flex-col gap-3">
      <p className="t-title">Saved Areas</p>
      <Box className="w-full flex flex-col gap-3">
        {data.map((item) => (
          <Flex
            justify={'center'}
            width={'full'}
            direction={'column'}
            align={'start'}
            className={`${item._id === selected ? 'border-[#283b77]' : 'border-gray-400'} ui-card border-[1.5px] p-3 gap-0.5`}
            key={item._id}
          >
            <p className="t-sub">{item.label}</p>
            <p className="t-body t-muted">{item.details}</p>
          </Flex>
        ))}
      </Box>
    </div>
  );
};
export default SavedAreas;
