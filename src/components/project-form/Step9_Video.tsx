import { memo, useCallback, useEffect } from 'react';
import { Button } from '../ui/Button';
import { ValidatedInput, ValidatedSelect } from '../ui';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { useFormValidation } from '../../hooks/useFormValidation';
import { Youtube, Video, ExternalLink } from 'lucide-react';

interface Step9VideoProps {
  onNext: () => void;
  onBack: () => void;
}

const Step9_Video = memo(({ onNext, onBack }: Step9VideoProps) => {
  // Zustand store
  const { 
    formData, 
    updateFormField
  } = useProjectFormStore();

  // Form validation hook
  const {
    getFieldError,
    handleFieldBlur,
    markFieldAsTouched
  } = useFormValidation({ 
    step: 9, 
    validateOnChange: false, 
    validateOnBlur: true 
  });

  // Video platform options
  const videoPlatforms = [
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'vimeo', label: 'Vimeo' },
    { value: 'other', label: 'Outro' }
  ];

  // Handle field changes
  const handleInputChange = useCallback((fieldName: string, value: any) => {
    updateFormField(fieldName as keyof typeof formData, value);
    markFieldAsTouched(fieldName);
  }, [updateFormField, markFieldAsTouched]);

  const handleInputBlur = useCallback((fieldName: string, value: any) => {
    handleFieldBlur(fieldName, value);
  }, [handleFieldBlur]);

  // Handle form submission
  const handleSubmit = useCallback(() => {
    // Video is optional, so we can always proceed
    onNext();
  }, [onNext]);

  // Mark fields as touched on mount if they have values
  useEffect(() => {
    const fieldsToTouch = [
      'promotional_video_url',
      'promotional_video_platform',
      'promotional_video_embed_id',
      'promotional_video_description'
    ];

    fieldsToTouch.forEach(field => {
      if (formData[field as keyof typeof formData]) {
        markFieldAsTouched(field);
      }
    });
  }, [formData, markFieldAsTouched]);

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Vídeo Promocional
      </h3>
      
      <div className="text-center mb-6">
        <p className="text-gray-600 mb-4">
          Adicione um vídeo promocional do seu projeto.
        </p>
        <p className="text-sm text-gray-500">
          Vídeo é opcional - você pode pular esta etapa.
        </p>
      </div>

      {/* Video URL */}
      <ValidatedInput
        label="URL do Vídeo"
        name="promotional_video_url"
        value={formData.promotional_video_url || ''}
        placeholder="Cole o link do vídeo (YouTube, TikTok, etc.)"
        maxLength={500}
        error={getFieldError('promotional_video_url')}
        helperText="Cole a URL completa do vídeo (ex: https://www.youtube.com/watch?v=...)"
        showCharCount
        onChange={(e) => handleInputChange('promotional_video_url', e.target.value)}
        onBlur={(e) => handleInputBlur('promotional_video_url', e.target.value)}
      />

      {/* Video Platform */}
      <ValidatedSelect
        label="Plataforma do Vídeo"
        name="promotional_video_platform"
        value={formData.promotional_video_platform || ''}
        options={videoPlatforms}
        placeholder="Selecione a plataforma"
        error={getFieldError('promotional_video_platform')}
        helperText="Plataforma onde o vídeo está hospedado"
        onChange={(e) => handleInputChange('promotional_video_platform', e.target.value)}
        onBlur={(e) => handleInputBlur('promotional_video_platform', e.target.value)}
      />

      {/* Video Embed ID */}
      <ValidatedInput
        label="ID de Incorporação do Vídeo"
        name="promotional_video_embed_id"
        value={formData.promotional_video_embed_id || ''}
        placeholder="ID do vídeo para incorporação (opcional)"
        maxLength={100}
        error={getFieldError('promotional_video_embed_id')}
        helperText="ID específico do vídeo para incorporação (ex: dQw4w9WgXcQ para YouTube)"
        onChange={(e) => handleInputChange('promotional_video_embed_id', e.target.value)}
        onBlur={(e) => handleInputBlur('promotional_video_embed_id', e.target.value)}
      />

      {/* Video Description */}
      <ValidatedInput
        label="Descrição do Vídeo"
        type="textarea"
        name="promotional_video_description"
        value={formData.promotional_video_description || ''}
        placeholder="Descreva o conteúdo do vídeo (opcional)"
        rows={3}
        maxLength={500}
        error={getFieldError('promotional_video_description')}
        helperText="Breve descrição do que o vídeo mostra sobre seu projeto"
        showCharCount
        onChange={(e) => handleInputChange('promotional_video_description', e.target.value)}
        onBlur={(e) => handleInputBlur('promotional_video_description', e.target.value)}
      />

      {/* Video Preview Section */}
      {formData.promotional_video_url && (
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Video className="w-5 h-5 text-gray-600" />
            <h4 className="text-sm font-medium text-gray-700">Preview do Vídeo</h4>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {formData.promotional_video_platform === 'youtube' && <Youtube className="w-4 h-4 text-red-600" />}
              {formData.promotional_video_platform === 'tiktok' && <span className="text-xs font-bold">TikTok</span>}
              {formData.promotional_video_platform === 'vimeo' && <span className="text-xs font-bold text-blue-600">Vimeo</span>}
              <span>{formData.promotional_video_platform || 'Plataforma'}</span>
            </div>
            <a
              href={formData.promotional_video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-impacta-600 hover:text-impacta-700"
            >
              <ExternalLink className="w-4 h-4" />
              Ver vídeo
            </a>
          </div>
        </div>
      )}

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
          className="bg-green-600 hover:bg-green-700"
        >
          Finalizar Projeto
        </Button>
      </div>

      {/* Help Text */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm text-blue-800 font-medium">Dica sobre Vídeos:</p>
            <p className="text-sm text-blue-700 mt-1">
              Um vídeo promocional pode aumentar significativamente o interesse dos investidores. Mostre o projeto em ação, depoimentos de beneficiários ou resultados alcançados.
            </p>
          </div>
        </div>
      </div>

      {/* Completion Message */}
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-green-800 font-medium">
            Parabéns! Você está prestes a finalizar o cadastro do seu projeto.
          </p>
        </div>
        <p className="text-sm text-green-700 mt-1">
          Após finalizar, seu projeto será enviado para análise e poderá receber investimentos.
        </p>
      </div>
    </div>
  );
});

Step9_Video.displayName = 'Step9_Video';

export default Step9_Video;