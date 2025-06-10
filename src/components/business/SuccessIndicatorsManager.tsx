import React, { useState, useEffect } from 'react';
import { PlusIcon, ChartBarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import {
  successIndicatorsApi,
  SuccessIndicator,
  CreateSuccessIndicatorData,
  IndicatorType,
  IndicatorProgress,
} from '../../services/successIndicatorsApi';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { IndicatorCard } from './IndicatorCard';
import { IndicatorForm } from './IndicatorForm';
import { messages } from '../../i18n/messages';

interface SuccessIndicatorsManagerProps {
  projectId: number;
  isEditable?: boolean;
  showProgress?: boolean;
}

const INDICATOR_TYPES = [
  { value: IndicatorType.QUANTITATIVE, label: 'Quantitativo' },
  { value: IndicatorType.QUALITATIVE, label: 'Qualitativo' },
  { value: IndicatorType.IMPACT, label: 'Impacto' },
  { value: IndicatorType.OUTPUT, label: 'Produto' },
  { value: IndicatorType.OUTCOME, label: 'Resultado' },
];

export const SuccessIndicatorsManager: React.FC<SuccessIndicatorsManagerProps> = ({
  projectId,
  isEditable = true,
  showProgress = true,
}) => {
  const [indicators, setIndicators] = useState<SuccessIndicator[]>([]);
  const [indicatorProgress, setIndicatorProgress] = useState<Record<number, IndicatorProgress>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIndicator, setEditingIndicator] = useState<SuccessIndicator | null>(null);
  const [filterType, setFilterType] = useState<string>('all');

  const [formData, setFormData] = useState<CreateSuccessIndicatorData>({
    indicatorName: '',
    indicatorDescription: '',
    indicatorType: IndicatorType.QUANTITATIVE,
    measurementUnit: '',
    baselineValue: undefined,
    targetValue: undefined,
    currentValue: undefined,
    measurementFrequency: 'monthly',
    dataSource: '',
    verificationMethod: '',
    isPrimaryIndicator: false,
  });

  useEffect(() => {
    loadIndicators();
  }, [projectId]);

  useEffect(() => {
    if (showProgress && indicators.length > 0) {
      loadProgress();
    }
  }, [indicators, showProgress]);

  const loadIndicators = async () => {
    try {
      setLoading(true);
      setError(null);
      const filters = filterType !== 'all' ? { type: filterType } : undefined;
      const response = await successIndicatorsApi.getAll(projectId, filters);
      setIndicators(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar indicadores');
    } finally {
      setLoading(false);
    }
  };

  const loadProgress = async () => {
    try {
      const progressData: Record<number, IndicatorProgress> = {};
      await Promise.all(
        indicators.map(async (indicator) => {
          try {
            const response = await successIndicatorsApi.getProgress(projectId, indicator.id);
            progressData[indicator.id] = response.data;
          } catch (err) {
            // Ignore individual progress errors
          }
        })
      );
      setIndicatorProgress(progressData);
    } catch (err) {
      // Ignore progress loading errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError(null);
      
      if (editingIndicator) {
        const response = await successIndicatorsApi.update(projectId, editingIndicator.id, formData);
        setIndicators(prev => prev.map(ind => ind.id === editingIndicator.id ? response.data : ind));
        setEditingIndicator(null);
      } else {
        const response = await successIndicatorsApi.create(projectId, formData);
        setIndicators(prev => [...prev, response.data]);
      }
      
      resetForm();
      setShowAddForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar indicador');
    }
  };

  const handleEdit = (indicator: SuccessIndicator) => {
    setFormData({
      indicatorName: indicator.indicatorName,
      indicatorDescription: indicator.indicatorDescription || '',
      indicatorType: indicator.indicatorType,
      measurementUnit: indicator.measurementUnit || '',
      baselineValue: indicator.baselineValue,
      targetValue: indicator.targetValue,
      currentValue: indicator.currentValue,
      measurementFrequency: indicator.measurementFrequency || 'monthly',
      dataSource: indicator.dataSource || '',
      verificationMethod: indicator.verificationMethod || '',
      isPrimaryIndicator: indicator.isPrimaryIndicator,
    });
    setEditingIndicator(indicator);
    setShowAddForm(true);
  };

  const handleDelete = async (indicatorId: number) => {
    if (!confirm('Tem certeza que deseja excluir este indicador?')) return;
    
    try {
      await successIndicatorsApi.delete(projectId, indicatorId);
      setIndicators(prev => prev.filter(ind => ind.id !== indicatorId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir indicador');
    }
  };

  const handleUpdateCurrentValue = async (indicatorId: number, currentValue: number) => {
    try {
      const response = await successIndicatorsApi.updateCurrentValue(projectId, indicatorId, currentValue);
      setIndicators(prev => prev.map(ind => ind.id === indicatorId ? response.data : ind));
      
      // Reload progress for this indicator
      if (showProgress) {
        const progressResponse = await successIndicatorsApi.getProgress(projectId, indicatorId);
        setIndicatorProgress(prev => ({ ...prev, [indicatorId]: progressResponse.data }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao atualizar valor atual');
    }
  };

  const resetForm = () => {
    setFormData({
      indicatorName: '',
      indicatorDescription: '',
      indicatorType: IndicatorType.QUANTITATIVE,
      measurementUnit: '',
      baselineValue: undefined,
      targetValue: undefined,
      currentValue: undefined,
      measurementFrequency: 'monthly',
      dataSource: '',
      verificationMethod: '',
      isPrimaryIndicator: false,
    });
    setEditingIndicator(null);
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'on_track': return 'bg-green-100 text-green-800';
      case 'at_risk': return 'bg-yellow-100 text-yellow-800';
      case 'off_track': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressText = (status: string) => {
    switch (status) {
      case 'on_track': return 'No Prazo';
      case 'at_risk': return 'Em Risco';
      case 'off_track': return 'Atrasado';
      default: return 'Indefinido';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-gray-600">Carregando indicadores...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <ChartBarIcon className="h-6 w-6 mr-2 text-primary-600" />
            Indicadores de Sucesso
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Defina e acompanhe os indicadores que demonstram o sucesso do projeto
          </p>
        </div>
        
        {isEditable && (
          <Button
            onClick={() => setShowAddForm(true)}
            className="flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Novo Indicador
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <Select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          options={[
            { value: 'all', label: 'Todos os tipos' },
            ...INDICATOR_TYPES,
          ]}
          className="w-48"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="text-red-800 text-sm">{error}</div>
          </div>
        </div>
      )}

      {/* Indicators List */}
      {indicators.length === 0 ? (
        <div className="text-center py-12">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900">{messages.projectSuccessIndicators.noIndicators}</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filterType !== 'all' 
              ? 'Nenhum indicador encontrado para o filtro selecionado.'
              : 'Comece criando seu primeiro indicador de sucesso.'
            }
          </p>
          {isEditable && filterType === 'all' && (
            <div className="mt-6">
              <Button onClick={() => setShowAddForm(true)}>
                <PlusIcon className="h-4 w-4 mr-2" />
                Criar Primeiro Indicador
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {indicators.map((indicator) => (
            <IndicatorCard
              key={indicator.id}
              indicator={indicator}
              progress={indicatorProgress[indicator.id]}
              showProgress={showProgress}
              isEditable={isEditable}
              onEdit={() => handleEdit(indicator)}
              onDelete={() => handleDelete(indicator.id)}
              onUpdateCurrentValue={(value) => handleUpdateCurrentValue(indicator.id, value)}
              getProgressColor={getProgressColor}
              getProgressText={getProgressText}
            />
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showAddForm && (
        <IndicatorForm
          formData={formData}
          setFormData={setFormData}
          isEditing={!!editingIndicator}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowAddForm(false);
            resetForm();
          }}
        />
      )}
    </div>
  );
}; 