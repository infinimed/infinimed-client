'use client';
import { useAppSelector } from '@/lib/hooks';
import { Box, Flex } from '@radix-ui/themes';
import React, { ReactNode } from 'react';

type SelectAreaOrderProps = {
  children?: ReactNode;
};

// const data: IArea[] = [
//   {
//     _id: 1,
//     label: 'Dhanmondi',
//     details: 'H57/1, R12/A, Dhanmondi',
//   },
//   {
//     id: 2,
//     label: 'Beribadh',
//     details: 'H57/1, R12/A, Beribadh',
//   },
// ];

const SelectAreaOrder: React.FC<SelectAreaOrderProps> = () => {
  const selected = 1;
  const area = useAppSelector((state) => state.area);
  console.log(area);

  return (
    <div className="w-full flex flex-col gap-3">
      <p className="t-title">Select Area</p>
      <Box className="w-full">
        {/* {data.map((item) => (
          <Flex
            justify={'center'}
            width={'full'}
            direction={'column'}
            align={'start'}
            className={`${item.id === selected ? 'border-[#283b77]' : 'border-gray-400'} rounded-[14px] border-[1.5px] px-4 py-3.5`}
            key={item.id}
          >
            <p className="">{item.label}</p>
            <p className="">{item.details}</p>
          </Flex>
        ))} */}

        <Flex
          justify={'center'}
          width={'full'}
          direction={'column'}
          align={'start'}
          className={`${1 === selected ? 'border-[#283b77]' : 'border-gray-400'} rounded-[14px] border-[1.5px] px-4 py-3.5`}
          key={area._id}
        >
          <p className="t-sub">{area.area}</p>
          <p className="t-body t-muted">{area.detail}</p>
        </Flex>
      </Box>
    </div>
  );
};
export default SelectAreaOrder;
