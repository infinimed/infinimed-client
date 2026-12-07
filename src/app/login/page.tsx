'use client';

import { PhoneInput } from '@/components/PhoneInput';
import { Button } from '@/components/ui/button';
import { validatePhoneNumber } from '@/lib/utils/validatePhoneNumber';
import { sendOTP } from '@/services/sendOTP';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Image from 'next/image';
import loader from '@/assets/loader.svg';
import { X } from 'lucide-react';

function LoginForm() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<boolean>(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  const service_id = searchParams.get('service_id');
  const service_name = searchParams.get('service_name');
  const from_cart = searchParams.get('from_cart');
  const price = searchParams.get('price');

  function handleChange(e: React.FormEvent<HTMLInputElement>) {
    setPhoneNumber(e.currentTarget.value);
  }

  async function handleSubmit() {
    if (validatePhoneNumber(phoneNumber) !== 'success') {
      setError(() => validatePhoneNumber(phoneNumber));
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await sendOTP(phoneNumber);
      const data = await res.json().catch(() => null);

      if (data?.success) {
        router.push(
          `/otp/${phoneNumber}?service_id=${service_id}&service_name=${service_name}&from_cart=${from_cart}&price=${price}`,
        );
        return;
      }

      // Surface what the server actually said instead of a generic message -
      // an OTP can fail to be stored even after the SMS has gone out.
      setError(
        data?.message ||
          `Failed to send OTP (status ${res.status}). Please try again.`,
      );
    } catch (error) {
      console.error('OTP Error:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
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
        <div className="ui-form mx-auto px-6 pt-8 pb-24 lg:p-0">
          <div className="flex flex-col gap-2 lg:pr-10">
            <h1 className="t-display lg:text-[20px] lg:leading-7">
              Enter Phone Number
            </h1>
            <p className="t-body t-muted">
              We&apos;ll text you a 6-digit verification code.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <PhoneInput handleChange={handleChange}></PhoneInput>
            {error && <div className="text-red-500 text-sm">{error}</div>}
          </div>
          <Button
            className="h-[52px] w-full px-5 rounded-xl text-base leading-6 font-semibold bg-indigo-900"
            type="submit"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <Image className="w-8 h-8 text-white" src={loader} alt="loader" />
            ) : (
              'Submit'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
