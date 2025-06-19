import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { designSystem } from '../../styles/components';
import { DocumentResponse } from '../../services/projectApi';

interface DocumentCardProps {
  documents: DocumentResponse[];
  className?: string;
}

// Helper function to get file icon based on MIME type
const getFileIcon = (mimeType: string): string => {
  if (mimeType.includes('pdf')) return '📄';
  if (mimeType.includes('word')) return '📝';
  if (mimeType.includes('excel') || mimeType.includes('sheet')) return '📊';
  if (mimeType.includes('powerpoint') || mimeType.includes('presentation')) return '📋';
  if (mimeType.includes('image')) return '🖼️';
  if (mimeType.includes('zip') || mimeType.includes('rar')) return '📦';
  if (mimeType.includes('text')) return '📄';
  return '📄';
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
  className = '' 
}) => {
  if (!documents || documents.length === 0) {
    return null;
  }

  const handleDownload = (document: DocumentResponse) => {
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
    <Card className={`p-6 ${className}`}>
      <div className="space-y-6">
        {/* Section Header */}
        <div className="border-b border-gray-200 pb-4">
          <h3 className={`${designSystem.heading.h3} mb-2`}>
            Documentos do Projeto
          </h3>
          <p className="text-navy-600">
            {documents.length} documento{documents.length !== 1 ? 's' : ''} disponível{documents.length !== 1 ? 'eis' : ''}
          </p>
        </div>

        {/* Document List */}
        <div className="space-y-4">
          {documents.map((document) => (
            <div
              key={document.id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-navy-300 transition-colors"
            >
              {/* Document Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3 flex-1">
                  <div className="text-2xl">
                    {getFileIcon(document.mimeType || '')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate leading-tight">
                      {document.documentName}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm text-gray-500">
                        {getFileTypeLabel(document.mimeType || '')}
                      </span>
                      {document.fileSizeBytes && (
                        <>
                          <span className="text-gray-300">•</span>
                          <span className="text-sm text-gray-500">
                            {formatFileSize(document.fileSizeBytes)}
                          </span>
                        </>
                      )}
                      {document.version && (
                        <>
                          <span className="text-gray-300">•</span>
                          <span className="text-sm text-gray-500">
                            v{document.version}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  size="small"
                  variant="outline"
                  onClick={() => handleDownload(document)}
                  className="ml-4 flex-shrink-0"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </Button>
              </div>

              {/* Document Metadata */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary" size="sm">
                  {formatDocumentType(document.documentType)}
                </Badge>
                
                {document.isPublic && (
                  <Badge variant="success" size="sm">
                    Público
                  </Badge>
                )}
                
                {!document.isPublic && (
                  <Badge variant="warning" size="sm">
                    Privado
                  </Badge>
                )}
              </div>

              {/* Description */}
              {document.description && (
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  {document.description}
                </p>
              )}

              {/* Upload Info */}
              <div className="text-xs text-gray-500 flex items-center space-x-4">
                <span>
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
              <p className="text-sm text-blue-800">
                Documentos marcados como "Público" estão disponíveis para visualização por investidores. 
                Documentos "Privados" são visíveis apenas para a organização e administradores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}; 