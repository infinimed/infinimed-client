import TestBrowser from '@/components/TestBrowser';
import { Flex } from '@radix-ui/themes';
import React from 'react';

const page: React.FC = () => {
  return (
    <Flex
      className="w-full overflow-y-scroll lg:mt-3 no-scrollbar"
      direction={'column'}
      align={'center'}
    >
      <TestBrowser></TestBrowser>
    </Flex>
  );
};
export default page;
