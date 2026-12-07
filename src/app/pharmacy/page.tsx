import MedicineCategories from '@/components/MedicineCategories';
import MedicineList from '@/components/MedicineList';
import React from 'react';
import SearchBar from './components/SearchBar';

type pageProps = object;

const page: React.FC<pageProps> = () => {
  return (
    <div className="ui-page gap-4 pb-24 lg:pb-0">
      <SearchBar
        visibility={true}
        // purpose={`service category_id=${category_id}`}
        searchEndPoint={`/medicine`}
      ></SearchBar>
      <MedicineCategories></MedicineCategories>
      <MedicineList></MedicineList>
    </div>
  );
};
export default page;
