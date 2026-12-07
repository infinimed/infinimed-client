'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getPastAppointments } from '@/services/getPastAppointments';
import { IPastAppointment } from '@/interfaces/IPastAppointments';
import { format } from 'date-fns';
import Skeleton from '@/components/Skeleton';

type PastOrdersListProps = {
  children?: string;
};

const PastAppointmentsList: React.FC<PastOrdersListProps> = () => {
  const [appointments, setAppointments] = useState<IPastAppointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    setLoading(true);
    setError('');

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      setLoading(false);
      return;
    }

    getPastAppointments(1)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch appointments: ${res.status}`);
        return res.json();
      })
      .then((payload) => {
        let list: IPastAppointment[] = [];
        if (Array.isArray(payload)) list = payload as IPastAppointment[];
        else if (Array.isArray(payload?.data)) list = payload.data as IPastAppointment[];
        else if (Array.isArray(payload?.appointments)) list = payload.appointments as IPastAppointment[];
        else list = Object.values(payload ?? {}) as IPastAppointment[];
        setAppointments(list);
        setLoading(false);
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Unknown error');
        setAppointments([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="w-full flex flex-col gap-3">
      <h2 className="t-title">Appointments</h2>
      <div className="flex flex-col gap-3">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="list-item"
              className="p-3 h-20 rounded-[14px]"
            />
          ))}
        {!loading && error && <p className="ui-state text-red-600">{error}</p>}
        {!loading && !error && appointments.length === 0 && (
          <p className="ui-state">No appointments yet.</p>
        )}

        {!loading &&
          !error &&
          appointments.map((item: IPastAppointment) => {
            return (
              <Link
                key={item?._id}
                href={`/past-orders/appointment/${item?._id}`}
                className="ui-card p-3 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      item?.issue_id?.service_id?.banner_image ||
                      item?.issue_id?.service_id?.sub_category?.banner_image ||
                      'https://res.cloudinary.com/dsuiwxwkg/image/upload/v1740306044/appointment_qrpcom.png'
                    }
                    className="ui-thumb"
                    width={56}
                    height={56}
                    alt={item?.issue_id?.service_id?.name || 'service'}
                  />
                  <p className="t-sub flex-1 min-w-0">
                    {item?.issue_id?.service_id?.sub_category?.name}{' '}
                    {item?.issue_id?.service_id?.name}
                  </p>
                  <span className="ui-pill">{item?.status}</span>
                </div>
                <div className="flex gap-6">
                  <div className="flex flex-col gap-0.5">
                    <p className="t-cap t-muted">Appointment Date</p>
                    <p className="t-body t-num">
                      {new Date(
                        item?.time_frame?.start_time,
                      ).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="t-cap t-muted">Timeframe</p>
                    <p className="t-body t-num">
                      {format(
                        new Date(item?.time_frame?.start_time),
                        'hh:mm a',
                      )}{' '}
                      -{' '}
                      {format(new Date(item?.time_frame?.end_time), 'hh:mm a')}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};
export default PastAppointmentsList;
