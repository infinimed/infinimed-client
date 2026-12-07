import ServiceSlider from './ServiceSlider';
import Link from 'next/link';
import { config } from '@/config';
import { categoryHref } from '@/lib/utils/categoryHref';

type ServiceCategory = {
  _id: string;
  name: string;
};

type ServiceSubCategory = {
  name: string;
  category_id: ServiceCategory;
};

type Service = {
  _id: string;
  name: string;
  banner_image?: string;
  sub_category: ServiceSubCategory;
};

const ServiceSliders = async () => {
  const response = await fetch(
    `${config.backendURL}/api/service/populated-services`,
    { cache: 'no-store' },
  );
  const data = response.ok ? await response.json() : { services: [] };
  const services: Service[] = data?.services ?? [];

  const groupedByCategory = services.reduce(
    (acc, service) => {
      const category = service.sub_category?.category_id;
      if (!category?._id || !category?.name) {
        return acc;
      }

      if (!acc[category._id]) {
        acc[category._id] = {
          id: category._id,
          title: category.name,
          services: [],
        };
      }

      acc[category._id].services.push(service);
      return acc;
    },
    {} as Record<string, { id: string; title: string; services: Service[] }>,
  );

  const categories = Object.values(groupedByCategory).sort((a, b) =>
    a.title.localeCompare(b.title),
  );

  const pastelBackgrounds = [
    'bg-blue-50',
    'bg-red-50',
    'bg-green-50',
    'bg-yellow-50',
    'bg-purple-50',
    'bg-pink-50',
    'bg-orange-50',
    'bg-teal-50',
  ];

  return (
    <div className="w-full flex flex-col gap-4 lg:gap-8 empty:hidden">
      {categories.map((category, index) => (
        <div
          key={category.id}
          className={`${pastelBackgrounds[index % pastelBackgrounds.length]} rounded-2xl p-4 lg:p-5 flex flex-col gap-3 lg:gap-4 min-w-0`}
        >
          <div className="flex justify-between items-baseline gap-3">
            <h2 className="t-title min-w-0">{category.title}</h2>
            <Link
              href={categoryHref({ _id: category.id, name: category.title })}
              className="ui-link text-red-700 shrink-0"
            >
              See More
            </Link>
          </div>

          <ServiceSlider services={category.services}></ServiceSlider>
        </div>
      ))}
    </div>
  );
};
export default ServiceSliders;
