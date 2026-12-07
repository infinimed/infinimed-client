'use client';
import Topbar from '@/components/Topbar';
import UploadImage from '@/components/UploadImage';
import { IGender } from '@/interfaces/IIssue';
import { createIssue } from '@/services/createIssue';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { IoIosArrowBack } from 'react-icons/io';
import { config } from '@/config';
import { X } from 'lucide-react';

export default function Docs() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const service_id = searchParams.get('service_id');
  const service_name = searchParams.get('service_name');
  const for_someone = searchParams.get('for_someone');
  const name = searchParams.get('name');
  const dob = searchParams.get('dob');
  const gender = searchParams.get('gender');
  const price = searchParams.get('price');
  const [sub_category_name, setSubCategoryName] = useState<string | null>(null);
  const [category_name, setCategoryName] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServiceData() {
      if (!service_id) return;

      try {
        const response = await fetch(
          `${config.backendURL}/api/service/single/${service_id}`,
        );
        const service = await response.json();

        if (service?.sub_category) {
          setSubCategoryName(service.sub_category.name);
          if (service.sub_category.category_id) {
            setCategoryName(service.sub_category.category_id.name);
          }
        }
      } catch (error) {
        console.error('Error fetching service data:', error);
      }
    }

    fetchServiceData();
  }, [service_id]);

  const [successfullyUploaded, setSuccessfullyUploaded] =
    useState<boolean>(false);

  async function onUploadImage(assets: string[]) {
    const JWTToken = localStorage.getItem('token');
    const createdIssueResponse = await createIssue({
      token: JWTToken as string,
      for_someone: for_someone ? true : false,
      service_id: service_id as string,
      assets: assets,
      patient_details: {
        name: name as string,
        dob: new Date(dob as string),
        gender: gender as IGender,
      },
    });
    const createdIssue = await createdIssueResponse.json();

    setSuccessfullyUploaded(true);
    router.push(
      `./schedule?issue_id=${createdIssue._id}&service_id=${service_id || ''}&service_name=${service_name}&price=${price}&sub_category_name=${sub_category_name || ''}&category_name=${category_name || ''}`,
    );
  }

  async function handleSkip() {
    const JWTToken = localStorage.getItem('token');
    const createdIssueResponse = await createIssue({
      token: JWTToken as string,
      for_someone: for_someone ? true : false,
      service_id: service_id as string,
      assets: [],
      patient_details: {
        name: name as string,
        dob: new Date(dob as string),
        gender: gender as IGender,
      },
    });
    const createdIssue = await createdIssueResponse.json();

    setSuccessfullyUploaded(true);
    router.push(
      `./schedule?issue_id=${createdIssue._id}&service_id=${service_id || ''}&service_name=${service_name}&price=${price}&sub_category_name=${sub_category_name || ''}&category_name=${category_name || ''}`,
    );
  }

  return (
    <>
      <div className="lg:hidden">
        <Topbar
          title="Upload Documents"
          leftIcon={<IoIosArrowBack fontSize={'24px'} />}
        />
      </div>
      <div className="ui-modal-backdrop lg:max-w-none">
        <div
          className="ui-modal lg:max-w-[520px]"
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
            <h2 className="hidden lg:block text-[20px] leading-7 font-semibold lg:pr-10">
              Upload Documents
            </h2>
            {successfullyUploaded ? (
              <p className="ui-state text-gray-700">
                Your History has been created Successfully. Redirecting you to
                the Schedule Page.
              </p>
            ) : (
              <>
                <p className="t-sub font-medium text-balance">
                  Please upload your test reports or any other relevant
                  pictures/documents here
                </p>
                <UploadImage
                  cloudinaryUrl="https://api.cloudinary.com/v1_1/dgn4bscl4/upload"
                  uploadPreset="infinimed"
                  onUploadImage={onUploadImage}
                  handleSkip={handleSkip}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
