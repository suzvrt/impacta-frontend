import { memo, useState } from 'react';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { designSystem } from '../../../styles/components';
import { FieldError } from './FieldError';
import { 
  type StepComponentProps
} from './types';

interface VideoInfo {
  platform: string;
  videoId: string;
  isValid: boolean;
}

export const VideoStep = memo(({
  formData,
  errors,
  touched,
  onInputChange,
  getFieldProps
}: StepComponentProps) => {
  const [videoPreview, setVideoPreview] = useState<VideoInfo | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  // Video URL validation and preview
  const validateVideoUrl = (url: string): VideoInfo | null => {
    if (!url || typeof url !== 'string') {
      return null;
    }

    // YouTube patterns
    const youtubePatterns = [
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
      /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    ];

    // TikTok patterns
    const tiktokPatterns = [
      /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@[^\/]+\/video\/(\d+)/,
      /(?:https?:\/\/)?vm\.tiktok\.com\/([a-zA-Z0-9]+)/,
      /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/t\/([a-zA-Z0-9]+)/,
    ];

    // Check YouTube
    for (const pattern of youtubePatterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return {
          platform: 'youtube',
          videoId: match[1],
          isValid: true,
        };
      }
    }

    // Check TikTok
    for (const pattern of tiktokPatterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return {
          platform: 'tiktok',
          videoId: match[1],
          isValid: true,
        };
      }
    }

    return null;
  };

  const handleVideoUrlChange = (url: string) => {
    onInputChange('promotional_video_url', url);
    
    if (url) {
      setIsValidating(true);
      setTimeout(() => {
        const videoInfo = validateVideoUrl(url);
        setVideoPreview(videoInfo);
        
        if (videoInfo) {
          onInputChange('promotional_video_platform', videoInfo.platform);
          onInputChange('promotional_video_embed_id', videoInfo.videoId);
        } else {
          onInputChange('promotional_video_platform', '');
          onInputChange('promotional_video_embed_id', '');
        }
        
        setIsValidating(false);
      }, 500);
    } else {
      setVideoPreview(null);
      onInputChange('promotional_video_platform', '');
      onInputChange('promotional_video_embed_id', '');
    }
  };

  const getEmbedUrl = (platform: string, videoId: string): string => {
    switch (platform) {
      case 'youtube':
        return `https://www.youtube.com/embed/${videoId}`;
      case 'tiktok':
        return `https://www.tiktok.com/embed/v2/${videoId}`;
      default:
        return '';
    }
  };



  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className={`${designSystem.heading.h3} mb-2`}>
          Vídeo Promocional (Opcional)
        </h3>
        <p className="text-secondary-600">
          Adicione um vídeo do YouTube ou TikTok para apresentar seu projeto de forma mais impactante
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          URL do Vídeo
        </label>
        <Input
          value={formData.promotional_video_url}
          onChange={(e) => handleVideoUrlChange(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=... ou https://www.tiktok.com/@usuario/video/..."
          {...getFieldProps('promotional_video_url')}
        />
        <FieldError field="promotional_video_url" errors={errors} touched={touched} />
        
        {isValidating && (
          <p className="text-sm text-secondary-500 mt-1">
            Validando URL do vídeo...
          </p>
        )}
        
        {formData.promotional_video_url && !isValidating && !videoPreview && (
          <p className="text-sm text-red-600 mt-1">
            URL inválida. Use links do YouTube ou TikTok.
          </p>
        )}
        
        {videoPreview && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm text-green-600">
              {videoPreview.platform === 'youtube' ? 'YouTube' : 'TikTok'} detectado
            </span>
            <span className="text-xs text-secondary-500">
              ID: {videoPreview.videoId}
            </span>
          </div>
        )}
      </div>

      {videoPreview && (
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            Pré-visualização do Vídeo
          </label>
          <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4">
            {videoPreview.platform === 'youtube' ? (
              <div className="aspect-video">
                <iframe
                  src={getEmbedUrl(videoPreview.platform, videoPreview.videoId)}
                  title="YouTube video preview"
                  className="w-full h-full rounded"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : videoPreview.platform === 'tiktok' ? (
              <div className="aspect-[9/16] max-w-sm mx-auto">
                <iframe
                  src={getEmbedUrl(videoPreview.platform, videoPreview.videoId)}
                  title="TikTok video preview"
                  className="w-full h-full rounded"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="text-center py-8 text-secondary-500">
                Pré-visualização não disponível para esta plataforma
              </div>
            )}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          Descrição do Vídeo (Opcional)
        </label>
        <Textarea
          value={formData.promotional_video_description}
          onChange={(e) => onInputChange('promotional_video_description', e.target.value)}
          placeholder="Descreva brevemente o conteúdo do vídeo e como ele apresenta o projeto..."
          rows={3}
          maxLength={500}
          {...getFieldProps('promotional_video_description')}
        />
        <div className="flex justify-between items-center mt-1">
          <FieldError field="promotional_video_description" errors={errors} touched={touched} />
          <p className="text-sm text-secondary-500">
            {formData.promotional_video_description.length}/500 caracteres
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Dicas para um bom vídeo promocional:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Mantenha o vídeo curto e objetivo (1-3 minutos)</li>
          <li>• Mostre o impacto real do projeto na comunidade</li>
          <li>• Inclua depoimentos de beneficiários, se possível</li>
          <li>• Use linguagem clara e acessível</li>
          <li>• Certifique-se de que o vídeo está público para visualização</li>
        </ul>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h4 className="font-medium text-amber-900 mb-2">Formatos suportados:</h4>
        <div className="text-sm text-amber-800 space-y-2">
          <div>
            <strong>YouTube:</strong>
            <ul className="ml-4 mt-1">
              <li>• youtube.com/watch?v=VIDEO_ID</li>
              <li>• youtu.be/VIDEO_ID</li>
              <li>• youtube.com/shorts/VIDEO_ID</li>
            </ul>
          </div>
          <div>
            <strong>TikTok:</strong>
            <ul className="ml-4 mt-1">
              <li>• tiktok.com/@usuario/video/VIDEO_ID</li>
              <li>• vm.tiktok.com/VIDEO_ID</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}); 