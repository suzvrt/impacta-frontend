import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/Button';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { videoSchema, type VideoData } from '../../lib/validators/project-schema';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';

interface Step9VideoProps {
  onNext: () => void;
  onBack: () => void;
}

const Step9_Video = memo(({ onNext, onBack }: Step9VideoProps) => {
  const { formData, setFormData, setErrors } = useProjectFormStore();

  const {
    register,
    handleSubmit,
    formState: { errors: formErrors, isValid },
    reset
  } = useForm<VideoData>({
    resolver: zodResolver(videoSchema),
    mode: 'onBlur',
    defaultValues: {
      promotional_video_url: formData.promotional_video_url || '',
      promotional_video_platform: formData.promotional_video_platform || '',
      promotional_video_embed_id: formData.promotional_video_embed_id || '',
      promotional_video_description: formData.promotional_video_description || ''
    }
  });

  useEffect(() => {
    const hasProjectData = !!formData.promotional_video_url || !!formData.promotional_video_platform || !!formData.promotional_video_embed_id || !!formData.promotional_video_description;
    if (hasProjectData) {
      reset({
        promotional_video_url: formData.promotional_video_url || '',
        promotional_video_platform: formData.promotional_video_platform || '',
        promotional_video_embed_id: formData.promotional_video_embed_id || '',
        promotional_video_description: formData.promotional_video_description || ''
      });
    }
  }, [formData.promotional_video_url, formData.promotional_video_platform, formData.promotional_video_embed_id, formData.promotional_video_description, reset]);

  const onSubmit = (data: VideoData) => {
    setFormData(data);
    setErrors({});
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Vídeo Promocional
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          URL do Vídeo
        </label>
        <Input
          {...register('promotional_video_url')}
          className={`w-full ${formErrors.promotional_video_url ? 'border-red-500' : ''}`}
          placeholder="Cole o link do vídeo (YouTube, TikTok, etc.)"
        />
        {formErrors.promotional_video_url && (
          <p className="text-red-500 text-sm mt-1">{formErrors.promotional_video_url.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Plataforma do Vídeo
        </label>
        <Input
          {...register('promotional_video_platform')}
          className={`w-full ${formErrors.promotional_video_platform ? 'border-red-500' : ''}`}
          placeholder="YouTube, TikTok, etc."
        />
        {formErrors.promotional_video_platform && (
          <p className="text-red-500 text-sm mt-1">{formErrors.promotional_video_platform.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          ID de Incorporação do Vídeo
        </label>
        <Input
          {...register('promotional_video_embed_id')}
          placeholder="ID do vídeo para embed (opcional)"
          error={!!formErrors.promotional_video_embed_id}
        />
        {formErrors.promotional_video_embed_id && (
          <p className="text-red-500 text-sm mt-1">{formErrors.promotional_video_embed_id.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Descrição do Vídeo
        </label>
        <Textarea
          {...register('promotional_video_description')}
          placeholder="Descreva o conteúdo do vídeo (opcional)"
          rows={3}
          error={!!formErrors.promotional_video_description}
        />
        {formErrors.promotional_video_description && (
          <p className="text-red-500 text-sm mt-1">{formErrors.promotional_video_description.message}</p>
        )}
      </div>

      <div className="flex justify-between pt-6">
        <Button type="button" variant="outline" onClick={onBack}>
          Anterior
        </Button>
        
        <Button type="submit" disabled={!isValid} className={!isValid ? 'opacity-50 cursor-not-allowed' : ''}>
          Finalizar
        </Button>
      </div>
    </form>
  );
});

Step9_Video.displayName = 'Step9_Video';

export default Step9_Video; 