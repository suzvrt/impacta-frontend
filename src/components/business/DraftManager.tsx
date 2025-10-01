import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useToastContext } from '../ui';
import { ProjectResponse } from '../../services/projectApi';
import { useDrafts } from '../../hooks/useDrafts';
import { messages } from '../../i18n/messages';


interface DraftManagerProps {
  onContinueEdit?: (draft: ProjectResponse) => void;
}

export const DraftManager: React.FC<DraftManagerProps> = ({ onContinueEdit }) => {
  const navigate = useNavigate();
  const toast = useToastContext();
  const { drafts, isLoading, error, deleteDraft, submitDraft } = useDrafts();
  const [operationInProgress, setOperationInProgress] = useState<{ [key: number]: string }>({});

  const handleContinueEdit = (draft: ProjectResponse) => {
    if (onContinueEdit) {
      onContinueEdit(draft);
    } else {
      navigate(`/projects/${draft.id}/management`);
    }
  };

  const handleSubmitDraft = async (draft: ProjectResponse) => {
    const confirmSubmit = window.confirm(
      `Tem certeza que deseja submeter o projeto "${draft.name}" para avaliação? Você não poderá mais editá-lo após a submissão.`
    );
    
    if (!confirmSubmit) return;

    setOperationInProgress(prev => ({ ...prev, [draft.id]: 'submitting' }));
    
    try {
      const submitted = await submitDraft(draft.id);
      if (submitted) {
        toast.success('Projeto Submetido', 'Projeto submetido com sucesso! Agora ele passará pela avaliação.');
      }
    } catch (error) {
      console.error('Error submitting draft:', error);
      toast.error('Erro ao Submeter', 'Não foi possível submeter o projeto. Tente novamente.');
    } finally {
      setOperationInProgress(prev => {
        const newState = { ...prev };
        delete newState[draft.id];
        return newState;
      });
    }
  };

  const handleDeleteDraft = async (draft: ProjectResponse) => {
    const confirmDelete = window.confirm(
      `Tem certeza que deseja excluir o rascunho "${draft.name}"? Esta ação não pode ser desfeita.`
    );
    
    if (!confirmDelete) return;

    setOperationInProgress(prev => ({ ...prev, [draft.id]: 'deleting' }));
    
    try {
      const deleted = await deleteDraft(draft.id);
      if (deleted) {
        toast.success('Rascunho Excluído', 'O rascunho foi excluído com sucesso.');
      }
    } catch (error) {
      console.error('Error deleting draft:', error);
      toast.error('Erro ao Excluir', 'Não foi possível excluir o rascunho. Tente novamente.');
    } finally {
      setOperationInProgress(prev => {
        const newState = { ...prev };
        delete newState[draft.id];
        return newState;
      });
    }
  };

  const formatLastUpdated = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Agora mesmo';
    if (diffInMinutes < 60) return `${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''} atrás`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hora${diffInHours > 1 ? 's' : ''} atrás`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} dia${diffInDays > 1 ? 's' : ''} atrás`;
    
    return date.toLocaleDateString('pt-BR');
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Carregando rascunhos...</span>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <div className="text-red-600 mb-2">✗ {error}</div>
          <Button 
            variant="secondary" 
            onClick={() => window.location.reload()}
          >
            Tentar Novamente
          </Button>
        </div>
      </Card>
    );
  }

  if (drafts.length === 0) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <div className="text-gray-500 mb-4">
            Você ainda não tem rascunhos salvos
          </div>
          <p className="text-sm text-gray-400">
            Seus rascunhos de projetos aparecerão aqui para que você possa continuar editando mais tarde.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{messages.drafts.title}</h2>
        <p className="text-sm text-gray-600">
          Continue trabalhando nos seus projetos salvos ou submeta-os para avaliação.
        </p>
      </div>

      {drafts.map((draft) => (
        <Card key={draft.id} className="p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {draft.name || 'Projeto sem título'}
              </h3>
              
              {draft.executiveSummary && (
                <p className="text-gray-600 mb-3 line-clamp-2">
                  {draft.executiveSummary}
                </p>
              )}

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>
                  • {draft.projectCity && draft.projectState 
                    ? `${draft.projectCity}, ${draft.projectState}` 
                    : 'Localização não definida'}
                </span>
                {draft.primaryImpactArea && (
                  <span>
                    • {draft.primaryImpactArea}
                  </span>
                )}
                <span>
                  • Atualizado {formatLastUpdated(draft.updatedAt)}
                </span>
              </div>

              {draft.totalAmountRequested > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                  Valor solicitado: R$ {draft.totalAmountRequested.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
              )}
            </div>

            <div className="flex flex-col space-y-2 ml-4">
              <Button
                onClick={() => handleContinueEdit(draft)}
                variant="primary"
                disabled={!!operationInProgress[draft.id]}
                className="whitespace-nowrap"
              >
                                    Continuar Editando
              </Button>
              
              <Button
                onClick={() => handleSubmitDraft(draft)}
                variant="secondary"
                disabled={!!operationInProgress[draft.id]}
                className="whitespace-nowrap"
              >
                {operationInProgress[draft.id] === 'submitting' ? 'Submetendo...' : 'Submeter'}
              </Button>
              
              <Button
                onClick={() => handleDeleteDraft(draft)}
                variant="outline"
                disabled={!!operationInProgress[draft.id]}
                className="whitespace-nowrap text-red-600 border-red-300 hover:bg-red-50"
              >
                                  {operationInProgress[draft.id] === 'deleting' ? 'Excluindo...' : 'Excluir'}
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}; 