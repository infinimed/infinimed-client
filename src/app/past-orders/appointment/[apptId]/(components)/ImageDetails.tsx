'use client';
import { Box, Flex } from '@radix-ui/themes';
import Image from 'next/image';
import React, { useEffect, useRef, useCallback } from 'react';
//@ts-expect-error no type declaration
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

type ImageDetailsProps = {
  assets: string[];
  expandPhotos: boolean;
  setExpandPhotos: (prev: boolean) => void;
};

const settings = {
  dots: true,
  infinite: false,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
  speed: 700,
  autoplaySpeed: 4000,
  cssEase: 'linear',
};

const ImageDetails: React.FC<ImageDetailsProps> = ({
  assets,
  expandPhotos,
  setExpandPhotos,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    console.log('inside');
    if (
      modalRef.current &&
      !modalRef.current?.contains(event.target as HTMLDivElement)
    ) {
      setExpandPhotos(false);
    }
  }, [setExpandPhotos]);

  useEffect(() => {
    // Event listener logic

    if (expandPhotos) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [expandPhotos, handleClickOutside]);

  return (
    <Flex
      justify={'center'}
      className="hidden lg:fixed lg:top-24 lg:left-1/2 lg:-translate-x-1/2 lg:z-50 max-w-[640px] w-full p-4 pb-10 lg:bg-white border-solid border-indigo-900 border-2 rounded-2xl"
      ref={modalRef}
    >
      <div className="w-full min-w-0">
        <Slider {...settings} className="w-full">
          {assets.map((image: string) => (
            <Box className="w-full" key={image}>
              <Flex className="w-full justify-start items-end relative">
                <Image
                  width={400}
                  height={400}
                  className="w-full h-[240px] lg:h-[400px] rounded-xl object-cover"
                  alt="service"
                  src={image}
                />
              </Flex>
            </Box>
          ))}
        </Slider>
      </div>
    </Flex>
  );
};
export default ImageDetails;
