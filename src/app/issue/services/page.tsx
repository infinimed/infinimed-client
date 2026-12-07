'use client';
import RadioButton from '@/components/RadioButton';
import Topbar from '@/components/Topbar';
import { IoIosArrowBack } from 'react-icons/io';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { config } from '@/config';
import { ISubservice } from '@/interfaces/ISubservice';

// const dummyData = [
//   { label: 'Physiotherapist', value: 'physiotherapist' },
//   { label: 'Home Doctor', value: 'home-Doctor' },
//   { label: 'Nurse', value: 'nurse' },
//   { label: 'Dressing', value: 'dressing' },
// ];

const RadioButtonList: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get('_id');

  const [options, setOptions] = useState([
    {
      value: '',
      label: '',
    },
  ]);

  useEffect(() => {
    async function fetchServices() {
      const response = await fetch(
        `${config.backendURL}/api/service/sub-category/${id}`,
      );
      const data = await response.json();
      const mappedOptions = data.subCategories.map(
        (subCategory: ISubservice) => ({
          label: subCategory.name,
          value: subCategory._id,
        }),
      );
      setOptions(mappedOptions);
    }
    fetchServices();
  }, [id]);

  const [selectedOption, setSelectedOption] = useState<string>(
    options[0].value,
  );

  const handleValueChange = (value: string) => {
    setSelectedOption(value);
    // console.log(pathname.replace('/issue/services', ''));
    if (pathname.replace('/issue/services', '').length) {
      router.push('/issue/schedule');
    } else {
      router.push(`/issue/services/${value}`);
    }
  };

  return (
    <>
      <Topbar
        title="Services"
        leftIcon={<IoIosArrowBack fontSize={'24px'} />}
      />
      <div className="ui-page pt-4 lg:pt-0 pb-24 lg:pb-0">
        <RadioButton
          options={options}
          selectedValue={selectedOption}
          onValueChange={handleValueChange}
          buttonWidth="w-full"
          orientation="vertical"
        />
      </div>
    </>
  );
};

export default RadioButtonList;
