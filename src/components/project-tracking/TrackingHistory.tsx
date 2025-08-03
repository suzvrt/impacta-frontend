import { useState } from 'react';
import { designSystem } from '../../styles/components';

interface TrackingChange {
  id: number;
  changeType: string;
  changeDescription: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  createdAt: string;
  user: {
    id: number;
    name: string;
    email: string;
  } | null;
}

interface TrackingHistoryProps {
  trackingHistory: TrackingChange[];
  isLoading: boolean;
  onRefresh: () => Promise<void>;
}

const getChangeTypeIcon = (changeType: string) => {
  switch (changeType) {
    case 'milestone_status_update':
      return '🎯';
    case 'milestone_evidence_upload':
      return '📋';
    case 'external_investment_added':
      return '💰';
    case 'external_investment_updated':
      return '✏️';
    case 'external_investment_removed':
      return '🗑️';
    case 'document_upload':
      return '📄';
    case 'bulk_save':
      return '💾';
    default:
      return '📝';
  }
};

const getChangeTypeLabel = (changeType: string) => {
  switch (changeType) {
    case 'milestone_status_update':
      return 'Atualização de Marco';
    case 'milestone_evidence_upload':
      return 'Upload de Evidência';
    case 'external_investment_added':
      return 'Investimento Adicionado';
    case 'external_investment_updated':
      return 'Investimento Atualizado';
    case 'external_investment_removed':
      return 'Investimento Removido';
    case 'document_upload':
      return 'Upload de Documento';
    case 'bulk_save':
      return 'Salvamento em Lote';
    default:
      return 'Alteração';
  }
};

export function TrackingHistory({ 
  trackingHistory, 
  isLoading, 
  onRefresh 
}: TrackingHistoryProps) {
  const [filter, setFilter] = useState<string>('all');
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  const toggleExpanded = (id: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const filteredHistory = trackingHistory.filter(change => {
    if (filter === 'all') return true;
    return change.changeType === filter;
  });

  const changeTypes = Array.from(new Set(trackingHistory.map(change => change.changeType)));

  if (isLoading) {
    return (
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="ml-3">Carregando histórico...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            🕒 Histórico de Alterações
          </h3>
          <p className="text-gray-600">
            Acompanhe todas as mudanças realizadas no projeto
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          disabled={isLoading}
        >
          🔄 Atualizar
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              filter === 'all'
                ? 'bg-navy-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Todos ({trackingHistory.length})
          </button>
          {changeTypes.map(type => {
            const count = trackingHistory.filter(change => change.changeType === type).length;
            return (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  filter === type
                    ? 'bg-navy-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {getChangeTypeIcon(type)} {getChangeTypeLabel(type)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>Nenhuma alteração encontrada para o filtro selecionado.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((change) => (
            <div
              key={change.id}
              className={`${designSystem.card.base} border-l-4 border-l-navy-500`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{getChangeTypeIcon(change.changeType)}</span>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {getChangeTypeLabel(change.changeType)}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {new Date(change.createdAt).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700">
                    {change.changeDescription}
                  </p>

                  {change.user && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-sm text-gray-600">Por:</span>
                      <span className="text-sm font-medium text-navy-700">
                        {change.user.name}
                      </span>
                    </div>
                  )}
                </div>

                {(change.oldValues || change.newValues) && (
                  <button
                    onClick={() => toggleExpanded(change.id)}
                    className="ml-4 p-2 text-gray-500 hover:text-navy-600 transition-colors"
                    title="Ver detalhes"
                  >
                    {expandedItems.has(change.id) ? '⬆️' : '⬇️'}
                  </button>
                )}
              </div>

              {/* Expanded Details */}
              {expandedItems.has(change.id) && (change.oldValues || change.newValues) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {change.oldValues && Object.keys(change.oldValues).length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-2">
                          Valores Anteriores:
                        </h5>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                          <pre className="text-sm text-red-700 whitespace-pre-wrap">
                            {JSON.stringify(change.oldValues, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                    
                    {change.newValues && Object.keys(change.newValues).length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-2">
                          Novos Valores:
                        </h5>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <pre className="text-sm text-green-700 whitespace-pre-wrap">
                            {JSON.stringify(change.newValues, null, 2)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}