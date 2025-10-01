import React, { useState, useCallback, useRef } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { useToastContext } from '../../ui';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { type DocumentStepProps, DOCUMENT_TYPES } from './types';
import { 
  DocumentIcon, 
  TableCellsIcon, 
  PresentationChartBarIcon, 
  PhotoIcon, 
  ArchiveBoxIcon, 
  Cog6ToothIcon, 
  CalendarIcon, 
  ChartBarIcon, 
  ExclamationTriangleIcon 
} from '@heroicons/react/24/outline';

interface DocumentPreview {
  file: File;
  id: string;
  document_name: string;
  document_type: string;
  description: string;
  is_public: boolean;
  version: string;
  sizeFormatted: string;
  icon: React.ReactNode;
}

export const DocumentStep: React.FC<DocumentStepProps> = ({
  formData,
  errors,
  touched,
  onDocumentChange,
  onAddDocument,
  onRemoveDocument,
}) => {
  const toast = useToastContext();
  const [documents, setDocuments] = useState<DocumentPreview[]>(
    formData.documents.map((doc, index) => ({
      file: doc.file || new File([], doc.document_name),
      id: `doc-${index}`,
      document_name: doc.document_name,
      document_type: doc.document_type,
      description: doc.description,
      is_public: doc.is_public,
      version: doc.version,
      sizeFormatted: doc.file ? formatFileSize(doc.file.size) : '0 KB',
      icon: getFileIcon(doc.document_type, doc.file?.type),
    }))
  );
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxDocuments = 20;
  const maxFileSize = 50 * 1024 * 1024; // 50MB
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'image/gif',
    'text/plain',
    'application/zip',
    'application/x-rar-compressed',
  ];

  // Helper functions
  function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 KB';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function getFileIcon(docType: string, mimeType?: string): React.ReactNode {
    // Return Heroicons based on document type or mime type
    const iconClass = "w-5 h-5";
    
    if (mimeType?.includes('pdf') || docType === 'project_proposal') 
      return <DocumentIcon className={iconClass} />;
    if (mimeType?.includes('word') || docType === 'legal_document') 
      return <DocumentIcon className={iconClass} />;
    if (mimeType?.includes('excel') || mimeType?.includes('sheet') || docType === 'budget_spreadsheet') 
      return <TableCellsIcon className={iconClass} />;
    if (mimeType?.includes('powerpoint') || mimeType?.includes('presentation')) 
      return <PresentationChartBarIcon className={iconClass} />;
    if (mimeType?.includes('image')) 
      return <PhotoIcon className={iconClass} />;
    if (mimeType?.includes('zip') || mimeType?.includes('rar')) 
      return <ArchiveBoxIcon className={iconClass} />;
    if (docType === 'technical_specification') 
      return <Cog6ToothIcon className={iconClass} />;
    if (docType === 'timeline_chart') 
      return <CalendarIcon className={iconClass} />;
    if (docType === 'impact_assessment') 
      return <ChartBarIcon className={iconClass} />;
    if (docType === 'risk_analysis') 
      return <ExclamationTriangleIcon className={iconClass} />;
    return <DocumentIcon className={iconClass} />;
  }

  function getFileTypeLabel(mimeType: string): string {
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
  }

  // Validate file
  const validateFile = useCallback((file: File): string | null => {
    if (!allowedTypes.includes(file.type)) {
      return `Tipo de arquivo não suportado. Tipos aceitos: PDF, Word, Excel, PowerPoint, imagens, ZIP, RAR`;
    }
    if (file.size > maxFileSize) {
      return 'Arquivo muito grande. Máximo 50MB por arquivo';
    }
    return null;
  }, []);

  // Create document preview
  const createDocumentPreview = useCallback((file: File): DocumentPreview => {
    const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
    return {
      file,
      id: Math.random().toString(36).substr(2, 9),
      document_name: nameWithoutExt,
      document_type: '',
      description: '',
      is_public: false,
      version: '1.0',
      sizeFormatted: formatFileSize(file.size),
      icon: getFileIcon('', file.type),
    };
  }, []);

  // Handle file selection
  const handleFileSelect = useCallback(async (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate files
    for (const file of fileArray) {
      if (documents.length + validFiles.length >= maxDocuments) {
        errors.push(`Máximo de ${maxDocuments} documentos permitidos`);
        break;
      }

      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    }

    // Show errors if any
    if (errors.length > 0) {
      const errorMessage = errors.length === 1 
        ? errors[0] 
        : `${errors.length} erro(s) encontrado(s): ${errors.join('; ')}`;
      toast.error('Erro no Upload de Documentos', errorMessage);
    }

    // Create previews for valid files
    if (validFiles.length > 0) {
      setIsUploading(true);
      try {
        const newPreviews = validFiles.map(file => createDocumentPreview(file));
        setDocuments(prev => [...prev, ...newPreviews]);
        
        // Add new documents to form data directly with file objects
        newPreviews.forEach(preview => {
          onAddDocument({
            document_name: preview.document_name,
            document_type: preview.document_type,
            description: preview.description,
            is_public: preview.is_public,
            version: preview.version,
                            file: preview.file // This is the crucial part!
          });
        });
      } catch (error) {
        console.error('Error creating document previews:', error);
      } finally {
        setIsUploading(false);
      }
    }
  }, [documents, validateFile, createDocumentPreview, formData.documents, onAddDocument]);

  // Handle drag and drop
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    handleFileSelect(files);
  }, [handleFileSelect]);

  // Handle file input change
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
  }, [handleFileSelect]);

  // Remove document
  const removeDocument = useCallback((id: string) => {
    setDocuments(prev => {
      const documentIndex = prev.findIndex(doc => doc.id === id);
      if (documentIndex !== -1) {
        onRemoveDocument(documentIndex);
      }
      return prev.filter(doc => doc.id !== id);
    });
  }, [onRemoveDocument]);

  // Update document metadata
  const updateDocumentField = useCallback((id: string, field: string, value: any) => {
    setDocuments(prev => {
      const updated = prev.map(doc => 
        doc.id === id ? { ...doc, [field]: value } : doc
      );
      
      // Find the index and update form data
      const documentIndex = prev.findIndex(doc => doc.id === id);
      if (documentIndex !== -1) {
        onDocumentChange(documentIndex, field as any, value);
      }
      
      return updated;
    });
  }, [onDocumentChange]);

  // Open file dialog
  const openFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center">
        <h3 className={`${designSystem.heading.h3} mb-2`}>
          Documentos do Projeto
        </h3>
        <p className="text-navy-600">
          Adicione documentos que complementem sua proposta. Os arquivos são opcionais nesta etapa.
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-colors
          ${isDragOver 
            ? 'border-navy-400 bg-navy-50' 
            : 'border-gray-300 hover:border-navy-300'
          }
          ${documents.length >= maxDocuments ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={documents.length < maxDocuments ? openFileDialog : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.txt,.zip,.rar"
          onChange={handleInputChange}
          className="hidden"
          disabled={documents.length >= maxDocuments}
        />
        
        <div className="space-y-4">
          <div className="text-gray-400">
            <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H20a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          
          {documents.length < maxDocuments ? (
            <>
              <div>
                <p className="text-lg font-medium text-gray-700">
                  Arraste documentos aqui ou clique para selecionar
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  PDF, Word, Excel, PowerPoint, imagens, ZIP até 50MB • Máximo {maxDocuments} arquivos
                </p>
              </div>
              
              <Button
                type="button"
                variant="outline"
                onClick={(e) => {
                  e?.stopPropagation();
                  openFileDialog();
                }}
                disabled={isUploading}
                className="mx-auto"
              >
                {isUploading ? 'Processando...' : 'Selecionar Documentos'}
              </Button>
            </>
          ) : (
            <p className="text-gray-500">
              Limite máximo de {maxDocuments} documentos atingido
            </p>
          )}
        </div>
      </div>

      {/* Document Previews */}
      {documents.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">
            Documentos Selecionados ({documents.length}/{maxDocuments})
          </h4>
          
          {/* Show validation warning if any document is missing required fields */}
          {documents.some(doc => !doc.document_name.trim() || !doc.document_type) && (
            <div className="bg-error-50 border border-error-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5 text-error-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-error-700 font-medium">
                  Alguns documentos precisam de informações obrigatórias
                </p>
              </div>
              <p className="text-error-600 text-sm mt-1">
                Preencha o nome e selecione o tipo para cada documento antes de continuar.
              </p>
            </div>
          )}
          
          <div className="space-y-4">
            {documents.map((document, index) => (
              <Card key={document.id} className="p-4">
                {/* Document Header */}
                <div className="flex items-start justify-between mb-4">
                                  <div className="flex items-center space-x-3">
                  <div className="text-navy-600">{document.icon}</div>
                  <div>
                      <h5 className="font-medium text-gray-900">{document.file.name}</h5>
                      <p className="text-sm text-gray-500">
                        {getFileTypeLabel(document.file.type)} • {document.sizeFormatted}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    size="small"
                    variant="outline"
                    onClick={(e) => {
                      e?.stopPropagation();
                      removeDocument(document.id);
                    }}
                    className="text-red-600 border-red-300 hover:bg-red-50"
                  >
                    Remover
                  </Button>
                </div>

                {/* Document Metadata Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Document Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome do Documento <span className="text-error-500">*</span>
                    </label>
                    <Input
                      value={document.document_name}
                      onChange={(e) => updateDocumentField(document.id, 'document_name', e.target.value)}
                      placeholder="Ex: Proposta Técnica Completa"
                      className={`${errors[`documents.${index}.document_name`] && touched[`documents.${index}.document_name`] 
                        ? 'border-error-500 ring-1 ring-error-200 focus:border-error-500 focus:ring-error-200' 
                        : ''}`}
                    />
                    <FieldError field={`documents.${index}.document_name`} errors={errors} touched={touched} />
                  </div>

                  {/* Document Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo do Documento <span className="text-error-500">*</span>
                    </label>
                    <Select
                      value={document.document_type}
                      onChange={(e) => updateDocumentField(document.id, 'document_type', e.target.value)}
                      options={DOCUMENT_TYPES}
                      placeholder="Selecione o tipo"
                      className={`${errors[`documents.${index}.document_type`] && touched[`documents.${index}.document_type`] 
                        ? 'border-error-500 ring-1 ring-error-200 focus:border-error-500 focus:ring-error-200' 
                        : ''}`}
                    />
                    <FieldError field={`documents.${index}.document_type`} errors={errors} touched={touched} />
                    {!document.document_type && (
                      <p className="text-sm text-error-600 font-medium mt-1 bg-error-50 p-2 rounded border border-error-200">
                        Selecione o tipo do documento para continuar
                      </p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição
                  </label>
                  <Textarea
                    value={document.description}
                    onChange={(e) => updateDocumentField(document.id, 'description', e.target.value)}
                    placeholder="Descreva o conteúdo e propósito deste documento..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {/* Version */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Versão
                    </label>
                    <Input
                      value={document.version}
                      onChange={(e) => updateDocumentField(document.id, 'version', e.target.value)}
                      placeholder="Ex: 1.0"
                    />
                  </div>

                  {/* Public Access */}
                  <div className="flex items-center space-x-2 mt-6">
                    <input
                      type="checkbox"
                      id={`public-${document.id}`}
                      checked={document.is_public}
                      onChange={(e) => updateDocumentField(document.id, 'is_public', e.target.checked)}
                      className="h-4 w-4 text-navy-600 focus:ring-navy-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`public-${document.id}`} className="text-sm text-gray-700">
                      Documento público (visível para investidores)
                    </label>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Validation Messages */}
      {errors.documents && touched.documents && (
        <FieldError field="documents" errors={errors} touched={touched} />
      )}

      {/* Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Dicas para documentos:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Documentos ajudam a validar e detalhar sua proposta</li>
          <li>• Formatos aceitos: PDF, Word, Excel, PowerPoint, imagens, ZIP, RAR</li>
          <li>• Tamanho máximo: 50MB por arquivo</li>
          <li>• Documentos públicos ficam visíveis para investidores</li>
          <li>• Você pode adicionar mais documentos após o cadastro</li>
        </ul>
      </div>
    </div>
  );
}; 