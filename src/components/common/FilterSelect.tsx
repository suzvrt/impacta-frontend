import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { designSystem } from '../../styles/components';
import { messages } from '../../i18n/messages';

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  getOptionLabel?: (option: string) => string;
}

export const FilterSelect = ({ label, value, onChange, options, getOptionLabel }: FilterSelectProps) => {
  return (
    <div className="flex flex-col gap-1">
      <label className={`${designSystem.heading.caption} font-medium text-primary-900 text-xs`}>{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={designSystem.select.base}
        >
          <option value="">{messages.filters.all}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {getOptionLabel ? getOptionLabel(option) : option}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
          <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
  