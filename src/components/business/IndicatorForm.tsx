import React from 'react';
import { CreateSuccessIndicatorData, IndicatorType } from '../../services/successIndicatorsApi';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';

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

const COMMON_UNITS = [
  { value: 'percentage', label: '%' },
  { value: 'number', label: 'Número' },
  { value: 'people', label: 'Pessoas' },
  { value: 'hours', label: 'Horas' },
  { value: 'days', label: 'Dias' },
  { value: 'months', label: 'Meses' },
  { value: 'reais', label: 'R$' },
  { value: 'units', label: 'Unidades' },
  { value: 'events', label: 'Eventos' },
  { value: 'satisfaction_scale', label: 'Escala de Satisfação' },
];

interface IndicatorFormProps {
  formData: CreateSuccessIndicatorData;
  setFormData: React.Dispatch<React.SetStateAction<CreateSuccessIndicatorData>>;
  isEditing: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export const IndicatorForm: React.FC<IndicatorFormProps> = ({
  formData,
  setFormData,
  isEditing,
  onSubmit,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999]">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {isEditing ? 'Editar Indicador' : 'Novo Indicador de Sucesso'}
          </h3>

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Basic Info */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Indicador *
                </label>
                <Input
                  value={formData.indicatorName}
                  onChange={(e) => setFormData(prev => ({ ...prev, indicatorName: e.target.value }))}
                  placeholder="Ex: Taxa de Conclusão do Curso"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo *
                </label>
                <Select
                  value={formData.indicatorType}
                  onChange={(e) => setFormData(prev => ({ ...prev, indicatorType: e.target.value as IndicatorType }))}
                  options={INDICATOR_TYPES}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Unidade de Medida
                </label>
                <Select
                  value={formData.measurementUnit || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, measurementUnit: e.target.value }))}
                  options={[
                    { value: '', label: 'Selecione uma unidade' },
                    ...COMMON_UNITS,
                  ]}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição
              </label>
              <Textarea
                value={formData.indicatorDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, indicatorDescription: e.target.value }))}
                placeholder="Descreva como este indicador será medido e sua importância"
                rows={3}
              />
            </div>

            {/* Values */}
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor Base
                </label>
                <Input
                  type="number"
                  value={formData.baselineValue?.toString() || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, baselineValue: e.target.value ? parseFloat(e.target.value) : undefined }))}
                  placeholder="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta
                </label>
                <Input
                  type="number"
                  value={formData.targetValue?.toString() || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetValue: e.target.value ? parseFloat(e.target.value) : undefined }))}
                  placeholder="100"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor Atual
                </label>
                <Input
                  type="number"
                  value={formData.currentValue?.toString() || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, currentValue: e.target.value ? parseFloat(e.target.value) : undefined }))}
                  placeholder="0"
                  step="0.01"
                />
              </div>
            </div>

            {/* Measurement Details */}
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Frequência de Medição
                </label>
                <Select
                  value={formData.measurementFrequency || 'monthly'}
                  onChange={(e) => setFormData(prev => ({ ...prev, measurementFrequency: e.target.value }))}
                  options={MEASUREMENT_FREQUENCIES}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fonte dos Dados
                </label>
                <Input
                  value={formData.dataSource}
                  onChange={(e) => setFormData(prev => ({ ...prev, dataSource: e.target.value }))}
                  placeholder="Ex: Sistema interno, planilhas, pesquisa"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Método de Verificação
              </label>
              <Textarea
                value={formData.verificationMethod}
                onChange={(e) => setFormData(prev => ({ ...prev, verificationMethod: e.target.value }))}
                placeholder="Descreva como os dados serão coletados e verificados"
                rows={2}
              />
            </div>

            {/* Settings */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isPrimary"
                checked={formData.isPrimaryIndicator}
                onChange={(e) => setFormData(prev => ({ ...prev, isPrimaryIndicator: e.target.checked }))}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="isPrimary" className="ml-2 block text-sm text-gray-900">
                Indicador principal (será destacado no dashboard)
              </label>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
              >
                Cancelar
              </Button>
              <Button type="submit">
                {isEditing ? 'Salvar Alterações' : 'Criar Indicador'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}; 