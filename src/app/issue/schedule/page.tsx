'use client';

import { useEffect, useState } from 'react';
import { config } from '@/config';
import {
  format,
  isBefore,
  startOfDay,
  addMinutes,
  setHours,
  isAfter,
} from 'date-fns';
import { DayPicker } from 'react-day-picker';
import * as Select from '@radix-ui/react-select';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import 'react-day-picker/dist/style.css';
import { useRouter, useSearchParams } from 'next/navigation';
import FloatingCallButton from '@/components/FloatingCallButton';
import '@/styles/schedule.page.css';
import Button from '@/components/Button';
import { CiCircleInfo } from 'react-icons/ci';
import Topbar from '@/components/Topbar';
import { IoIosArrowBack } from 'react-icons/io';
import { useAppDispatch } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cart/addToCart';
import { X } from 'lucide-react';

export default function SchedulePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const issue_id = searchParams.get('issue_id');
  const service_name = searchParams.get('service_name');
  const price = searchParams.get('price');
  const sub_category_name = searchParams.get('sub_category_name');
  const category_name = searchParams.get('category_name');
  const service_id = searchParams.get('service_id');

  const dispatch = useAppDispatch();

  const [serviceImage, setServiceImage] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!service_id) return;
    fetch(`${config.backendURL}/api/service/single/${service_id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((service) => {
        const image =
          service?.banner_image || service?.sub_category?.banner_image;
        if (image) setServiceImage(image);
      })
      .catch(() => {});
  }, [service_id]);

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedStartTime, setSelectedStartTime] = useState<
    string | undefined
  >(undefined);

  const handleDateChange = (date: Date | undefined) => {
    if (date && isBefore(date, startOfDay(new Date()))) {
      alert('Please select a future date!');
      return;
    }
    setSelectedDate(date);
    setSelectedStartTime(undefined);
  };

  const generateStartTimeOptions = () => {
    const timeOptions: string[] = [];
    const now = new Date();
    let startTime = selectedDate
      ? startOfDay(selectedDate)
      : startOfDay(new Date());

    if (selectedDate && isSameDay(selectedDate, now)) {
      const minutes = now.getMinutes();
      const nextHalfHour =
        minutes % 30 === 0 ? minutes : Math.ceil(minutes / 30) * 30;

      startTime = setHours(startTime, now.getHours());
      startTime.setMinutes(nextHalfHour);
    } else {
      startTime = setHours(startTime, 10);
    }

    const earliestStart = setHours(startOfDay(selectedDate || now), 10);
    const latestStart = setHours(startOfDay(selectedDate || now), 18);

    for (let i = 0; i < 48; i++) {
      const time = addMinutes(startTime, i * 30);
      if (
        !isAfter(time, latestStart) &&
        !isBefore(time, earliestStart) &&
        !isBefore(time, now) // Only allow times after current time for today
      ) {
        timeOptions.push(format(time, 'HH:mm'));
      }
    }

    return timeOptions;
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const getStartDate = () => {
    return new Date().getHours() < 18
      ? new Date()
      : new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
  };

  const getDefaultMonth = () => {
    return new Date(getStartDate().getFullYear(), getStartDate().getMonth());
  };

  const getEndTime = (startTime: string) => {
    if (!startTime) return undefined;
    const [startHour, startMinutes] = startTime.split(':').map(Number);
    const startDateTime = setHours(
      addMinutes(startOfDay(selectedDate!), startHour * 60 + startMinutes),
      startHour,
    );
    const endTime = addMinutes(startDateTime, 4 * 60);
    return format(endTime, 'HH:mm');
  };

  const handleStartTimeChange = (value: string) => {
    setSelectedStartTime(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedStartTime) {
      alert('Please select a date and start time!');
      return;
    }

    const endTime = getEndTime(selectedStartTime);

    dispatch(
      addToCart({
        id: issue_id as string,

        time_frame: {
          date: selectedDate.toDateString(),
          start_time: selectedStartTime,
          end_time: endTime as string,
        },
        quantity: 1,
        type: 'appointment',
        price: parseInt(price ? (price as string) : '0'),
        service_name: service_name as string,
        sub_category_name: sub_category_name || undefined,
        category_name: category_name || undefined,
        image: serviceImage,
      }),
    );
    router.push('/cart');
  };

  return (
    <>
      <div className="lg:hidden">
        <Topbar
          title="Appointment"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        />
      </div>
      <div className="ui-modal-backdrop lg:max-w-none">
        <div
          className="ui-modal lg:max-w-[800px]"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => router.back()}
            className="hidden lg:flex absolute top-4 right-4 w-11 h-11 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
          >
            <X />
          </button>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6 px-4 pt-6 pb-24 lg:p-0"
          >
            <h2 className="hidden lg:block text-[20px] leading-7 font-semibold lg:pr-10">
              Appointment
            </h2>
            <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
              <div className="flex flex-col gap-3 min-w-0 lg:flex-1">
                <label className="t-sub text-gray-700">
                  Select a Date for your appointment
                </label>
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateChange}
                  disabled={{ before: getStartDate() }}
                  className="schedule-calendar ui-flat p-4 bg-gray-50 w-full flex justify-center"
                  defaultMonth={getDefaultMonth()}
                />
              </div>

              <div className="flex flex-col gap-6 min-w-0 lg:flex-1">
                {selectedDate && (
                  <div className="flex flex-col gap-3">
                    <label className="t-sub text-gray-700">
                      Select a 4-hour Time Frame
                    </label>
                    <Select.Root
                      value={selectedStartTime}
                      onValueChange={handleStartTimeChange}
                    >
                      <Select.Trigger
                        className="ui-input flex justify-between items-center t-num"
                        aria-label="Start Time"
                      >
                        <Select.Value placeholder="Select a start time" />
                        <Select.Icon>
                          <FiChevronDown />
                        </Select.Icon>
                      </Select.Trigger>
                      <Select.Content className="bg-white shadow-lg rounded-lg">
                        <Select.ScrollUpButton className="flex items-center justify-center p-2">
                          <FiChevronUp />
                        </Select.ScrollUpButton>
                        <Select.Viewport className="p-2">
                          <Select.Group>
                            {generateStartTimeOptions().map((time, index) => (
                              <Select.Item
                                key={index}
                                value={time}
                                className="cursor-pointer select-none p-2 rounded-md hover:bg-blue-100"
                              >
                                <Select.ItemText>{time}</Select.ItemText>
                              </Select.Item>
                            ))}
                          </Select.Group>
                        </Select.Viewport>
                        <Select.ScrollDownButton className="flex items-center justify-center p-2">
                          <FiChevronDown />
                        </Select.ScrollDownButton>
                      </Select.Content>
                    </Select.Root>
                    {selectedStartTime && (
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="t-body t-muted">End Time:</p>
                        <p className="t-sub t-num text-gray-800">
                          {getEndTime(selectedStartTime)}
                        </p>
                      </div>
                    )}
                    {selectedStartTime && (
                      <div className="flex items-start gap-2 text-[13px] leading-[18px] text-gray-500">
                        <CiCircleInfo className="text-lg shrink-0" />
                        <span className="flex-1">
                          We will send you an appropriate professional within
                          this time-frame
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Schedule
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <FloatingCallButton phoneNumber="+880 1671-938184" />
    </>
  );
}
