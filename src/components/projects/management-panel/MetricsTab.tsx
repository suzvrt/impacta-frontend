import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Label } from '../../ui/Label';
import { Progress } from '../../ui/Progress';
import { ProjectMetricProgress } from '../../../interfaces/ProjectManagement';
import { projectManagementApi } from '../../../services/projectManagementApi';
import { useToast } from '../../../hooks/useToast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface MetricsTabProps {
  projectId: number;
  metricProgress: ProjectMetricProgress[];
  onDataUpdate: () => void;
}

export const MetricsTab: React.FC<MetricsTabProps> = ({ 
  projectId, 
  metricProgress, 
  onDataUpdate 
}) => {
  const { showToast } = useToast();
  const [editingMetrics, setEditingMetrics] = useState<Record<string, { currentValue: number; targetValue: number }>>({});
  const [loading, setLoading] = useState(false);
  const [showAddMetric, setShowAddMetric] = useState(false);
  const [newMetric, setNewMetric] = useState({
    metricKey: '',
    currentValue: 0,
    targetValue: 0,
    unit: ''
  });

  // Initialize editing state
  React.useEffect(() => {
    const initialEditingState: Record<string, { currentValue: number; targetValue: number }> = {};
    metricProgress.forEach(metric => {
      initialEditingState[metric.metricKey] = {
        currentValue: metric.currentValue,
        targetValue: metric.targetValue,
      };
    });
    setEditingMetrics(initialEditingState);
  }, [metricProgress]);

  const handleValueChange = (metricKey: string, field: 'currentValue' | 'targetValue', value: string) => {
    const numericValue = parseFloat(value) || 0;
    setEditingMetrics(prev => ({
      ...prev,
      [metricKey]: {
        ...prev[metricKey],
        [field]: numericValue,
      },
    }));
  };

  const handleSaveMetrics = async () => {
    try {
      setLoading(true);
      
      const metricsToUpdate = Object.entries(editingMetrics).map(([metricKey, values]) => ({
        metricKey,
        currentValue: values.currentValue,
        targetValue: values.targetValue,
      }));

      await projectManagementApi.updateMetricProgress(projectId, {
        metrics: metricsToUpdate,
      });
      
      showToast('Métricas atualizadas com sucesso', 'success');
      onDataUpdate();
    } catch (error) {
      console.error('Error updating metrics:', error);
      showToast('Erro ao atualizar métricas', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMetric = async () => {
    if (!newMetric.metricKey.trim()) {
      showToast('Nome da métrica é obrigatório', 'error');
      return;
    }

    try {
      setLoading(true);
      
      await projectManagementApi.updateMetricProgress(projectId, {
        metrics: [{
          metricKey: newMetric.metricKey,
          currentValue: newMetric.currentValue,
          targetValue: newMetric.targetValue,
        }],
      });
      
      showToast('Nova métrica adicionada com sucesso', 'success');
      setNewMetric({ metricKey: '', currentValue: 0, targetValue: 0, unit: '' });
      setShowAddMetric(false);
      onDataUpdate();
    } catch (error) {
      console.error('Error adding metric:', error);
      showToast('Erro ao adicionar métrica', 'error');
    } finally {
      setLoading(false);
    }
  };


  const getProgressLabel = (percentage: number) => {
    if (percentage >= 100) return 'Meta Atingida';
    if (percentage >= 75) return 'Bom Progresso';
    if (percentage >= 50) return 'Progresso Moderado';
    return 'Necessita Atenção';
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Métricas de Impacto
          </h3>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowAddMetric(!showAddMetric)}
            >
              {showAddMetric ? 'Cancelar' : 'Adicionar Métrica'}
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveMetrics}
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Salvar Progresso'}
            </Button>
          </div>
        </div>

        {/* Add New Metric Form */}
        {showAddMetric && (
          <div className="border border-blue-200 rounded-lg p-4 bg-blue-50 mb-6">
            <h4 className="font-medium text-gray-900 mb-4">Adicionar Nova Métrica</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="new-metric-key">Nome da Métrica</Label>
                <Input
                  id="new-metric-key"
                  value={newMetric.metricKey}
                  onChange={(e) => setNewMetric(prev => ({ ...prev, metricKey: e.target.value }))}
                  placeholder="Ex: Famílias capacitadas"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="new-metric-unit">Unidade</Label>
                <Input
                  id="new-metric-unit"
                  value={newMetric.unit}
                  onChange={(e) => setNewMetric(prev => ({ ...prev, unit: e.target.value }))}
                  placeholder="Ex: famílias, kg, litros, unidades"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="new-metric-current">Valor Atual</Label>
                <Input
                  id="new-metric-current"
                  type="number"
                  value={String(newMetric.currentValue)}
                  onChange={(e) => setNewMetric(prev => ({ ...prev, currentValue: parseFloat(e.target.value) || 0 }))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="new-metric-target">Meta</Label>
                <Input
                  id="new-metric-target"
                  type="number"
                  value={String(newMetric.targetValue)}
                  onChange={(e) => setNewMetric(prev => ({ ...prev, targetValue: parseFloat(e.target.value) || 0 }))}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddMetric(false);
                  setNewMetric({ metricKey: '', currentValue: 0, targetValue: 0, unit: '' });
                }}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={handleAddMetric}
                disabled={loading}
              >
                {loading ? 'Adicionando...' : 'Adicionar Métrica'}
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {metricProgress.map((metric) => {
            const editingMetric = editingMetrics[metric.metricKey];
            const progressPercentage = editingMetric 
              ? (editingMetric.currentValue / editingMetric.targetValue) * 100
              : metric.progressPercentage;

            return (
              <div key={metric.id} className="border border-gray-200 rounded-lg p-4">
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    {metric.metricKey}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`current-${metric.id}`}>
                        Valor Atual
                      </Label>
                      <div className="flex">
                        <Input
                          id={`current-${metric.id}`}
                          type="number"
                          value={String(editingMetric?.currentValue || 0)}
                          onChange={(e) => handleValueChange(metric.metricKey, 'currentValue', e.target.value)}
                          className="mt-1 rounded-r-none"
                        />
                        <div className="mt-1 px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md text-sm text-gray-600 flex items-center">
                          {newMetric.unit || 'unidades'}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor={`target-${metric.id}`}>
                        Meta
                      </Label>
                      <div className="flex">
                        <Input
                          id={`target-${metric.id}`}
                          type="number"
                          value={String(editingMetric?.targetValue || 0)}
                          onChange={(e) => handleValueChange(metric.metricKey, 'targetValue', e.target.value)}
                          className="mt-1 rounded-r-none"
                        />
                        <div className="mt-1 px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md text-sm text-gray-600 flex items-center">
                          {newMetric.unit || 'unidades'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Progresso: {progressPercentage.toFixed(1)}%
                    </span>
                    <span className={`text-sm font-medium ${
                      progressPercentage >= 100 ? 'text-green-600' :
                      progressPercentage >= 75 ? 'text-blue-600' :
                      progressPercentage >= 50 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {getProgressLabel(progressPercentage)}
                    </span>
                  </div>
                  
                  <Progress 
                    value={Math.min(progressPercentage, 100)} 
                    className="h-2"
                  />
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>
                      {editingMetric?.currentValue || 0} de {editingMetric?.targetValue || 0}
                    </span>
                    <span>
                      Atualizado em: {format(new Date(metric.updatedAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {metricProgress.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">
                Nenhuma métrica definida para este projeto.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Summary Card */}
      {metricProgress.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Resumo das Métricas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-navy-700 mb-2">
                {metricProgress.length}
              </div>
              <div className="text-sm text-gray-600">Métricas Total</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-navy-700 mb-2">
                {metricProgress.filter(m => m.progressPercentage >= 100).length}
              </div>
              <div className="text-sm text-gray-600">Metas Atingidas</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-navy-700 mb-2">
                {metricProgress.length > 0 
                  ? (metricProgress.reduce((sum, m) => sum + m.progressPercentage, 0) / metricProgress.length).toFixed(1)
                  : 0
                }%
              </div>
              <div className="text-sm text-gray-600">Progresso Médio</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
