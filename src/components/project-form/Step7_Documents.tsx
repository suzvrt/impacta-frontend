import { memo, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { documentsSchema, type DocumentsData } from '../../lib/validators/project-schema';
import { Trash2, Upload, FileText, Eye, EyeOff } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { useFieldArray } from 'react-hook-form';

interface Step7DocumentsProps {
  onNext: () => void;
  onBack: () => void;
}

const Step7_Documents = memo(({ onNext, onBack }: Step7DocumentsProps) => {
  const { 
    formData, 
    setFormData, 
    setErrors,
    updateDocument,
  } = useProjectFormStore();

  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    watch,
    reset,
    control
  } = useForm<DocumentsData>({
    resolver: zodResolver(documentsSchema),
    mode: 'onBlur',
    defaultValues: {
      documents: formData.documents || []
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents'
  });

  const watchedValues = watch();

  useEffect(() => {
    setFormData(watchedValues);
  }, [watchedValues, setFormData]);

  useEffect(() => {
    const hasProjectData = Array.isArray(formData.documents) && formData.documents.length > 0;
    if (hasProjectData) {
      reset({
        documents: formData.documents
      });
    }
  }, [formData.documents, reset]);

  const onSubmit = (data: DocumentsData) => {
    setFormData(data);
    setErrors({});
    onNext();
  };

  const handleAddDocument = () => {
    append({
      document_name: '',
      document_type: '',
      description: '',
      is_public: true,
      version: '1.0',
      hasFile: false,
      file: undefined
    });
  };

  const handleRemoveDocument = (index: number) => {
    remove(index);
  };

  const handleUpdateDocument = (index: number, field: string, value: any) => {
    updateDocument(index, field as any, value);
  };

  const handleFileSelect = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      updateDocument(index, 'file', file);
      updateDocument(index, 'hasFile', true);
    }
  };

  const handleFileUpload = (index: number) => {
    fileInputRefs.current[index]?.click();
  };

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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
          {fields.map((field, documentIndex) => {
            const document = watchedValues.documents?.[documentIndex];
            return (
              <div key={field.id} className={`${designSystem.card} p-6 border-2 border-gray-200`}>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome do Documento *
                    </label>
                    <Input
                      {...register(`documents.${documentIndex}.document_name`)}
                      placeholder="Ex: Proposta do Projeto"
                      className={formErrors.documents?.[documentIndex]?.document_name ? 'border-red-500' : ''}
                    />
                    {formErrors.documents?.[documentIndex]?.document_name && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.documents[documentIndex].document_name?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo do Documento *
                    </label>
                    <Controller
                      control={control}
                      name={`documents.${documentIndex}.document_type`}
                      render={({ field }) => (
                        <Select
                          options={documentTypes}
                          value={field.value || ''}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          name={field.name}
                          ref={field.ref}
                          placeholder="Selecione o tipo"
                          error={!!formErrors.documents?.[documentIndex]?.document_type}
                        />
                      )}
                    />
                    {formErrors.documents?.[documentIndex]?.document_type && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.documents[documentIndex].document_type?.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição
                  </label>
                  <Textarea
                    {...register(`documents.${documentIndex}.description`)}
                    placeholder="Descreva o conteúdo do documento..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Versão
                    </label>
                    <Input
                      {...register(`documents.${documentIndex}.version`)}
                      placeholder="1.0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Visibilidade
                    </label>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={document.is_public === true}
                          onChange={() => handleUpdateDocument(documentIndex, 'is_public', true)}
                          className="mr-2"
                        />
                        <Eye className="w-4 h-4 mr-1 text-green-600" />
                        Público
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          checked={document.is_public === false}
                          onChange={() => handleUpdateDocument(documentIndex, 'is_public', false)}
                          className="mr-2"
                        />
                        <EyeOff className="w-4 h-4 mr-1 text-gray-600" />
                        Privado
                      </label>
                    </div>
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
            );
          })}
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
          {/* <Plus className="w-4 h-4 mr-2" /> */}
          Adicionar Documento
        </Button>
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onBack}>
          Anterior
        </Button>
        
        <Button type="submit">
          Próximo
        </Button>
      </div>
    </form>
  );
});

Step7_Documents.displayName = 'Step7_Documents';

export default Step7_Documents; 