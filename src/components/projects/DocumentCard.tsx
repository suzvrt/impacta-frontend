import React from 'react';
import { 
  DocumentIcon, 
  TableCellsIcon, 
  PresentationChartBarIcon, 
  PhotoIcon, 
  ArchiveBoxIcon,
  ArrowDownTrayIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToastContext } from '../ui';
import { designSystem } from '../../styles/components';
import { DocumentResponse } from '../../services/projectApi';
import { tokenManager } from '../../services/authApi';
import type { User } from '../../interfaces/Auth';

interface DocumentCardProps {
  documents: DocumentResponse[];
  className?: string;
  projectOwnerId?: number; // The company ID that owns the project
}

// Helper function to check if user can see private documents
const canViewPrivateDocuments = (user: User | null, projectOwnerId?: number): boolean => {
  if (!user) return false;
  
  // Admins and super admins can see all documents
  if (user.role === 'admin' || user.role === 'super_admin') {
    return true;
  }
  
  // Company users can only see private documents from their own projects
  if (user.role === 'company' && projectOwnerId) {
    return user.companyId === projectOwnerId;
  }
  
  return false;
};

// Helper function to filter documents based on user permissions
const filterDocumentsByPermission = (documents: DocumentResponse[], user: User | null, projectOwnerId?: number): DocumentResponse[] => {
  // If no projectOwnerId is provided, we can't determine ownership
  // This typically happens in admin contexts where all documents should be visible
  if (projectOwnerId === undefined) {
    return documents; // Return all documents for admin review contexts
  }
  
  const canSeePrivate = canViewPrivateDocuments(user, projectOwnerId);
  
  return documents.filter(document => {
    // Public documents are visible to everyone
    if (document.isPublic) {
      return true;
    }
    
    // Private documents are only visible if user has permission
    return canSeePrivate;
  });
};

// Helper function to get file icon based on MIME type
const getFileIcon = (mimeType: string): React.ReactNode => {
  const iconClass = "w-5 h-5 text-navy-600";
  
  if (mimeType.includes('pdf')) return <DocumentIcon className={iconClass} />;
  if (mimeType.includes('word')) return <DocumentIcon className={iconClass} />;
  if (mimeType.includes('excel') || mimeType.includes('sheet')) return <TableCellsIcon className={iconClass} />;
  if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return <PresentationChartBarIcon className={iconClass} />;
  if (mimeType.includes('image')) return <PhotoIcon className={iconClass} />;
  if (mimeType.includes('zip') || mimeType.includes('rar')) return <ArchiveBoxIcon className={iconClass} />;
  if (mimeType.includes('text')) return <DocumentIcon className={iconClass} />;
  return <DocumentIcon className={iconClass} />;
};

// Helper function to get file type label
const getFileTypeLabel = (mimeType: string): string => {
  const typeMap: { [key: string]: string } = {
    'application/pdf': 'PDF',
    'application/msword': 'Word',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Word',
    'application/vnd.ms-excel': 'Excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Excel',
    'application/vnd.ms-powerpoint': 'PowerPoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PowerPoint',
    'image/jpeg': 'JPEG',
    'image/png': 'PNG',
    'image/gif': 'GIF',
    'text/plain': 'TXT',
    'application/zip': 'ZIP',
    'application/x-rar-compressed': 'RAR',
  };
  return typeMap[mimeType] || 'Arquivo';
};

// Helper function to format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 KB';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Helper function to format document type
const formatDocumentType = (type: string): string => {
  const typeMap: { [key: string]: string } = {
    'project_proposal': 'Proposta do Projeto',
    'budget_spreadsheet': 'Planilha Orçamentária',
    'timeline_chart': 'Cronograma de Execução',
    'partnership_agreement': 'Acordo de Parceria',
    'technical_specification': 'Especificação Técnica',
    'legal_document': 'Documento Legal',
    'impact_assessment': 'Avaliação de Impacto',
    'risk_analysis': 'Análise de Riscos',
    'sustainability_plan': 'Plano de Sustentabilidade',
    'monitoring_plan': 'Plano de Monitoramento',
    'other': 'Outro',
  };
  return typeMap[type] || type;
};

// Helper function to format upload date
const formatUploadDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const DocumentCard: React.FC<DocumentCardProps> = ({ 
  documents, 
  className = '',
  projectOwnerId
}) => {
  const toast = useToastContext();
  // Get current user to check permissions
  const currentUser = tokenManager.getUserData();
  
  // Filter documents based on user permissions
  const visibleDocuments = filterDocumentsByPermission(documents, currentUser, projectOwnerId);
  
  // Calculate document visibility stats
  const totalDocuments = documents.length;
  
  if (!visibleDocuments || visibleDocuments.length === 0) {
    return null;
  }

  const handleDownload = (document: DocumentResponse) => {
    // Only allow download if document has a file
    if (!document.documentUrl || document.documentUrl === '') {
      toast.warning('Documento Indisponível', 'Este documento ainda não tem um arquivo associado.');
      return;
    }

    // Create a download link
    const link = window.document.createElement('a');
    link.href = document.documentUrl;
    link.download = document.documentName;
    link.target = '_blank';
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  return (
    <Card className={`p-4 sm:p-6 ${className}`}>
      <div className="space-y-4 sm:space-y-6">
        {/* Section Header */}
        <div className="border-b border-gray-200 pb-3 sm:pb-4">
          <h3 className={`${designSystem.heading.h3} mb-2`}>
            Documentos do Projeto
          </h3>
          <p className="text-navy-600 text-sm sm:text-base">
            {visibleDocuments.length} documento{visibleDocuments.length !== 1 ? 's' : ''} disponíve{visibleDocuments.length !== 1 ? 'is' : 'l'}
          </p>
        </div>

        {/* Document List */}
        <div className="space-y-3 sm:space-y-4">
          {visibleDocuments.map((document) => (
            <div
              key={document.id}
              className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200 hover:border-navy-300 transition-colors"
            >
              {/* Document Header */}
              <div className="mb-3">
                {/* Document Info */}
                <div className="flex items-start space-x-3 mb-3 sm:mb-0">
                  <div className="flex-shrink-0">
                    {getFileIcon(document.mimeType || '')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 break-words leading-tight mb-1">
                      {document.documentName}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-sm text-gray-500">
                        {getFileTypeLabel(document.mimeType || '')}
                      </span>
                      {document.fileSizeBytes && (
                        <>
                          <span className="text-gray-300 hidden sm:inline">•</span>
                          <span className="text-sm text-gray-500">
                            {formatFileSize(document.fileSizeBytes)}
                          </span>
                        </>
                      )}
                      {document.version && (
                        <>
                          <span className="text-gray-300 hidden sm:inline">•</span>
                          <span className="text-sm text-gray-500">
                            v{document.version}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex justify-end sm:justify-start">
                  {document.documentUrl && document.documentUrl !== '' ? (
                    <Button
                      size="small"
                      variant="secondary"
                      onClick={() => handleDownload(document)}
                      icon={<ArrowDownTrayIcon className="w-4 h-4" />}
                      iconPosition="left"
                    >
                      Download
                    </Button>
                  ) : (
                    <Badge variant="warning" className="px-3 py-1">
                      <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
                      Aguardando arquivo
                    </Badge>
                  )}
                </div>
              </div>

              {/* Document Metadata */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary" size="sm" className="text-xs">
                  {formatDocumentType(document.documentType)}
                </Badge>
                
                {document.isPublic && (
                  <Badge variant="success" size="sm" className="text-xs">
                    Público
                  </Badge>
                )}
                
                {!document.isPublic && (
                  <Badge variant="warning" size="sm" className="text-xs">
                    Privado
                  </Badge>
                )}
              </div>

              {/* Description */}
              {document.description && (
                <p className="text-sm text-gray-600 mb-3 leading-relaxed break-words">
                  {document.description}
                </p>
              )}

              {/* Upload Info */}
              <div className="text-xs text-gray-500">
                <span className="block sm:inline">
                  Enviado em {formatUploadDate(document.uploadedAt)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <div className="text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">
                Sobre os documentos
              </h4>
              <div className="text-sm text-blue-800 space-y-1">
                <p>
                  Documentos marcados como "Público" estão disponíveis para visualização por investidores. 
                  Documentos "Privados" são visíveis apenas para a organização e administradores.
                </p>
                {totalDocuments > visibleDocuments.length && (
                  <p className="text-blue-700 font-medium">
                    {totalDocuments - visibleDocuments.length} documento{totalDocuments - visibleDocuments.length !== 1 ? 's' : ''} privado{totalDocuments - visibleDocuments.length !== 1 ? 's' : ''} não visíve{totalDocuments - visibleDocuments.length !== 1 ? 'is' : 'l'} para você.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}; 