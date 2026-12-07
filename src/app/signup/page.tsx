'use client'; // Make sure this is the first line

// import { Input } from '@/components/Input';
import { DatePicker } from '@/components/Calendar';
import { Suspense, useState } from 'react';
import Button from '@/components/Button';
import { createUser } from '@/services/createUser';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import SelectComponent from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useAppDispatch } from '@/lib/hooks';
import { setIsLoggedIn } from '@/lib/features/auth/isLoggedIn';
import Image from 'next/image';
import loader from '@/assets/loader.svg';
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

export default function SignupPage() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState<Date | undefined>(undefined);
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();

  const service_id = searchParams.get('service_id');
  const service_name = searchParams.get('service_name');
  const phone_number = searchParams.get('phone_number');
  const from_cart = searchParams.get('from_cart');
  const price = searchParams.get('price');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name && !gender && !dob) {
      setError('Please fill up all the fields');
      return;
    }
    setLoading(true);
    createUser({
      first_name: name.split(' ')[0],
      last_name: name.split(' ').slice(1).join(' '),
      phone_number: phone_number as string,
      sex: gender,
      role: 'regular',
      verified: true,
      date_of_birth: dob as Date,
    })
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setLoading(false);
        if (res.user) {
          if (res.token) {
            localStorage.setItem('token', res.token);
            dispatch(setIsLoggedIn(true));
          }

          if (service_id) {
            router.push(
              `/issue/docs?service_id=${service_id}&service_name=${service_name}&price=${price}`,
            );
          } else if (from_cart === 'true') {
            router.push(`/cart`);
          } else {
            router.push(`/`);
          }
        } else {
          setError('Server Error. Please try again');
          console.log('server error');
        }
      })
      .catch((err) => {
        setLoading(false);
        setError(err);
        console.log(error);
      });
  };

  return (
    <Suspense>
      <div className="ui-modal-backdrop">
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
            <X size={22} />
          </button>
          <div className="ui-form mx-auto px-6 pt-16 pb-24 lg:p-0">
            <h2 className="t-display lg:text-[20px] lg:leading-7 lg:pr-10 text-gray-900">
              Create your account
            </h2>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-4">
                <Input
                  onChange={(e: React.FormEvent<HTMLInputElement>) =>
                    setName(e.currentTarget.value)
                  }
                  className="h-[52px] px-4 rounded-xl border-gray-300 bg-white text-base leading-6 shadow-none placeholder:text-gray-500 focus-visible:ring-2 focus-visible:ring-indigo-900/20 focus-visible:border-indigo-900"
                  type="name"
                  placeholder="Name"
                />
                {/* select trigger / date trigger are sized from here: their components take no className */}
                <div className="[&>button]:!h-[52px] [&>button]:!mb-0 [&>button]:!px-4 [&>button]:!rounded-xl [&>button]:!border-gray-300 [&>button]:!text-base">
                  <SelectComponent
                    handleChange={(e) => setGender(e)}
                    options={options}
                    placeholder="Select Gender"
                  />
                </div>
                <div className="[&_input]:!h-[52px] [&_input]:!px-4 [&_input]:!py-0 [&_input]:!rounded-xl [&_input]:!text-base">
                  <label htmlFor="dob" className="sr-only">
                    Date of Birth
                  </label>
                  <DatePicker
                    selectedDate={dob}
                    onDateChange={setDob}
                    allowPastDates={true}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="t-body empty:hidden">{error}</div>
                <Button
                  type="submit"
                  className="w-full bg-indigo-900 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  disabled={loading ? true : false}
                >
                  {loading ? (
                    <Image
                      className="w-8 h-8 text-white"
                      src={loader}
                      alt="loader"
                    />
                  ) : (
                    'Create Account'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
