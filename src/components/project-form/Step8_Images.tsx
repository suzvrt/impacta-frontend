import { memo, useRef, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { imagesSchema, type ImagesData } from '../../lib/validators/project-schema';
import { Trash2, Upload, Image as ImageIcon, Star, StarOff } from 'lucide-react';
import { useFieldArray } from 'react-hook-form';

interface Step8ImagesProps {
  onNext: () => void;
  onBack: () => void;
}

const Step8_Images = memo(({ onNext, onBack }: Step8ImagesProps) => {
  const { 
    formData, 
    setFormData, 
    setErrors,
    updateImage,
  } = useProjectFormStore();

  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});
  const [previewUrls, setPreviewUrls] = useState<{ [key: number]: string }>({});

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors },
    reset,
    control
  } = useForm<ImagesData>({
    resolver: zodResolver(imagesSchema),
    mode: 'onBlur',
    defaultValues: {
      project_images: formData.project_images || []
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'project_images'
  });

  useEffect(() => {
    const hasProjectData = Array.isArray(formData.project_images) && formData.project_images.length > 0;
    if (hasProjectData) {
      reset({
        project_images: formData.project_images
      });
    }
  }, [formData.project_images, reset]);

  const onSubmit = (data: ImagesData) => {
    setFormData(data);
    setErrors({});
    onNext();
  };

  const handleAddImage = () => {
    append({
      altText: '',
      isPrimary: false,
      hasFile: false,
      file: undefined,
      url: undefined
    });
  };

  const handleRemoveImage = (index: number) => {
    remove(index);
    // Clean up preview URL
    setPreviewUrls(prev => {
      const newUrls = { ...prev };
      delete newUrls[index];
      return newUrls;
    });
  };

  const handleUpdateImage = (index: number, field: string, value: any) => {
    updateImage(index, field as any, value);
  };

  const handleFileSelect = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem.');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert('O arquivo deve ter no máximo 5MB.');
        return;
      }

      updateImage(index, 'file', file);
      updateImage(index, 'hasFile', true);

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrls(prev => ({ ...prev, [index]: url }));
    }
  };

  const handleFileUpload = (index: number) => {
    fileInputRefs.current[index]?.click();
  };

  const handleSetPrimary = (index: number) => {
    // Set all images as non-primary first
    formData.project_images.forEach((_, imgIndex) => {
      updateImage(imgIndex, 'isPrimary', false);
    });
    // Set selected image as primary
    updateImage(index, 'isPrimary', true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
          {fields.map((field, imageIndex) => (
            <div key={field.id} className={`${designSystem.card} p-6 border-2 border-gray-200`}>
              <div className="flex justify-between items-start mb-4">
                <h4 className={`${designSystem.heading.h4} text-navy-700`}>
                  Imagem {imageIndex + 1}
                  {field.isPrimary && (
                    <span className="ml-2 inline-flex items-center text-sm text-navy-600">
                      <Star className="w-4 h-4 mr-1" />
                      Principal
                    </span>
                  )}
                </h4>
                <div className="flex items-center gap-2">
                  {!field.isPrimary && (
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
              {(field.hasFile || field.url) && (
                <div className="mb-4">
                  <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={previewUrls[imageIndex] || field.url || ''}
                      alt={field.altText || 'Preview'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Texto Alternativo *
                  </label>
                  <Input
                    {...register(`project_images.${imageIndex}.altText`)}
                    placeholder="Descreva a imagem para acessibilidade"
                    error={!!formErrors.project_images?.[imageIndex]?.altText}
                  />
                  {formErrors.project_images?.[imageIndex]?.altText && (
                    <p className="text-red-500 text-sm mt-1">
                      {formErrors.project_images[imageIndex].altText?.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={field.isPrimary === true}
                        onChange={() => handleSetPrimary(imageIndex)}
                        className="mr-2"
                      />
                      <Star className="w-4 h-4 mr-1 text-navy-600" />
                      Principal
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={field.isPrimary === false}
                        onChange={() => handleUpdateImage(imageIndex, 'isPrimary', false)}
                        className="mr-2"
                      />
                      <StarOff className="w-4 h-4 mr-1 text-gray-400" />
                      Secundária
                    </label>
                  </div>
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
                    {field.hasFile ? 'Alterar Imagem' : 'Selecionar Imagem'}
                  </Button>
                  
                  {field.hasFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ImageIcon className="w-4 h-4" />
                      <span>{field.file?.name || 'Imagem selecionada'}</span>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-gray-500 mt-2">
                  Formatos aceitos: JPG, PNG, WebP. Tamanho máximo: 5MB.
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
          Adicionar Imagem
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

Step8_Images.displayName = 'Step8_Images';

export default Step8_Images; 