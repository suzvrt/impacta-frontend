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
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${designSystem.select.base} text-sm py-1.5 px-2 bg-white border border-primary-200 rounded focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition-all duration-200`}
      >
        <option value="">{messages.filters.all}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {getOptionLabel ? getOptionLabel(option) : option}
          </option>
        ))}
      </select>
    </div>
  );
};
  