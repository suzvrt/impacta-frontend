import { memo } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { type DocumentStepProps, DOCUMENT_TYPES } from './types';

export const DocumentStep = memo(({
  formData,
  errors,
  touched,
  getFieldProps,
  onDocumentChange,
  onAddDocument,
  onRemoveDocument
}: DocumentStepProps) => {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h2 className={`${designSystem.heading.h2} mb-2`}>
            Documentos do Projeto
          </h2>
          <p className="text-primary-700">
            Adicione documentos que complementem sua proposta (opcional). 
            Os arquivos podem ser enviados após o cadastro inicial.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">
              Documentos ({formData.documents.length})
            </h3>
            <Button
              type="button"
              onClick={onAddDocument}
              variant="secondary"
              size="small"
            >
              + Adicionar Documento
            </Button>
          </div>

          {formData.documents.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-gray-500 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum documento adicionado
              </h4>
              <p className="text-gray-600 mb-4">
                Adicione documentos para complementar sua proposta de projeto
              </p>
              <Button
                type="button"
                onClick={onAddDocument}
                variant="primary"
                size="small"
              >
                Adicionar Primeiro Documento
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {formData.documents.map((document, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-md font-medium text-gray-900">
                      Documento {index + 1}
                    </h4>
                    <Button
                      type="button"
                      onClick={() => onRemoveDocument(index)}
                      variant="ghost"
                      size="small"
                      className="text-red-600 hover:text-red-800"
                    >
                      ✕ Remover
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Document Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome do Documento *
                      </label>
                      <Input
                        value={document.document_name}
                        onChange={(e) => onDocumentChange(index, 'document_name', e.target.value)}
                        placeholder="Ex: Proposta Técnica Completa"
                        {...getFieldProps(`documents.${index}.document_name`)}
                      />
                      <FieldError field={`documents.${index}.document_name`} errors={errors} touched={touched} />
                    </div>

                    {/* Document Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tipo do Documento *
                      </label>
                      <Select
                        value={document.document_type}
                        onChange={(e) => onDocumentChange(index, 'document_type', e.target.value)}
                        options={DOCUMENT_TYPES}
                        placeholder="Selecione o tipo"
                        {...getFieldProps(`documents.${index}.document_type`)}
                      />
                      <FieldError field={`documents.${index}.document_type`} errors={errors} touched={touched} />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descrição
                    </label>
                    <Textarea
                      value={document.description}
                      onChange={(e) => onDocumentChange(index, 'description', e.target.value)}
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
                        onChange={(e) => onDocumentChange(index, 'version', e.target.value)}
                        placeholder="Ex: 1.0"
                      />
                    </div>

                    {/* Public Access */}
                    <div className="flex items-center space-x-2 mt-6">
                      <input
                        type="checkbox"
                        id={`public-${index}`}
                        checked={document.is_public}
                        onChange={(e) => onDocumentChange(index, 'is_public', e.target.checked)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor={`public-${index}`} className="text-sm text-gray-700">
                        Documento público (visível para investidores)
                      </label>
                    </div>
                  </div>

                  {/* File Upload Placeholder */}
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-sm text-gray-600 mt-2">
                        O arquivo poderá ser enviado após o cadastro do projeto
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <FieldError field="documents" errors={errors} touched={touched} />
        </div>

        {/* Document Upload Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">📄 Dicas para Documentos</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Documentos ajudam a validar e detalhar sua proposta</li>
            <li>• Formatos aceitos: PDF, DOC, XLS, PPT, imagens, ZIP</li>
            <li>• Tamanho máximo: 50MB por arquivo</li>
            <li>• Documentos públicos ficam visíveis para investidores</li>
            <li>• Você pode adicionar mais documentos após o cadastro</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}); 