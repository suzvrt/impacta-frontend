import { memo, useRef, useState, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';
import { Trash2, Upload, Image as ImageIcon, Star, StarOff, Plus } from 'lucide-react';

interface Step8ImagesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step8_Images = memo(({ onNext, onBack }: Step8ImagesProps) => {
  // Zustand store
  const { 
    formData, 
    addImage,
    updateImage,
    removeImage
  } = useProjectFormStore();

  // File input refs and preview URLs
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});
  const [previewUrls, setPreviewUrls] = useState<{ [key: number]: string }>({});

  // Form validation hook
  const {
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched,
    clearFieldError
  } = useFormValidation({ 
    step: 8, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Handle image field changes
  const handleImageFieldChange = useCallback((imageIndex: number, field: string, value: any) => {
    updateImage(imageIndex, field as any, value);
    markFieldAsTouched(`project_images.${imageIndex}.${field}`);
  }, [updateImage, markFieldAsTouched]);

  const handleImageFieldBlur = useCallback((imageIndex: number, field: string, value: any) => {
    handleFieldBlur(`project_images.${imageIndex}.${field}`, value);
  }, [handleFieldBlur]);

  // Handle add/remove operations
  const handleAddImage = useCallback(() => {
    addImage();
  }, [addImage]);

  const handleRemoveImage = useCallback((index: number) => {
    removeImage(index);
    // Clean up preview URL
    setPreviewUrls(prev => {
      const newUrls = { ...prev };
      delete newUrls[index];
      return newUrls;
    });
    // Clear any related errors
    clearFieldError(`project_images.${index}`);
  }, [removeImage, clearFieldError]);

  // Handle file operations
  const handleFileSelect = useCallback((imageIndex: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        console.warn('Invalid file type selected');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        console.warn('File size too large');
        return;
      }

      updateImage(imageIndex, 'file', file);
      updateImage(imageIndex, 'hasFile', true);
      markFieldAsTouched(`project_images.${imageIndex}.file`);

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrls(prev => ({ ...prev, [imageIndex]: url }));
    }
  }, [updateImage, markFieldAsTouched]);

  const handleFileUpload = useCallback((imageIndex: number) => {
    fileInputRefs.current[imageIndex]?.click();
  }, []);

  const handleSetPrimary = useCallback((imageIndex: number) => {
    // Set all images as non-primary first
    formData.project_images.forEach((_, imgIndex) => {
      updateImage(imgIndex, 'isPrimary', false);
    });
    // Set selected image as primary
    updateImage(imageIndex, 'isPrimary', true);
    markFieldAsTouched(`project_images.${imageIndex}.isPrimary`);
  }, [formData.project_images, updateImage, markFieldAsTouched]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    // Images are optional, so we can always proceed
    onNext();
  }, [onNext]);

  // Mark existing images as touched on mount
  useEffect(() => {
    formData.project_images?.forEach((image, imageIndex) => {
      if (image.altText) {
        markFieldAsTouched(`project_images.${imageIndex}.altText`);
      }
      if (image.hasFile) {
        markFieldAsTouched(`project_images.${imageIndex}.file`);
      }
      if (image.isPrimary) {
        markFieldAsTouched(`project_images.${imageIndex}.isPrimary`);
      }
    });
  }, [formData.project_images, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Imagens do Projeto
      </h3>
      
      <div className="text-center mb-6">
        <p className="text-gray-600 mb-4">
          Adicione imagens que representem seu projeto.
        </p>
        <p className="text-sm text-gray-500">
          Imagens são opcionais - você pode pular esta etapa.
        </p>
      </div>

      {/* Existing Images */}
      {formData.project_images && formData.project_images.length > 0 && (
        <div className="space-y-6">
          {formData.project_images.map((image, imageIndex) => (
            <div key={imageIndex} className={`${designSystem.card} p-6 border-2 border-gray-200`}>
              <div className="flex justify-between items-start mb-4">
                <h4 className={`${designSystem.heading.h4} text-navy-700`}>
                  Imagem {imageIndex + 1}
                  {image.isPrimary && (
                    <span className="ml-2 inline-flex items-center text-sm text-navy-600">
                      <Star className="w-4 h-4 mr-1" />
                      Principal
                    </span>
                  )}
                </h4>
                <div className="flex items-center gap-2">
                  {!image.isPrimary && (
                    <Button
                      type="button"
                      variant="outline"
                      size="small"
                      onClick={() => handleSetPrimary(imageIndex)}
                      className="text-navy-600 hover:text-navy-700"
                    >
                      <Star className="w-4 h-4 mr-1" />
                      Definir como Principal
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => handleRemoveImage(imageIndex)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Image Preview */}
              {(image.hasFile || image.url) && (
                <div className="mb-4">
                  <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={previewUrls[imageIndex] || image.url || ''}
                      alt={image.altText || 'Preview'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Alt Text and Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <ValidatedInput
                  label="Texto Alternativo"
                  name={`project_images.${imageIndex}.altText`}
                  value={image.altText || ''}
                  placeholder="Descreva a imagem para acessibilidade"
                  required
                  maxLength={200}
                  error={getFieldError(`project_images.${imageIndex}.altText`)}
                  helperText="Descrição da imagem para acessibilidade"
                  showCharCount
                  onChange={(e) => handleImageFieldChange(imageIndex, 'altText', e.target.value)}
                  onBlur={(e) => handleImageFieldBlur(imageIndex, 'altText', e.target.value)}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        checked={image.isPrimary === true}
                        onChange={() => handleSetPrimary(imageIndex)}
                        className="mr-2 w-4 h-4 text-impacta-500"
                      />
                      <Star className="w-4 h-4 mr-1 text-navy-600" />
                      <span className="text-sm">Principal</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        checked={image.isPrimary === false}
                        onChange={() => handleImageFieldChange(imageIndex, 'isPrimary', false)}
                        className="mr-2 w-4 h-4 text-impacta-500"
                      />
                      <StarOff className="w-4 h-4 mr-1 text-gray-400" />
                      <span className="text-sm">Secundária</span>
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    A imagem principal será exibida como destaque do projeto
                  </p>
                </div>
              </div>

              {/* File Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Arquivo de Imagem
                </label>
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleFileUpload(imageIndex)}
                    className="flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    {image.hasFile ? 'Alterar Imagem' : 'Selecionar Imagem'}
                  </Button>
                  
                  {image.hasFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ImageIcon className="w-4 h-4" />
                      <span>{image.file?.name || 'Imagem selecionada'}</span>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-gray-500 mt-1">
                  Formatos aceitos: JPG, PNG, WebP. Tamanho máximo: 5MB. Dimensão mínima: 400x300px.
                </p>
                
                <input
                  ref={(el) => {
                    fileInputRefs.current[imageIndex] = el;
                  }}
                  type="file"
                  onChange={(e) => handleFileSelect(imageIndex, e)}
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add New Image Button */}
      <div className="text-center">
        <Button
          type="button"
          variant="outline"
          onClick={handleAddImage}
          className="text-navy-600 hover:text-navy-700 border-navy-200 hover:border-navy-300"
        >
          <Plus className="w-4 h-4 shrink-0" />
          Adicionar Imagem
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
            <p className="text-sm text-blue-800 font-medium">Dica sobre Imagens:</p>
            <p className="text-sm text-blue-700 mt-1">
              Imagens de qualidade ajudam a comunicar seu projeto. Adicione fotos do projeto em ação, beneficiários, infraestrutura ou resultados alcançados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Step8_Images.displayName = 'Step8_Images';

export default Step8_Images;