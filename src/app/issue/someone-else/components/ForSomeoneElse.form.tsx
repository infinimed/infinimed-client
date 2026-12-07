'use client';

import { Button } from '@/components/ui/button';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Input } from '@/components/ui/input';
import { DatePicker } from '@/components/Calendar';
import SelectComponent from '@/components/ui/select';
import { validateSomeoneElse } from '@/lib/utils/validateSomeoneElseForm';
import { X } from 'lucide-react';

const options = [
  {
    label: 'Male',
    value: 'male',
  },
  {
    label: 'Female',
    value: 'female',
  },
  {
    label: 'Other',
    value: 'other',
  },
];
export default function LoginPage() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [error, setError] = useState('');
  const [dob, setDob] = useState<Date | undefined>(undefined);

  const router = useRouter();

  const searchParams = useSearchParams();
  const service_id = searchParams.get('service_id');
  const service_name = searchParams.get('service_name');
  const price = searchParams.get('price');

  function handleChange(e: React.FormEvent<HTMLInputElement>) {
    setName(e.currentTarget.value);
  }
  function handleSelectChange(e: string) {
    setGender(e);
  }

  function handleSubmit() {
    if (validateSomeoneElse(name, dob as Date, gender) !== 'success') {
      setError(() => validateSomeoneElse(name, dob as Date, gender));
    } else {
      router.push(
        `/issue/docs/?service_id=${service_id}&service_name=${service_name}&for_someone=true&name=${name}&dob=${new Date(dob as Date).toISOString()}&gender=${gender}&price=${price}`,
      );
    }
  }

  return (
    <Suspense>
      <div className="ui-modal-backdrop lg:max-w-none">
        <div
          className="ui-modal lg:max-w-[440px]"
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
          <div className="flex flex-col gap-6 px-6 pt-8 pb-24 lg:p-0">
            <h1 className="t-display lg:pr-10">Enter Patient Details</h1>
            <div className="flex flex-col gap-4">
              <Input
                onChange={handleChange}
                className="h-[52px] px-4 rounded-xl text-base shadow-none"
                type="name"
                placeholder="Name"
              />
              {/* <div>
            <label htmlFor="gender" className="sr-only">
              Gender
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="h-14 text-xl flex w-full rounded-md border border-input bg-transparent px-3 py-1 shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option className="w-full" value="Male">
                Male
              </option>
              <option className="w-full" value="Female">
                Female
              </option>
              <option className="w-full" value="Other">
                Other
              </option>
            </select>
          </div> */}
              <div className="[&>button]:h-[52px] [&>button]:mb-0 [&>button]:px-4 [&>button]:rounded-xl [&>button]:text-base">
                <SelectComponent
                  handleChange={handleSelectChange}
                  options={options}
                  placeholder="Select Gender"
                />
              </div>
              <div>
                <label htmlFor="dob" className="sr-only">
                  Date of Birth
                </label>
                <DatePicker selectedDate={dob} onDateChange={setDob} />
              </div>
              {error && (
                <div className="t-body font-medium text-red-700">{error}</div>
              )}
            </div>
            <Button
              className="h-[52px] w-full rounded-xl text-base font-semibold"
              type="submit"
              onClick={handleSubmit}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
