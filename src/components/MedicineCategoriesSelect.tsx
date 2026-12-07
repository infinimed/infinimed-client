import React, { ReactNode } from 'react';
import { Select } from '@radix-ui/themes';
type MedicineCategoriesSelectProps = {
  children?: ReactNode;
};

type IMedicineCategory = {
  id: number;
  label: string;
  value: string;
};

const data: IMedicineCategory[] = [
  {
    id: 1,
    label: 'Pain Killers',
    value: 'pain-killers',
  },
];

const MedicineCategoriesSelect: React.FC<
  MedicineCategoriesSelectProps
> = () => {
  return (
    <div className="w-full max-w-[200px]">
      <Select.Root defaultValue="1">
        <Select.Trigger variant="ghost" />
        <Select.Content>
          {data.map((category) => (
            <Select.Item
              className=""
              key={category.id}
              value={category.value.toString()}
            >
              <p className="t-body">{category.label}</p>
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </div>
  );
};
export default MedicineCategoriesSelect;
