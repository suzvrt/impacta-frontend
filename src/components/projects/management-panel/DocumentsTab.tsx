import React, { useState, useRef } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Label } from '../../ui/Label';
import { AdvancedSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/AdvancedSelect';
import { Textarea } from '../../ui/Textarea';
import { Modal } from '../../ui/Modal';
import { Badge } from '../../ui/Badge';
import { ProjectDocument, ProjectMilestone } from '../../../interfaces/ProjectManagement';
import { projectManagementApi } from '../../../services/projectManagementApi';
import { useToast } from '../../../hooks/useToast';
import { useAuth } from '../../auth';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { DocumentIcon, TrashIcon, ArrowDownTrayIcon, PlusIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface DocumentsTabProps {
  projectId: number;
  documents: ProjectDocument[];
  milestones: ProjectMilestone[];
  onDataUpdate: () => void;
}

const DOCUMENT_TYPES = [
  { value: 'project_proposal', label: 'Proposta do Projeto' },
  { value: 'budget_spreadsheet', label: 'Planilha Orçamentária' },
  { value: 'timeline_chart', label: 'Cronograma' },
  { value: 'partnership_agreement', label: 'Acordo de Parceria' },
  { value: 'technical_specification', label: 'Especificação Técnica' },
  { value: 'legal_document', label: 'Documento Legal' },
  { value: 'impact_assessment', label: 'Avaliação de Impacto' },
  { value: 'risk_analysis', label: 'Análise de Riscos' },
  { value: 'sustainability_plan', label: 'Plano de Sustentabilidade' },
  { value: 'monitoring_plan', label: 'Plano de Monitoramento' },
  { value: 'other', label: 'Outro' },
];

export const DocumentsTab: React.FC<DocumentsTabProps> = ({ 
  projectId, 
  documents, 
  milestones, 
  onDataUpdate 
}) => {
  const { showToast } = useToast();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [validating, setValidating] = useState<number | null>(null);
  
  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';
  
  // Upload form state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentName, setDocumentName] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [description, setDescription] = useState('');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('');


  const getMilestoneName = (milestoneId?: number) => {
    if (!milestoneId) return null;
    const milestone = milestones.find(m => m.id === milestoneId);
    return milestone ? milestone.milestoneName : 'Marco não encontrado';
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!documentName) {
        setDocumentName(file.name);
      }
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !documentName || !documentType) {
      showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }

    try {
      setUploading(true);
      
      await projectManagementApi.uploadDocument(projectId, selectedFile, {
        documentName,
        documentType,
        description: description.trim() || undefined,
        milestoneId: selectedMilestoneId ? parseInt(selectedMilestoneId, 10) : undefined,
      });
      
      showToast('Documento enviado com sucesso', 'success');
      onDataUpdate();
      handleCloseUploadModal();
    } catch (error) {
      console.error('Error uploading document:', error);
      showToast('Erro ao enviar documento', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (documentId: number) => {
    if (!confirm('Tem certeza que deseja excluir este documento?')) {
      return;
    }

    try {
      setDeleting(documentId);
      await projectManagementApi.deleteDocument(documentId);
      showToast('Documento excluído com sucesso', 'success');
      onDataUpdate();
    } catch (error) {
      console.error('Error deleting document:', error);
      showToast('Erro ao excluir documento', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const handleDownload = (document: ProjectDocument) => {
    // Open document URL in new tab for download
    window.open(document.documentUrl, '_blank');
  };

  const handleValidateDocument = async (documentId: number, status: 'approved' | 'rejected') => {
    try {
      setValidating(documentId);
      
      // Here you would call an API endpoint to validate the document
      // For now, we'll just show a success message
      const statusText = status === 'approved' ? 'aprovado' : 'rejeitado';
      showToast(`Documento ${statusText} com sucesso`, 'success');
      onDataUpdate();
    } catch (error) {
      console.error('Error validating document:', error);
      showToast('Erro ao validar documento', 'error');
    } finally {
      setValidating(null);
    }
  };

  const handleCloseUploadModal = () => {
    setIsUploadModalOpen(false);
    setSelectedFile(null);
    setDocumentName('');
    setDocumentType('');
    setDescription('');
    setSelectedMilestoneId('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const groupedDocuments = documents.reduce((acc, doc) => {
    const key = doc.milestoneId ? `milestone-${doc.milestoneId}` : 'general';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(doc);
    return acc;
  }, {} as Record<string, ProjectDocument[]>);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Documentos do Projeto
          </h3>
          <Button
            variant="primary"
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2"
          >
            <PlusIcon className="h-4 w-4" />
            Enviar Documento
          </Button>
        </div>

        <div className="space-y-6">
          {/* General Documents */}
          {groupedDocuments.general && (
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Documentos Gerais</h4>
              <div className="space-y-3">
                {groupedDocuments.general.map((document) => (
                  <DocumentCard
                    key={document.id}
                    document={document}
                    onDownload={handleDownload}
                    onDelete={handleDelete}
                    onValidate={handleValidateDocument}
                    deleting={deleting === document.id}
                    validating={validating === document.id}
                    isAdmin={isAdmin}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Milestone Documents */}
          {Object.entries(groupedDocuments)
            .filter(([key]) => key.startsWith('milestone-'))
            .map(([key, docs]) => {
              const milestoneId = parseInt(key.replace('milestone-', ''), 10);
              const milestoneName = getMilestoneName(milestoneId);
              
              return (
                <div key={key}>
                  <h4 className="font-medium text-gray-900 mb-3">
                    Documentos do Marco: {milestoneName}
                  </h4>
                  <div className="space-y-3">
                    {docs.map((document) => (
                      <DocumentCard
                        key={document.id}
                        document={document}
                        onDownload={handleDownload}
                        onDelete={handleDelete}
                        onValidate={handleValidateDocument}
                        deleting={deleting === document.id}
                        validating={validating === document.id}
                        isAdmin={isAdmin}
                      />
                    ))}
                  </div>
                </div>
              );
            })}

          {documents.length === 0 && (
            <div className="text-center py-8">
              <DocumentIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">
                Nenhum documento enviado ainda.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Upload Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={handleCloseUploadModal}
        title="Enviar Documento"
      >
        <div className="space-y-4">
          <div>
            <Label htmlFor="file">Arquivo *</Label>
            <input
              ref={fileInputRef}
              id="file"
              type="file"
              onChange={handleFileSelect}
              className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-navy-50 file:text-navy-700 hover:file:bg-navy-100"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif"
            />
            {selectedFile && (
              <p className="text-sm text-gray-600 mt-1">
                Arquivo selecionado: {selectedFile.name} ({formatFileSize(selectedFile.size)})
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="documentName">Nome do Documento *</Label>
            <Input
              id="documentName"
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
              placeholder="Ex: Contrato de Parceria.pdf"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="documentType">Tipo do Documento *</Label>
            <AdvancedSelect value={documentType} onValueChange={setDocumentType}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                {DOCUMENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </AdvancedSelect>
          </div>

          <div>
            <Label htmlFor="milestone">Vincular a Marco (opcional)</Label>
            <AdvancedSelect value={selectedMilestoneId} onValueChange={setSelectedMilestoneId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um marco" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Nenhum marco</SelectItem>
                {milestones.map((milestone) => (
                  <SelectItem key={milestone.id} value={milestone.id.toString()}>
                    {milestone.milestoneName}
                  </SelectItem>
                ))}
              </SelectContent>
            </AdvancedSelect>
          </div>

          <div>
            <Label htmlFor="description">Descrição (opcional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Adicione uma descrição do documento..."
              rows={3}
              className="mt-1"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleCloseUploadModal}
              disabled={uploading}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={handleUpload}
              disabled={uploading || !selectedFile || !documentName || !documentType}
            >
              {uploading ? 'Enviando...' : 'Enviar'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

interface DocumentCardProps {
  document: ProjectDocument;
  onDownload: (document: ProjectDocument) => void;
  onDelete: (documentId: number) => void;
  onValidate?: (documentId: number, status: 'approved' | 'rejected') => void;
  deleting: boolean;
  validating?: boolean;
  isAdmin?: boolean;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ 
  document, 
  onDownload, 
  onDelete, 
  onValidate,
  deleting,
  validating,
  isAdmin = false
}) => {
  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getDocumentTypeLabel = (type: string) => {
    const DOCUMENT_TYPES = [
      { value: 'project_proposal', label: 'Proposta do Projeto' },
      { value: 'budget_spreadsheet', label: 'Planilha Orçamentária' },
      { value: 'timeline_chart', label: 'Cronograma' },
      { value: 'partnership_agreement', label: 'Acordo de Parceria' },
      { value: 'technical_specification', label: 'Especificação Técnica' },
      { value: 'legal_document', label: 'Documento Legal' },
      { value: 'impact_assessment', label: 'Avaliação de Impacto' },
      { value: 'risk_analysis', label: 'Análise de Riscos' },
      { value: 'sustainability_plan', label: 'Plano de Sustentabilidade' },
      { value: 'monitoring_plan', label: 'Plano de Monitoramento' },
      { value: 'other', label: 'Outro' },
    ];
    
    const docType = DOCUMENT_TYPES.find(dt => dt.value === type);
    return docType ? docType.label : type;
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <DocumentIcon className="h-5 w-5 text-gray-400" />
            <h5 className="font-medium text-gray-900">
              {document.documentName}
            </h5>
            <Badge variant="secondary">
              {getDocumentTypeLabel(document.documentType)}
            </Badge>
            {document.isPublic && (
              <Badge className="bg-green-100 text-green-800">
                Público
              </Badge>
            )}
          </div>
          
          {document.description && (
            <p className="text-sm text-gray-600 mb-2">
              {document.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Versão: {document.version}</span>
            <span>Tamanho: {formatFileSize(document.fileSizeBytes)}</span>
            <span>
              Enviado em: {format(new Date(document.uploadedAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 ml-4">
          <Button
            variant="outline"
            size="small"
            onClick={() => onDownload(document)}
            icon={<ArrowDownTrayIcon className="h-4 w-4" />}
            iconPosition="left"
          >
            Baixar
          </Button>
          
          {isAdmin && onValidate && (
            <>
              <Button
                variant="outline"
                size="small"
                onClick={() => onValidate(document.id, 'approved')}
                disabled={validating}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                icon={<CheckIcon className="h-4 w-4" />}
                iconPosition="left"
              >
                {validating ? 'Validando...' : 'Aprovar'}
              </Button>
              
              <Button
                variant="outline"
                size="small"
                onClick={() => onValidate(document.id, 'rejected')}
                disabled={validating}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                icon={<XMarkIcon className="h-4 w-4" />}
                iconPosition="left"
              >
                {validating ? 'Validando...' : 'Rejeitar'}
              </Button>
            </>
          )}
          
          <Button
            variant="outline"
            size="small"
            onClick={() => onDelete(document.id)}
            disabled={deleting}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
            icon={<TrashIcon className="h-4 w-4" />}
            iconPosition="left"
          >
            {deleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </div>
    </div>
  );
};
