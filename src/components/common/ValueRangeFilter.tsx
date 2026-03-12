import { useState, useCallback, useEffect, useRef } from 'react';
import { designSystem } from '../../styles/components';

interface ValueRangeFilterProps {
  label: string;
  value: { min: number | null; max: number | null };
  onChange: (range: { min: number | null; max: number | null }) => void;
}

export const ValueRangeFilter = ({ label, value, onChange }: ValueRangeFilterProps) => {
  // Define slider range based on common project values
  const SLIDER_MIN = 0;
  const SLIDER_MAX = 2000000; // 2 million
  const STEP = 10000; // 10k steps

  // Internal slider values (always have values for slider to work)
  const [sliderMin, setSliderMin] = useState(value.min ?? SLIDER_MIN);
  const [sliderMax, setSliderMax] = useState(value.max ?? SLIDER_MAX);
  const [isActive, setIsActive] = useState(value.min !== null || value.max !== null);
  const [isDragging, setIsDragging] = useState<'min' | 'max' | null>(null);

  const sliderRef = useRef<HTMLDivElement>(null);

  // Update internal state when external value changes
  useEffect(() => {
    setSliderMin(value.min ?? SLIDER_MIN);
    setSliderMax(value.max ?? SLIDER_MAX);
    setIsActive(value.min !== null || value.max !== null);
  }, [value.min, value.max]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatShortCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `R$ ${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `R$ ${(amount / 1000).toFixed(0)}k`;
    }
    return formatCurrency(amount);
  };

  // Convert pixel position to value
  const pixelToValue = (pixel: number, rect: DOMRect) => {
    const percentage = Math.max(0, Math.min(1, pixel / rect.width));
    return Math.round((percentage * (SLIDER_MAX - SLIDER_MIN) + SLIDER_MIN) / STEP) * STEP;
  };



  const handleMouseDown = useCallback((e: React.MouseEvent, handle: 'min' | 'max') => {
    if (!isActive) return;
    e.preventDefault();
    setIsDragging(handle);
  }, [isActive]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !sliderRef.current || !isActive) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const newValue = pixelToValue(mouseX, rect);

    if (isDragging === 'min') {
      const newMin = Math.min(newValue, sliderMax - STEP);
      setSliderMin(Math.max(SLIDER_MIN, newMin));
      onChange({ 
        min: newMin === SLIDER_MIN ? null : newMin, 
        max: sliderMax === SLIDER_MAX ? null : sliderMax 
      });
    } else {
      const newMax = Math.max(newValue, sliderMin + STEP);
      setSliderMax(Math.min(SLIDER_MAX, newMax));
      onChange({ 
        min: sliderMin === SLIDER_MIN ? null : sliderMin, 
        max: newMax === SLIDER_MAX ? null : newMax 
      });
    }
  }, [isDragging, sliderMin, sliderMax, isActive, onChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(null);
  }, []);

  // Attach global mouse events for dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleTrackClick = useCallback((e: React.MouseEvent) => {
    if (!isActive || !sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickValue = pixelToValue(clickX, rect);

    // Determine which handle is closer
    const distanceToMin = Math.abs(clickValue - sliderMin);
    const distanceToMax = Math.abs(clickValue - sliderMax);

    if (distanceToMin < distanceToMax) {
      const newMin = Math.min(clickValue, sliderMax - STEP);
      setSliderMin(Math.max(SLIDER_MIN, newMin));
      onChange({ 
        min: newMin === SLIDER_MIN ? null : newMin, 
        max: sliderMax === SLIDER_MAX ? null : sliderMax 
      });
    } else {
      const newMax = Math.max(clickValue, sliderMin + STEP);
      setSliderMax(Math.min(SLIDER_MAX, newMax));
      onChange({ 
        min: sliderMin === SLIDER_MIN ? null : sliderMin, 
        max: newMax === SLIDER_MAX ? null : newMax 
      });
    }
  }, [isActive, sliderMin, sliderMax, onChange]);

  const handleToggleActive = () => {
    if (isActive) {
      setIsActive(false);
      onChange({ min: null, max: null });
    } else {
      setIsActive(true);
      onChange({ 
        min: sliderMin === SLIDER_MIN ? null : sliderMin, 
        max: sliderMax === SLIDER_MAX ? null : sliderMax 
      });
    }
  };

  const handleReset = () => {
    setSliderMin(SLIDER_MIN);
    setSliderMax(SLIDER_MAX);
    setIsActive(false);
    onChange({ min: null, max: null });
  };

  // Calculate positions and percentages
  const minPercent = ((sliderMin - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;
  const maxPercent = ((sliderMax - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className={`${designSystem.heading.caption} font-medium text-xs`}>{label}</label>
        <button
          type="button"
          onClick={handleToggleActive}
          className={`text-xs px-2 py-1 rounded transition-colors ${
            isActive 
                              ? 'bg-impacta-blue text-white hover:bg-impacta-blue/90' 
                              : 'bg-impacta-blue/10 text-impacta-blue hover:bg-impacta-blue/20'
          }`}
        >
          {isActive ? 'Ativo' : 'Inativo'}
        </button>
      </div>

      <div className={`space-y-2 transition-opacity ${isActive ? 'opacity-100' : 'opacity-60'}`}>
        {/* Range Display */}
        <div className="text-center">
          <div className="text-sm font-medium text-primary-900">
            {sliderMin === SLIDER_MIN && sliderMax === SLIDER_MAX
              ? 'Todos os valores'
              : sliderMin === SLIDER_MIN
              ? `Até ${formatCurrency(sliderMax)}`
              : sliderMax === SLIDER_MAX
              ? `A partir de ${formatCurrency(sliderMin)}`
              : `${formatShortCurrency(sliderMin)} - ${formatShortCurrency(sliderMax)}`
            }
          </div>
        </div>

        {/* Custom Dual Range Slider */}
        <div className="px-1">
          <div
            ref={sliderRef}
            className="relative h-5 flex items-center cursor-pointer"
            onClick={handleTrackClick}
          >
            {/* Track Background */}
            <div className="absolute w-full h-2 bg-primary-100 rounded-full" />
            
            {/* Active Track */}
            <div
                              className="absolute h-2 bg-impacta-blue rounded-full transition-all duration-150"
              style={{
                left: `${minPercent}%`,
                width: `${maxPercent - minPercent}%`,
              }}
            />
            
            {/* Min Handle */}
            <div
              className={`absolute w-4 h-4 bg-white border-2 rounded-full shadow-md cursor-grab transition-all duration-150 ${
                isActive 
                  ? 'border-primary-600 hover:border-primary-700 hover:shadow-lg' 
                  : 'border-gray-300'
              } ${isDragging === 'min' ? 'cursor-grabbing scale-110 shadow-lg' : ''}`}
              style={{
                left: `calc(${minPercent}% - 8px)`,
                zIndex: isDragging === 'min' ? 20 : 10,
              }}
              onMouseDown={(e) => handleMouseDown(e, 'min')}
            />
            
            {/* Max Handle */}
            <div
              className={`absolute w-4 h-4 bg-white border-2 rounded-full shadow-md cursor-grab transition-all duration-150 ${
                isActive 
                  ? 'border-primary-600 hover:border-primary-700 hover:shadow-lg' 
                  : 'border-gray-300'
              } ${isDragging === 'max' ? 'cursor-grabbing scale-110 shadow-lg' : ''}`}
              style={{
                left: `calc(${maxPercent}% - 8px)`,
                zIndex: isDragging === 'max' ? 20 : 10,
              }}
              onMouseDown={(e) => handleMouseDown(e, 'max')}
            />
          </div>

          {/* Value Labels */}
          <div className="flex justify-between mt-2 text-xs text-primary-600">
            <span>{formatShortCurrency(SLIDER_MIN)}</span>
            <span>{formatShortCurrency(SLIDER_MAX)}</span>
          </div>
        </div>

        {/* Preset Quick Actions */}
        <div className="flex flex-wrap gap-1">
          {[
            { label: 'Até 50k', min: null, max: 50000 },
            { label: '50k-250k', min: 50000, max: 250000 },
            { label: '250k-500k', min: 250000, max: 500000 },
            { label: '500k+', min: 500000, max: null },
          ].map((preset, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                const newMin = preset.min ?? SLIDER_MIN;
                const newMax = preset.max ?? SLIDER_MAX;
                setSliderMin(newMin);
                setSliderMax(newMax);
                setIsActive(true);
                onChange({ min: preset.min, max: preset.max });
              }}
              className="text-xs px-2 py-1 bg-primary-50 text-primary-700 rounded hover:bg-primary-100 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Reset Button */}
        {isActive && (value.min !== null || value.max !== null) && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-primary-600 hover:text-primary-800 underline"
            >
              Remover filtro
            </button>
          </div>
        )}
      </div>
    </div>
  );
}; 