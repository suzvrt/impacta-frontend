import { memo } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { designSystem } from '../../styles/components';
import { VideoPlatform } from '../../interfaces/Project';

interface VideoCardProps {
  videoUrl: string;
  platform: VideoPlatform;
  embedId: string;
  description?: string;
  title?: string;
  className?: string;
}

export const VideoCard = memo(({
  videoUrl,
  platform,
  embedId,
  description,
  title = 'Vídeo Promocional',
  className = ''
}: VideoCardProps) => {
  const getEmbedUrl = (platform: VideoPlatform, videoId: string): string => {
    switch (platform) {
      case VideoPlatform.YOUTUBE:
        return `https://www.youtube.com/embed/${videoId}`;
      case VideoPlatform.TIKTOK:
        return `https://www.tiktok.com/embed/v2/${videoId}`;
      default:
        return '';
    }
  };

  const getPlatformName = (platform: VideoPlatform): string => {
    switch (platform) {
      case VideoPlatform.YOUTUBE:
        return 'YouTube';
      case VideoPlatform.TIKTOK:
        return 'TikTok';
      default:
        return 'Vídeo';
    }
  };

  const getPlatformIcon = (platform: VideoPlatform): string => {
    return designSystem.video.icons[platform] || designSystem.video.icons.default;
  };

  const getPlatformBadgeColor = (platform: VideoPlatform): 'primary' | 'secondary' => {
    switch (platform) {
      case VideoPlatform.YOUTUBE:
        return 'primary';
      case VideoPlatform.TIKTOK:
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className={`${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={designSystem.video.title}>
          <span>{getPlatformIcon(platform)}</span>
          {title}
        </h3>
        <Badge 
          variant={getPlatformBadgeColor(platform)} 
          size="sm"
        >
          {getPlatformName(platform)}
        </Badge>
      </div>

      <div className="mb-4">
        {platform === VideoPlatform.YOUTUBE ? (
          <div className={designSystem.video.embed.youtube}>
            <iframe
              src={getEmbedUrl(platform, embedId)}
              title="YouTube video player"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : platform === VideoPlatform.TIKTOK ? (
          <div className={designSystem.video.embed.tiktok}>
            <iframe
              src={getEmbedUrl(platform, embedId)}
              title="TikTok video player"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className={designSystem.video.embed.fallback}>
            <div className="text-center text-gray-500">
              <span className="text-4xl mb-2 block">{designSystem.video.icons.default}</span>
              <p>Formato de vídeo não suportado</p>
            </div>
          </div>
        )}
      </div>

      {description && (
        <div>
          <h4 className={designSystem.video.metadata.label}>Sobre o vídeo</h4>
          <p className={designSystem.video.description}>
            {description}
          </p>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-navy-100">
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={designSystem.video.metadata.link}
        >
          <span>{designSystem.video.icons.external}</span>
          <span>Ver no {getPlatformName(platform)}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </Card>
  );
}); 