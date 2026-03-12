import { memo, useCallback, useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput, ValidatedSelect } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';
import { Trash2, Upload, FileText, Eye, EyeOff, Plus } from 'lucide-react';

interface Step7DocumentsProps {
  onNext: () => void;
  onBack: () => void;
}

const Step7_Documents = memo(({ onNext, onBack }: Step7DocumentsProps) => {
  // Zustand store
  const { 
    formData, 
    addDocument,
    updateDocument,
    removeDocument
  } = useProjectFormStore();

  // File input refs
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  // Form validation hook
  const {
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched,
    clearFieldError
  } = useFormValidation({ 
    step: 7, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Document types options
  const documentTypes = [
    { value: 'project_proposal', label: 'Proposta do Projeto' },
    { value: 'business_plan', label: 'Plano de Negócios' },
    { value: 'financial_statement', label: 'Demonstração Financeira' },
    { value: 'legal_document', label: 'Documento Legal' },
    { value: 'technical_specification', label: 'Especificação Técnica' },
    { value: 'impact_assessment', label: 'Avaliação de Impacto' },
    { value: 'progress_report', label: 'Relatório de Progresso' },
    { value: 'other', label: 'Outro' }
  ];

  // Handle document field changes
  const handleDocumentFieldChange = useCallback((documentIndex: number, field: string, value: any) => {
    updateDocument(documentIndex, field as any, value);
    markFieldAsTouched(`documents.${documentIndex}.${field}`);
  }, [updateDocument, markFieldAsTouched]);

  const handleDocumentFieldBlur = useCallback((documentIndex: number, field: string, value: any) => {
    handleFieldBlur(`documents.${documentIndex}.${field}`, value);
  }, [handleFieldBlur]);

  // Handle add/remove operations
  const handleAddDocument = useCallback(() => {
    addDocument();
  }, [addDocument]);

  const handleRemoveDocument = useCallback((index: number) => {
    removeDocument(index);
    // Clear any related errors
    clearFieldError(`documents.${index}`);
  }, [removeDocument, clearFieldError]);

  // Handle file operations
  const handleFileSelect = useCallback((documentIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      updateDocument(documentIndex, 'file', file);
      updateDocument(documentIndex, 'hasFile', true);
      markFieldAsTouched(`documents.${documentIndex}.file`);
    }
  }, [updateDocument, markFieldAsTouched]);

  const handleFileUpload = useCallback((documentIndex: number) => {
    fileInputRefs.current[documentIndex]?.click();
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    // Documents are optional, so we can always proceed
    onNext();
  }, [onNext]);

  // Mark existing documents as touched on mount
  useEffect(() => {
    formData.documents?.forEach((document, documentIndex) => {
      if (document.document_name) {
        markFieldAsTouched(`documents.${documentIndex}.document_name`);
      }
      if (document.document_type) {
        markFieldAsTouched(`documents.${documentIndex}.document_type`);
      }
      if (document.description) {
        markFieldAsTouched(`documents.${documentIndex}.description`);
      }
      if (document.version) {
        markFieldAsTouched(`documents.${documentIndex}.version`);
      }
      if (document.hasFile) {
        markFieldAsTouched(`documents.${documentIndex}.file`);
      }
    });
  }, [formData.documents, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Documentos do Projeto
      </h3>
      
      <div className="text-center mb-6">
        <p className="text-gray-600 mb-4">
          Faça upload de documentos relacionados ao projeto.
        </p>
        <p className="text-sm text-gray-500">
          Documentos são opcionais - você pode pular esta etapa.
        </p>
      </div>

      {/* Existing Documents */}
      {formData.documents && formData.documents.length > 0 && (
        <div className="space-y-6">
          {formData.documents.map((document, documentIndex) => (
            <div key={documentIndex} className={`${designSystem.card} p-6 border-2 border-gray-200`}>
              <div className="flex justify-between items-start mb-4">
                <h4 className={`${designSystem.heading.h4} text-navy-700`}>
                  Documento {documentIndex + 1}
                </h4>
                <Button
                  type="button"
                  variant="outline"
                  size="small"
                  onClick={() => handleRemoveDocument(documentIndex)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Document Name and Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <ValidatedInput
                  label="Nome do Documento"
                  name={`documents.${documentIndex}.document_name`}
                  value={document.document_name || ''}
                  placeholder="Ex: Proposta do Projeto"
                  required
                  error={getFieldError(`documents.${documentIndex}.document_name`)}
                  helperText="Nome descritivo do documento"
                  onChange={(e) => handleDocumentFieldChange(documentIndex, 'document_name', e.target.value)}
                  onBlur={(e) => handleDocumentFieldBlur(documentIndex, 'document_name', e.target.value)}
                />

                <ValidatedSelect
                  label="Tipo do Documento"
                  name={`documents.${documentIndex}.document_type`}
                  value={document.document_type || ''}
                  options={documentTypes}
                  placeholder="Selecione o tipo"
                  required
                  error={getFieldError(`documents.${documentIndex}.document_type`)}
                  helperText="Categoria do documento"
                  onChange={(e) => handleDocumentFieldChange(documentIndex, 'document_type', e.target.value)}
                  onBlur={(e) => handleDocumentFieldBlur(documentIndex, 'document_type', e.target.value)}
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <ValidatedInput
                  label="Descrição"
                  type="textarea"
                  name={`documents.${documentIndex}.description`}
                  value={document.description || ''}
                  placeholder="Descreva o conteúdo do documento..."
                  rows={3}
                  maxLength={500}
                  error={getFieldError(`documents.${documentIndex}.description`)}
                  helperText="Breve descrição do conteúdo do documento"
                  showCharCount
                  onChange={(e) => handleDocumentFieldChange(documentIndex, 'description', e.target.value)}
                  onBlur={(e) => handleDocumentFieldBlur(documentIndex, 'description', e.target.value)}
                />
              </div>

              {/* Version and Visibility */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <ValidatedInput
                  label="Versão"
                  name={`documents.${documentIndex}.version`}
                  value={document.version || '1.0'}
                  placeholder="1.0"
                  error={getFieldError(`documents.${documentIndex}.version`)}
                  helperText="Versão do documento"
                  onChange={(e) => handleDocumentFieldChange(documentIndex, 'version', e.target.value)}
                  onBlur={(e) => handleDocumentFieldBlur(documentIndex, 'version', e.target.value)}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visibilidade
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        checked={document.is_public === true}
                        onChange={() => handleDocumentFieldChange(documentIndex, 'is_public', true)}
                        className="mr-2 w-4 h-4 text-impacta-500"
                      />
                      <Eye className="w-4 h-4 mr-1 text-green-600" />
                      <span className="text-sm">Público</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        checked={document.is_public === false}
                        onChange={() => handleDocumentFieldChange(documentIndex, 'is_public', false)}
                        className="mr-2 w-4 h-4 text-impacta-500"
                      />
                      <EyeOff className="w-4 h-4 mr-1 text-gray-600" />
                      <span className="text-sm">Privado</span>
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Documentos públicos são visíveis para investidores
                  </p>
                </div>
              </div>

              {/* File Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Arquivo
                </label>
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleFileUpload(documentIndex)}
                    className="flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    {document.hasFile ? 'Alterar Arquivo' : 'Selecionar Arquivo'}
                  </Button>
                  
                  {document.hasFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileText className="w-4 h-4" />
                      <span>{document.file?.name || 'Arquivo selecionado'}</span>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-gray-500 mt-1">
                  Formatos aceitos: PDF, DOC, DOCX, TXT, RTF (máx. 10MB)
                </p>
                
                <input
                  ref={(el) => {
                    fileInputRefs.current[documentIndex] = el;
                  }}
                  type="file"
                  onChange={(e) => handleFileSelect(documentIndex, e)}
                  accept=".pdf,.doc,.docx,.txt,.rtf"
                  className="hidden"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Document Button */}
      <div className="text-center">
        <Button
          type="button"
          variant="outline"
          onClick={handleAddDocument}
          className="text-navy-600 hover:text-navy-700 border-navy-200 hover:border-navy-300"
        >
          <Plus className="w-4 h-4 shrink-0" />
          Adicionar Documento
        </Button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
        >
          Anterior
        </Button>
        
        <Button
          type="button"
          onClick={handleSubmit}
        >
          Próximo
        </Button>
      </div>

      {/* Help Text */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm text-blue-800 font-medium">Dica sobre Documentos:</p>
            <p className="text-sm text-blue-700 mt-1">
              Documentos ajudam investidores a entender melhor seu projeto. Você pode adicionar propostas, planos de negócios, relatórios financeiros e outros documentos relevantes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Step7_Documents.displayName = 'Step7_Documents';

export default Step7_Documents;