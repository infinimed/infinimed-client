import { Input } from '@/components/ui/input';

export function PhoneInput({
  handleChange,
}: {
  handleChange: (e: React.FormEvent<HTMLInputElement>) => void;
}) {
  return (
    <Input
      onChange={handleChange}
      className="h-[52px] rounded-xl border-gray-300 px-4 py-0 text-base leading-6 text-gray-900 bg-white shadow-none tabular-nums placeholder:text-gray-500 focus-visible:ring-0 focus-visible:border-indigo-900"
      type="tel"
      placeholder="Phone number"
    />
  );
}
