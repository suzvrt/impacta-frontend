import { messages } from '../../i18n/messages';
import { designSystem } from '../../styles/components';

type Props = {
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
  };
  
  export const SearchBar = ({ value, onChange, placeholder = messages.searchBar.placeholder }: Props) => (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg 
          className="h-5 w-5 text-primary-900/40 group-hover:text-primary-500 transition-colors duration-200" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${designSystem.input.base} 
          pl-9 sm:pl-10 pr-12 
          text-sm sm:text-base 
          rounded-lg sm:rounded-xl 
          py-3 sm:py-4 
          min-h-[40px] sm:min-h-[48px]
          placeholder-primary-900/50`}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-primary-900/40 hover:text-primary-900/70 transition-colors duration-200"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
  