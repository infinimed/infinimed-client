import React from 'react';
import { Flex, Box, Text } from '@radix-ui/themes';
import { Label } from '@radix-ui/react-label';
import { dayToString } from '@/utils/datehandler';
import { format } from 'date-fns';
import Link from 'next/link';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type IAppointmentsProps = {};

type IAppointment = {
  id: number;
  service: string;
  date: Date;
  providerName: string;
  link: string;
};

const data: IAppointment[] = [
  {
    id: 1,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
  {
    id: 2,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
  {
    id: 3,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
  {
    id: 4,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
  {
    id: 5,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
  {
    id: 6,
    service: 'Phisiotherapy',
    date: new Date(),
    providerName: 'John Doe',
    link: '/issue',
  },
];

const Appointments: React.FC<IAppointmentsProps> = () => {
  return (
    <Box className="w-full flex flex-col gap-3 z-10">
      <Flex justify={'between'} align={'center'}>
        <Label className="t-title">Appointments</Label>{' '}
        <div className="ui-pill">Book New</div>
      </Flex>

      <Flex gapX={'2'}>
        {' '}
        <div className="ui-chip">Upcoming</div>
        <div className="ui-chip bg-[#ffffff] border-[1px] border-solid border-[#283b77] text-[#283b77]">
          Past
        </div>
      </Flex>
      <Flex direction={'column'} className="w-full gap-3 text-white">
        {data.map((service) => (
          <Box className="ui-card w-full p-3" key={service.id}>
            <Link href={service.link}>
              <Flex className="w-full h-fit items-center gap-3">
                <Flex
                  direction={'column'}
                  align={'center'}
                  className="border-primary border-[1.5px] w-14 h-14 justify-center rounded-xl shrink-0"
                >
                  <Text as="p" className="text-primary t-sub t-num">
                    {service.date.getDate()}
                  </Text>
                  <Text as="p" className="text-primary t-cap">
                    {dayToString[service.date.getDay() as number]}
                  </Text>
                </Flex>
                <Flex
                  align={'start'}
                  direction={'column'}
                  className="flex-1 min-w-0 justify-center gap-0.5"
                >
                  <Text
                    as="p"
                    className="t-cap t-num px-2 rounded-full bg-primary text-white"
                  >
                    {format(service.date, 'HH:mm')}
                  </Text>
                  <Text as="p" className="text-black t-sub">
                    {service.providerName}
                  </Text>
                  <Text as="p" className="text-black t-body">
                    {service.service}
                  </Text>
                </Flex>
              </Flex>
            </Link>
          </Box>
        ))}
      </Flex>
    </Box>
  );
};
export default Appointments;
