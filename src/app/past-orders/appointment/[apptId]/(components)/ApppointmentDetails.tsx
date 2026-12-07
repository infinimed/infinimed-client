'use client';
import Timeline from '@/components/Timeline';
import { IAppointmentDetails } from '@/interfaces/IAppointment';
import { getAppointment } from '@/services/getAppointment';
import { format } from 'date-fns';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Check, Clock, X, AlertCircle } from 'lucide-react';
import { IGetStatusInfo } from '@/app/issue/past-issue/appointment/[apptId]/(components)/ApppointmentDetails';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { popNotification } from '@/services/getNotifications';
import { updateAppointment } from '@/services/updateAppointment';
import loader from '@/assets/loader.svg';
import ImageDetails from './ImageDetails';

type DetailsProps = object;

type Status =
  | 'Pending'
  | 'Fixed Provider and Time'
  | 'Service Provider Reached'
  | 'Patient Served'
  | 'Provider Declined'
  | 'Client Declined'
  | 'Cancelled';

const mainStatuses = [
  'Pending',
  'Fixed Provider and Time',
  'Service Provider Reached',
];

const finalStatuses = [
  'Patient Served',
  'Provider Declined',
  'Client Declined',
  'Cancelled',
];

const AppointmentDetails: React.FC<DetailsProps> = () => {
  const { apptId } = useParams();
  const searchParams = useSearchParams();
  const [appointment, setAppointment] = useState<IAppointmentDetails>();
  const [cancellationPrompt, setCancellationPrompt] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [loadingYes, setLoadingYes] = useState(false);
  const [error, setError] = useState('');
  const [expandPhotos, setExpandPhotos] = useState(false);
  // const router = useRouter();

  const notification_body = searchParams.get('notification_body');

  useEffect(() => {
    getAppointment(apptId as string)
      .then((res) => res.json())
      .then((res) => {
        setAppointment(res);
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        setError(e);
      });
  }, [apptId]);

  useEffect(() => {
    if (notification_body) {
      popNotification(notification_body as string)
        .then((res) => res.json())
        .then((res) => {
          console.log(res);
        })
        .catch((e) => {
          setError(
            `Notification server Error: ${e}. Please click on the notification again to make it vanish`,
          );
        });
    }
  }, [notification_body]);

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
      case 'Cancelled':
        return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100' };
    }
  };

  function handleCancel() {
    setCancellationPrompt(true);
  }

  function handleYes() {
    setLoadingYes(true);

    setError('');
    updateAppointment(apptId as string, {
      status: 'Cancelled',
    })
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        setLoadingYes(false);
        setCancellationPrompt(false);
        setAppointment((prev) => {
          return Object.assign({ ...prev }, {
            status: 'Cancelled',
          } as IAppointmentDetails);
        });
      })
      .catch((e) => {
        console.log(e);
        setLoadingYes(false);
        setError(`Server Error: ${e}. Please try to Cancel Again`);
      });
  }

  function handleNo() {
    setCancellationPrompt(false);
  }

  function handleExpand() {
    setExpandPhotos((prev) => !prev);
  }

  return (
    <>
      {error && <p className="ui-state">Faced a server error. Please refresh</p>}
      {loading && <p className="ui-state">Fetching Appointment</p>}

      {appointment?._id && (
        <div className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="rounded-[14px] border-[1.5px] border-[#283891] p-4 lg:p-5 flex flex-col gap-4 min-w-0 lg:flex-[3]">
            <h2 className="t-title">
              {appointment?.issue_id?.service_id?.sub_category?.name} -{' '}
              {appointment?.issue_id?.service_id?.name}
            </h2>
            <div className="flex gap-6">
              <div className="flex flex-col gap-0.5">
                <p className="t-cap t-muted">Appointment Date</p>
                <p className="t-body t-num">
                  {appointment?.time_frame &&
                    new Date(
                      appointment?.time_frame?.start_time as string,
                    ).toLocaleDateString('en-GB')}
                </p>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="t-cap t-muted">Timeframe</p>
                <p className="t-body t-num">
                  {appointment?.time_frame &&
                    format(
                      new Date(appointment?.time_frame?.start_time as string),
                      'hh:mm a',
                    )}{' '}
                  -{' '}
                  {appointment?.time_frame &&
                    format(
                      new Date(appointment?.time_frame?.end_time as string),
                      'hh:mm a',
                    )}
                </p>
              </div>
            </div>
            {appointment?.issue_id?.assets &&
            appointment?.issue_id?.assets?.length > 0 ? (
              <hr className="border-gray-200" />
            ) : (
              ''
            )}
            <div className="flex items-center justify-between gap-3 empty:hidden">
              {appointment?.issue_id?.assets &&
              appointment?.issue_id?.assets?.length > 0 ? (
                <p className="t-sub">Investigation documents</p>
              ) : (
                ''
              )}
              {appointment.issue_id.assets.length > 0 && (
                <button
                  type="button"
                  onClick={handleExpand}
                  className="ui-link text-indigo-900 px-1"
                >
                  Expand
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 empty:hidden">
              {appointment?.issue_id?.assets
                ?.slice(0, 3)
                .map((asset) => (
                  <Image
                    key={asset}
                    src={asset}
                    height={96}
                    width={96}
                    alt="service-asset"
                    className="ui-thumb lg:w-24 lg:h-24"
                  />
                ))}
            </div>
            {expandPhotos && (
              <div className="lg:hidden flex flex-col gap-2">
                {appointment?.issue_id?.assets
                  ?.slice(0, 3)
                  .map((asset) => (
                    <Image
                      key={asset}
                      src={asset}
                      height={400}
                      width={400}
                      alt="service-asset"
                      className="w-full rounded-xl"
                    />
                  ))}
              </div>
            )}
          </div>
          <aside className="flex flex-col gap-6 min-w-0 lg:flex-[2] lg:max-w-[360px]">
            <Timeline
              currentStatus={appointment?.status as Status}
              getStatusInfo={getStatusInfo as IGetStatusInfo}
              mainStatuses={mainStatuses}
              finalStatuses={finalStatuses}
              statusDetails={
                appointment?.apt_time
                  ? {
                      ['Fixed Provider and Time' as string]: format(
                        new Date(appointment?.apt_time as string),
                        'hh:mm a',
                      ) as string,
                    }
                  : {
                      ['Fixed Provider and Time' as string]: '',
                    }
              }
            ></Timeline>
            {appointment?.status === 'Pending' && !cancellationPrompt && (
              <button
                type="button"
                onClick={handleCancel}
                className="ui-btn bg-red-900"
              >
                Cancel Appointment
              </button>
            )}
            {cancellationPrompt && (
              <div className="flex flex-col gap-3">
                <p className="t-sub">
                  Are you sure you want to cancel this appointment?
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleYes}
                    className="ui-btn flex-1 bg-indigo-900"
                  >
                    {loadingYes ? (
                      <Image
                        className="w-8 h-8 text-white"
                        src={loader}
                        alt="loader"
                      />
                    ) : (
                      'Yes'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNo}
                    className="ui-btn flex-1 bg-red-900"
                  >
                    No
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {expandPhotos && (
        <>
          <ImageDetails
            assets={appointment?.issue_id?.assets as string[]}
            expandPhotos={expandPhotos}
            setExpandPhotos={setExpandPhotos}
          />
        </>
      )}
    </>
  );
};
export default AppointmentDetails;
