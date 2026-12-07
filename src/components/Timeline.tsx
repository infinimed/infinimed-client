/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
import {
  IGetStatusInfo,
  Status,
} from '@/app/issue/past-issue/appointment/[apptId]/(components)/ApppointmentDetails';
import {
  IGetOrderStatusInfo,
  IStatusOrder,
} from '@/app/issue/past-issue/order/[orderId]/(components)/OrderDetails';
// import { Icon, IconOptions } from 'leaflet';

import React from 'react';

type statusDetails = {
  [key: string]: string;
};

interface TimelineProps {
  currentStatus: Status | IStatusOrder;
  getStatusInfo: IGetStatusInfo | IGetOrderStatusInfo;
  mainStatuses: string[];
  finalStatuses: string[];
  statusDetails?: statusDetails;
}

const Timeline: React.FC<TimelineProps> = ({
  currentStatus,
  getStatusInfo,
  mainStatuses,
  finalStatuses,
  statusDetails,
}) => {
  const isActive = (status: Status) => {
    const allStatuses = [...mainStatuses, getFinalStatus()].filter(Boolean);
    const statusIndex = allStatuses.indexOf(status);
    const currentIndex = allStatuses.indexOf(currentStatus);
    return statusIndex <= currentIndex;
  };
  const getFinalStatus = () => {
    if (finalStatuses?.includes(currentStatus)) {
      return currentStatus;
    }
    return null;
  };

  const finalStatus = getFinalStatus();

  return (
    <div className="w-full flex flex-col">
      {mainStatuses?.map((status, index) => {
        const StatusIcon = getStatusInfo(
          status as Status | IStatusOrder,
        )?.icon;
        const active = isActive(status as Status);
        const isLast = index === mainStatuses.length - 1 && !finalStatus;

        return (
          <React.Fragment key={status}>
            <div className="flex items-start gap-3">
              <div
                className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center
                  ${active ? getStatusInfo(status as Status)?.bg : 'bg-gray-100'}`}
              >
                <StatusIcon
                  className={`w-5 h-5 
                    ${active ? getStatusInfo(status as Status)?.color : 'text-gray-400'}`}
                />
              </div>
              <div className="min-w-0">
                <h3
                  className={`leading-8 ${active ? 't-sub text-gray-900' : 't-body text-gray-500'}`}
                >
                  {status}
                </h3>
                <p className="t-sub t-num empty:hidden">
                  {statusDetails && (statusDetails[status as string] as string)}
                </p>
              </div>
            </div>
            {!isLast && (
              <div
                className={`w-0.5 h-7 my-1 ml-[15px] 
                    ${active ? 'bg-blue-500' : 'bg-gray-200'}`}
              />
            )}
          </React.Fragment>
        );
      })}

      {/* Single Final Status */}
      {finalStatus && (
        <div className="flex items-start gap-3">
          <div
            className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center
                ${getStatusInfo(finalStatus as Status)?.bg}`}
          >
            {React.createElement(getStatusInfo(finalStatus as Status)?.icon!, {
              className: `w-5 h-5 ${getStatusInfo(finalStatus as Status)?.color}`,
            })}
          </div>
          <h3 className="t-sub leading-8 text-gray-900 min-w-0">
            {finalStatus}
          </h3>
        </div>
      )}
    </div>
  );
};

export default Timeline;
