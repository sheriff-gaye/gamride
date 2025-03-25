
import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LocationInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const LocationInput: React.FC<LocationInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  className
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className={cn('relative', className)}>
      <label className="block text-sm font-medium mb-1 text-gray-700">{label}</label>
      <div 
        className={cn(
          'flex items-center rounded-lg overflow-hidden transition-all duration-200',
          'glass-input',
          isFocused ? 'ring-2 ring-primary/20 border-primary/50' : ''
        )}
      >
        <div className="flex-shrink-0 pl-3">
          <MapPin size={20} className={cn("text-gray-400", isFocused ? "text-primary" : "")} />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-grow bg-transparent py-3 px-3 focus:outline-none text-gray-800"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="flex-shrink-0 pr-3 text-gray-400 hover:text-gray-500"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default LocationInput;
