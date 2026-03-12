import React, { useState } from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';
import { SuccessIndicator, IndicatorProgress, IndicatorType } from '../../services/successIndicatorsApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const INDICATOR_TYPES = [
  { value: IndicatorType.QUANTITATIVE, label: 'Quantitativo' },
  { value: IndicatorType.QUALITATIVE, label: 'Qualitativo' },
  { value: IndicatorType.IMPACT, label: 'Impacto' },
  { value: IndicatorType.OUTPUT, label: 'Produto' },
  { value: IndicatorType.OUTCOME, label: 'Resultado' },
];

const MEASUREMENT_FREQUENCIES = [
  { value: 'weekly', label: 'Semanal' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'quarterly', label: 'Trimestral' },
  { value: 'annually', label: 'Anual' },
  { value: 'final', label: 'Final' },
];

interface IndicatorCardProps {
  indicator: SuccessIndicator;
  progress?: IndicatorProgress;
  showProgress: boolean;
  isEditable: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onUpdateCurrentValue: (value: number) => void;
  getProgressColor: (status: string) => string;
  getProgressText: (status: string) => string;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  indicator,
  progress,
  showProgress,
  isEditable,
  onEdit,
  onDelete,
  onUpdateCurrentValue,
  getProgressColor,
  getProgressText,
}) => {
  const [editingCurrentValue, setEditingCurrentValue] = useState(false);
  const [currentValueInput, setCurrentValueInput] = useState(indicator.currentValue?.toString() || '');

  const handleCurrentValueSubmit = () => {
    const value = parseFloat(currentValueInput);
    if (!isNaN(value)) {
      onUpdateCurrentValue(value);
    }
    setEditingCurrentValue(false);
  };

  const typeLabel = INDICATOR_TYPES.find(t => t.value === indicator.indicatorType)?.label;

  return (
    <div className={`bg-white rounded-lg border shadow-sm p-4 ${indicator.isPrimaryIndicator ? 'border-primary-200 bg-primary-50' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h5 className="font-medium text-gray-900">{indicator.indicatorName}</h5>
            {indicator.isPrimaryIndicator && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Principal
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2 mt-1">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {typeLabel}
            </span>
            {indicator.measurementUnit && (
              <span className="text-xs text-gray-500">
                Unidade: {indicator.measurementUnit}
              </span>
            )}
          </div>

          {indicator.indicatorDescription && (
            <p className="text-sm text-gray-600 mt-2">{indicator.indicatorDescription}</p>
          )}

          {/* Values */}
          <div className="grid grid-cols-3 gap-2 mt-3 text-sm">
            {indicator.baselineValue !== null && (
              <div>
                <span className="font-medium text-gray-700">Base:</span>
                <div className="text-gray-900">{indicator.baselineValue}</div>
              </div>
            )}
            {indicator.targetValue !== null && (
              <div>
                <span className="font-medium text-gray-700">Meta:</span>
                <div className="text-gray-900">{indicator.targetValue}</div>
              </div>
            )}
            <div>
              <span className="font-medium text-gray-700">Atual:</span>
              {editingCurrentValue ? (
                <div className="flex items-center space-x-1 mt-1">
                  <Input
                    type="number"
                    value={currentValueInput}
                    onChange={(e) => setCurrentValueInput(e.target.value)}
                    className="text-xs py-1 px-2 h-6"
                    step="0.01"
                  />
                  <Button
                    size="small"
                    onClick={handleCurrentValueSubmit}
                    className="h-6 px-2 text-xs"
                  >
                    ✓
                  </Button>
                </div>
              ) : (
                <div 
                  className={`cursor-pointer hover:bg-gray-100 rounded px-1 ${isEditable ? 'cursor-pointer' : ''}`}
                  onClick={() => isEditable && setEditingCurrentValue(true)}
                >
                  {indicator.currentValue ?? 'N/A'}
                </div>
              )}
            </div>
          </div>

          {/* Progress */}
          {showProgress && progress && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">Progresso:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProgressColor(progress.status)}`}>
                  {getProgressText(progress.status)}
                </span>
              </div>
              <div className="mt-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-impacta-blue h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, progress.progress))}%` }}
                />
              </div>
              <div className="text-xs text-gray-500 mt-1">{progress.progress}%</div>
            </div>
          )}

          {/* Metadata */}
          <div className="mt-3 text-xs text-gray-500 space-y-1">
            {indicator.measurementFrequency && (
              <div>Frequência: {MEASUREMENT_FREQUENCIES.find(f => f.value === indicator.measurementFrequency)?.label}</div>
            )}
            {indicator.dataSource && (
              <div>Fonte: {indicator.dataSource}</div>
            )}
          </div>
        </div>

        {/* Actions */}
        {isEditable && (
          <div className="flex items-center space-x-1 ml-4">
            <Button
              variant="ghost"
              size="small"
              onClick={onEdit}
              className="h-8 w-8 p-0"
            >
              ✏️
            </Button>
            <Button
              variant="ghost"
              size="small"
              onClick={onDelete}
              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
            >
              <TrashIcon className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}; 