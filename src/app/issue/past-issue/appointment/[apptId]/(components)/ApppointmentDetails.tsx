'use client';
import Timeline from '@/components/Timeline';
import { IAppointmentDetails } from '@/interfaces/IAppointment';
import { getAppointment } from '@/services/getAppointment';
import { format } from 'date-fns';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Check, Clock, X, AlertCircle, LucideProps } from 'lucide-react';
import { IStatusOrder } from '../../../order/[orderId]/(components)/OrderDetails';

type DetailsProps = object;

export type Status =
  | 'Pending'
  | 'Fixed Provider and Time'
  | 'Service Provider Reached'
  | 'Patient Served'
  | 'Provider Declined'
  | 'Client Declined';

const mainStatuses = [
  'Pending',
  'Fixed Provider and Time',
  'Service Provider Reached',
];

const finalStatuses = [
  'Patient Served',
  'Provider Declined',
  'Client Declined',
];

export type IGetStatusInfo = (status: Status | IStatusOrder) => {
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >;
  color: string;
  bg: string;
};

const AppointmentDetails: React.FC<DetailsProps> = () => {
  const { apptId } = useParams();
  const [appointment, setAppointment] = useState<IAppointmentDetails>();

  useEffect(() => {
    getAppointment(apptId as string)
      .then((res) => res.json())
      .then((res) => {
        setAppointment(res);
      });
  }, [apptId]);

  const getStatusInfo = (status: Status) => {
    switch (status) {
      case 'Pending':
        return { icon: Clock, color: 'text-yellow-500', bg: 'bg-yellow-100' };
      case 'Fixed Provider and Time':
        return { icon: Check, color: 'text-blue-500', bg: 'bg-blue-100' };
      case 'Service Provider Reached':
        return { icon: Check, color: 'text-blue-500', bg: 'bg-blue-100' };
      case 'Patient Served':
        return { icon: Check, color: 'text-green-500', bg: 'bg-green-100' };
      case 'Provider Declined':
        return { icon: X, color: 'text-red-500', bg: 'bg-red-100' };
      case 'Client Declined':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
    }
  };

  function handleOrderMore() {}

  return (
    <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
      <div className="flex flex-col gap-4 min-w-0 rounded-[14px] border-[1.5px] border-[#283891] p-4 lg:flex-[3] lg:p-5">
        <h2 className="t-title">{appointment?.issue_id.service_id.name}</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2 lg:gap-x-8">
          <div className="flex flex-col gap-0.5">
            <p className="t-cap text-gray-700">Appointment Date</p>
            <p className="t-body t-num">
              {appointment?.time_frame &&
                new Date(
                  appointment?.time_frame.start_time as string,
                ).toLocaleDateString('en-GB')}
            </p>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="t-cap text-gray-700">Timeframe</p>
            <p className="t-body t-num">
              {appointment?.time_frame &&
                format(
                  new Date(appointment?.time_frame.start_time as string),
                  'hh:mm a',
                )}{' '}
              -{' '}
              {appointment?.time_frame &&
                format(
                  new Date(appointment?.time_frame.end_time as string),
                  'hh:mm a',
                )}
            </p>
          </div>
        </div>
        <hr className="border-gray-200" />
        <div className="flex flex-col gap-3">
          <p className="t-sub">Investigation documents</p>
          <div className="flex flex-wrap gap-2 lg:gap-3">
            {appointment?.issue_id.assets.map((asset) => (
              <Image
                key={asset}
                src={asset}
                height={50}
                width={50}
                alt="service-asset"
                className="ui-thumb lg:w-24 lg:h-24"
              />
            ))}
          </div>
        </div>
      </div>
      <aside className="flex flex-col gap-6 min-w-0 lg:flex-[2] lg:max-w-[360px]">
        <Timeline
          currentStatus={appointment?.status as Status}
          getStatusInfo={getStatusInfo as IGetStatusInfo}
          mainStatuses={mainStatuses}
          finalStatuses={finalStatuses}
        ></Timeline>
        {appointment?.status === 'Pending' && (
          <button
            type="button"
            onClick={handleOrderMore}
            className="ui-btn bg-red-900"
          >
            Cancel Order
          </button>
        )}
      </aside>
    </div>
  );
};
export default AppointmentDetails;
