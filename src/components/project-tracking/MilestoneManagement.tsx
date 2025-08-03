import React, { useState, useCallback } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Alert } from '../ui/Alert';

interface Milestone {
  id: number;
  title: string;
  description: string;
  status: string;
  dueDate: string;
  evidenceFileCount: number;
  lastStatusChange: string;
  lastUpdatedBy?: number;
  evidenceFiles: Array<{
    id: number;
    fileName: string;
    fileUrl: string;
    fileType: string;
    uploadedAt: string;
  }>;
}

interface MilestoneUpdate {
  milestoneId: number;
  status?: string;
  evidenceFiles?: File[];
}

interface MilestoneManagementProps {
  milestones: Milestone[];
  onMilestoneUpdate: (updates: MilestoneUpdate[]) => void;
}

const MILESTONE_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente', color: 'gray' },
  { value: 'in_progress', label: 'Em Andamento', color: 'blue' },
  { value: 'completed', label: 'Concluído', color: 'green' },
  { value: 'delayed', label: 'Atrasado', color: 'red' },
  { value: 'cancelled', label: 'Cancelado', color: 'gray' },
  { value: 'requires_review', label: 'Requer Revisão', color: 'yellow' },
];

const getStatusColor = (status: string) => {
  const statusOption = MILESTONE_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.color || 'gray';
};

const getStatusLabel = (status: string) => {
  const statusOption = MILESTONE_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.label || status;
};

export const MilestoneManagement: React.FC<MilestoneManagementProps> = ({ milestones, onMilestoneUpdate }) => {
  const [milestoneUpdates, setMilestoneUpdates] = useState<Record<number, MilestoneUpdate>>({});
  const [selectedFiles, setSelectedFiles] = useState<Record<number, File[]>>({});
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null);

  const handleStatusChange = useCallback((milestoneId: number, newStatus: string) => {
    setMilestoneUpdates(prev => ({
      ...prev,
      [milestoneId]: {
        ...prev[milestoneId],
        milestoneId,
        status: newStatus,
      },
    }));
  }, []);

  const handleFileSelect = useCallback((milestoneId: number, files: FileList | null) => {
    if (!files) return;
    
    const fileArray = Array.from(files);
    setSelectedFiles(prev => ({
      ...prev,
      [milestoneId]: [...(prev[milestoneId] || []), ...fileArray],
    }));
  }, []);

  const removeSelectedFile = useCallback((milestoneId: number, fileIndex: number) => {
    setSelectedFiles(prev => ({
      ...prev,
      [milestoneId]: prev[milestoneId]?.filter((_, index) => index !== fileIndex) || [],
    }));
  }, []);

  const toggleMilestoneExpansion = useCallback((milestoneId: number) => {
    setExpandedMilestone(prev => prev === milestoneId ? null : milestoneId);
  }, []);

  const hasChanges = Object.keys(milestoneUpdates).length > 0 || Object.keys(selectedFiles).length > 0;

  const getMilestoneUpdate = (milestoneId: number): MilestoneUpdate | null => {
    const statusUpdate = milestoneUpdates[milestoneId];
    const files = selectedFiles[milestoneId];
    
    if (!statusUpdate && !files?.length) return null;
    
    return {
      milestoneId,
      status: statusUpdate?.status,
      evidenceFiles: files,
    };
  };

  const getAllUpdates = (): MilestoneUpdate[] => {
    const allMilestoneIds = new Set([
      ...Object.keys(milestoneUpdates).map(Number),
      ...Object.keys(selectedFiles).map(Number),
    ]);
    
    return Array.from(allMilestoneIds)
      .map(id => getMilestoneUpdate(id))
      .filter((update): update is MilestoneUpdate => update !== null);
  };

  const handleSaveChanges = useCallback(() => {
    const updates = getAllUpdates();
    if (updates.length > 0) {
      onMilestoneUpdate(updates);
      setMilestoneUpdates({});
      setSelectedFiles({});
    }
  }, [onMilestoneUpdate]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Gerenciamento de Marcos</h2>
        {hasChanges && (
          <Button
            variant="primary"
            onClick={handleSaveChanges}
            className="ml-4"
          >
            Salvar Alterações
          </Button>
        )}
      </div>

      {hasChanges && (
        <Alert variant="info" title="Alterações pendentes">
          Você tem alterações não salvas. Clique em "Salvar Alterações" para persistir suas modificações.
        </Alert>
      )}
      
      <div className="grid gap-6">
        {milestones.map((milestone) => {
          const hasUpdates = milestoneUpdates[milestone.id] || selectedFiles[milestone.id]?.length;
          const isExpanded = expandedMilestone === milestone.id;
          
          return (
            <Card key={milestone.id} className={`p-6 ${hasUpdates ? 'ring-2 ring-navy ring-opacity-50' : ''}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold text-gray-900">{milestone.title}</h3>
                    {hasUpdates && (
                      <Badge variant="warning" size="sm">
                        Modificado
                      </Badge>
                    )}
                  </div>
                  <p className="text-gray-600 mt-1">{milestone.description}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge variant={getStatusColor(milestone.status) as any}>
                    {getStatusLabel(milestone.status)}
                  </Badge>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => toggleMilestoneExpansion(milestone.id)}
                  >
                    {isExpanded ? 'Ocultar' : 'Editar'}
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                <div>
                  <span className="font-medium">Data de Vencimento:</span>
                  <p>{new Date(milestone.dueDate).toLocaleDateString('pt-BR')}</p>
                </div>
                <div>
                  <span className="font-medium">Última Atualização:</span>
                  <p>{new Date(milestone.lastStatusChange).toLocaleDateString('pt-BR')}</p>
                </div>
                <div>
                  <span className="font-medium">Arquivos de Evidência:</span>
                  <p>{milestone.evidenceFileCount} arquivo(s)</p>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-gray-200 pt-4 space-y-4">
                  {/* Status Update */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status do Marco
                    </label>
                    <select
                      value={milestoneUpdates[milestone.id]?.status || milestone.status}
                      onChange={(e) => handleStatusChange(milestone.id, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
                    >
                      {MILESTONE_STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Evidence Files Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adicionar Evidências
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                        onChange={(e) => handleFileSelect(milestone.id, e.target.files)}
                        className="w-full"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        Formatos aceitos: PDF, DOC, DOCX, JPG, PNG, GIF (máx. 10MB por arquivo)
                      </p>
                    </div>
                  </div>

                  {/* Selected Files Preview */}
                  {selectedFiles[milestone.id]?.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Arquivos Selecionados
                      </label>
                      <div className="space-y-2">
                        {selectedFiles[milestone.id].map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">{file.name}</span>
                              <span className="text-xs text-gray-500">({formatFileSize(file.size)})</span>
                            </div>
                            <Button
                              variant="danger"
                              size="small"
                              onClick={() => removeSelectedFile(milestone.id, index)}
                            >
                              Remover
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Existing Evidence Files */}
                  {milestone.evidenceFiles.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Evidências Existentes
                      </label>
                      <div className="space-y-2">
                        {milestone.evidenceFiles.map((file) => (
                          <div key={file.id} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">{file.fileName}</span>
                              <span className="text-xs text-gray-500">
                                ({new Date(file.uploadedAt).toLocaleDateString('pt-BR')})
                              </span>
                            </div>
                            <a
                              href={file.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-navy hover:text-navy-dark text-sm"
                            >
                              Visualizar
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}; 