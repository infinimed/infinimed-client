import * as RadioGroup from '@radix-ui/react-radio-group';

interface RadioButtonProps {
  options: { label: string; value: string }[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  buttonWidth?: string;
  orientation?: 'vertical' | 'horizontal';
}

const RadioButton: React.FC<RadioButtonProps> = ({
  options,
  selectedValue,
  onValueChange,
  buttonWidth = 'w-full',
  orientation = 'horizontal',
}) => {
  const containerClass = `flex gap-3 w-full ${orientation === 'horizontal' ? 'flex-row' : 'flex-col'}`;

  return (
    <RadioGroup.Root
      className={containerClass}
      value={selectedValue}
      onValueChange={onValueChange}
      aria-label="Select option"
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          className={`h-[52px] px-4 border-2 rounded-xl text-center flex items-center justify-center cursor-pointer ${buttonWidth} ${
            selectedValue === option.value
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-700'
          }`}
          value={option.value}
          id={option.value}
        >
          <label htmlFor={option.value} className="cursor-pointer t-sub">
            {option.label}
          </label>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
};

export default RadioButton;
