import React, { useState, useCallback, useRef } from 'react';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { useToastContext } from '../../ui';
import { FieldError } from './FieldError';
import { designSystem } from '../../../styles/components';
import { ProjectFormData } from './types';

interface ImageUploadStepProps {
  formData: ProjectFormData;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onInputChange: (field: keyof ProjectFormData, value: any) => void;
  onMarkFieldAsTouched: (field: string) => void;
  getFieldProps: (field: string) => {
    onBlur: () => void;
    error: boolean;
  };
}

interface ImagePreview {
  file: File;
  id: string;
  url: string;
  altText: string;
  isPrimary: boolean;
}

export const ImageUploadStep: React.FC<ImageUploadStepProps> = ({
  formData,
  errors,
  touched,
  onInputChange,
}) => {
  const toast = useToastContext();
  
  // Convert ImageFormData to ImagePreview with URL for display
  const convertToPreview = (imageFormData: any): ImagePreview => ({
    file: imageFormData.file,
    id: imageFormData.id,
    url: imageFormData.url || URL.createObjectURL(imageFormData.file),
    altText: imageFormData.altText,
    isPrimary: imageFormData.isPrimary,
  });

  const [images, setImages] = useState<ImagePreview[]>(
    (formData.project_images || []).map(convertToPreview)
  );
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxImages = 10;
  const maxFileSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  // Validate file
  const validateFile = useCallback((file: File): string | null => {
    if (!allowedTypes.includes(file.type)) {
      return 'Apenas imagens JPEG, PNG e WebP são permitidas';
    }
    if (file.size > maxFileSize) {
      return 'Arquivo muito grande. Máximo 5MB por imagem';
    }
    return null;
  }, []);

  // Create image preview
  const createImagePreview = useCallback((file: File): Promise<ImagePreview> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          file,
          id: Math.random().toString(36).substr(2, 9),
          url: e.target?.result as string,
          altText: '',
          isPrimary: images.length === 0, // First image is primary by default
        });
      };
      reader.readAsDataURL(file);
    });
  }, [images.length]);

  // Handle file selection
  const handleFileSelect = useCallback(async (files: FileList | null) => {
    if (!files) return;

    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    // Validate files
    for (const file of fileArray) {
      if (images.length + validFiles.length >= maxImages) {
        errors.push(`Máximo de ${maxImages} imagens permitidas`);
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
      toast.error('Erro no Upload de Imagens', errorMessage);
    }

    // Create previews for valid files
    if (validFiles.length > 0) {
      setIsUploading(true);
      try {
        const newPreviews = await Promise.all(
          validFiles.map(file => createImagePreview(file))
        );
        setImages(prev => [...prev, ...newPreviews]);
        
        // Update form data
        onInputChange('project_images', [...images, ...newPreviews]);
      } catch (error) {
        console.error('Error creating image previews:', error);
      } finally {
        setIsUploading(false);
      }
    }
  }, [images, validateFile, createImagePreview, onInputChange]);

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

  // Remove image
  const removeImage = useCallback((id: string) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      onInputChange('project_images', updated);
      return updated;
    });
  }, [onInputChange]);

  // Update image alt text
  const updateImageAltText = useCallback((id: string, altText: string) => {
    setImages(prev => {
      const updated = prev.map(img => 
        img.id === id ? { ...img, altText } : img
      );
      onInputChange('project_images', updated);
      return updated;
    });
  }, [onInputChange]);

  // Set primary image
  const setPrimaryImage = useCallback((id: string) => {
    setImages(prev => {
      const updated = prev.map(img => ({
        ...img,
        isPrimary: img.id === id
      }));
      onInputChange('project_images', updated);
      return updated;
    });
  }, [onInputChange]);

  // Open file dialog
  const openFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="text-center">
        <h3 className={`${designSystem.heading.h3} mb-2`}>
          Imagens do Projeto
        </h3>
        <p className="text-navy-600">
          Adicione imagens que representem seu projeto. A primeira imagem será usada como capa.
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
          ${images.length >= maxImages ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={images.length < maxImages ? openFileDialog : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handleInputChange}
          className="hidden"
          disabled={images.length >= maxImages}
        />
        
        <div className="space-y-4">
          <div className="text-gray-400">
            <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H20a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          
          {images.length < maxImages ? (
            <>
              <div>
                <p className="text-lg font-medium text-gray-700">
                  Arraste imagens aqui ou clique para selecionar
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  JPEG, PNG ou WebP até 5MB • Máximo {maxImages} imagens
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
                {isUploading ? 'Processando...' : 'Selecionar Imagens'}
              </Button>
            </>
          ) : (
            <p className="text-gray-500">
              Limite máximo de {maxImages} imagens atingido
            </p>
          )}
        </div>
      </div>

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">
            Imagens Selecionadas ({images.length}/{maxImages})
          </h4>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <div key={image.id} className="space-y-3">
                {/* Image Preview */}
                <div className="relative group aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.altText || `Imagem ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Primary Badge */}
                  {image.isPrimary && (
                    <div className="absolute top-2 left-2 bg-navy-600 text-white px-2 py-1 rounded text-xs font-medium z-10">
                      Capa
                    </div>
                  )}
                  
                  {/* Actions - Top Right Corner */}
                  <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {!image.isPrimary && (
                      <Button
                        type="button"
                        size="small"
                        onClick={() => setPrimaryImage(image.id)}
                        className="bg-white/90 text-navy-600 hover:bg-white text-xs px-2 py-1 h-auto"
                      >
                        ⭐
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="small"
                      onClick={(e) => {
                        e?.stopPropagation();
                        removeImage(image.id);
                      }}
                      className="bg-red-500/90 text-white hover:bg-red-600 text-xs px-2 py-1 h-auto"
                    >
                      ✕
                    </Button>
                  </div>
                </div>
                
                {/* Alt Text Input - Now outside the image container */}
                <div>
                  <Input
                    type="text"
                    placeholder="Descrição da imagem (opcional)"
                    value={image.altText}
                    onChange={(e) => updateImageAltText(image.id, e.target.value)}
                    className="text-sm"
                  />
                </div>
                
                {/* Action Buttons - Below the image */}
                <div className="flex space-x-2">
                  {!image.isPrimary && (
                    <Button
                      type="button"
                      size="small"
                      variant="outline"
                      onClick={() => setPrimaryImage(image.id)}
                      className="flex-1 text-xs"
                    >
                      Definir como Capa
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="small"
                    variant="outline"
                    onClick={(e) => {
                      e?.stopPropagation();
                      removeImage(image.id);
                    }}
                    className="text-red-600 border-red-300 hover:bg-red-50 text-xs px-3"
                  >
                    Remover
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Validation Messages */}
      {errors.project_images && touched.project_images && (
        <FieldError field="project_images" errors={errors} touched={touched} />
      )}

      {/* Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Dicas para boas imagens:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use imagens em alta resolução (mínimo 400x300px)</li>
          <li>• Prefira imagens que mostrem o impacto do seu projeto</li>
          <li>• A primeira imagem será usada como capa do projeto</li>
          <li>• Adicione descrições para melhorar a acessibilidade</li>
        </ul>
      </div>
    </div>
  );
}; 