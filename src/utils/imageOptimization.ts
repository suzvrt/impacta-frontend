/**
 * Image Optimization Utilities for SDG Icons
 * 
 * This file contains utilities and recommendations for optimizing
 * the SDG icon images in the application.
 */

// Image size analysis for SDG icons
export interface ImageInfo {
  filename: string;
  sizeKB: number;
  recommended: boolean;
  notes: string;
}

// Current SDG icon analysis based on the files provided
export const SDG_IMAGE_ANALYSIS: ImageInfo[] = [
  { filename: 'SDG-1.svg', sizeKB: 7, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-2.svg', sizeKB: 6, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-3.svg', sizeKB: 4, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-4.svg', sizeKB: 4, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-5.svg', sizeKB: 4, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-6.svg', sizeKB: 4, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-7.svg', sizeKB: 5, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-8.svg', sizeKB: 7, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-9.svg', sizeKB: 6, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-10.svg', sizeKB: 6, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-11.svg', sizeKB: 9, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-12.svg', sizeKB: 7, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-13.svg', sizeKB: 9, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-14.svg', sizeKB: 4, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-15.svg', sizeKB: 5, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-16.svg', sizeKB: 7, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
  { filename: 'SDG-17.svg', sizeKB: 6, recommended: true, notes: 'Excellent - SVG format, scalable and optimized' },
];

/**
 * Get optimization recommendations for SDG images
 */
export const getOptimizationRecommendations = () => {
  const totalSize = SDG_IMAGE_ANALYSIS.reduce((sum, img) => sum + img.sizeKB, 0);
  const largeImages = SDG_IMAGE_ANALYSIS.filter(img => img.sizeKB > 100);
  const averageSize = totalSize / SDG_IMAGE_ANALYSIS.length;

  return {
    totalSize: Math.round(totalSize),
    averageSize: Math.round(averageSize),
    largeImages,
    recommendations: [
      'Current total bundle size: ~' + Math.round(totalSize) + 'KB for all SDG icons',
      largeImages.length > 0 
        ? `Consider optimizing ${largeImages.length} larger images (>100KB): ${largeImages.map(img => img.filename.split('.')[0].split('_').pop()).join(', ')}`
        : 'All images are well optimized!',
      'Icons load lazily so initial bundle impact is minimal',
      'Consider using WebP format for even better compression',
      'Current PNG format ensures maximum compatibility'
    ]
  };
};

/**
 * Image optimization best practices for web
 */
export const OPTIMIZATION_GUIDELINES = {
  targetSizes: {
    small: '< 50KB', // For icons 32px and below
    medium: '< 100KB', // For icons 64px to 128px
    large: '< 200KB', // For icons 256px and above
  },
  formats: {
    png: 'Best for icons with transparency and sharp edges',
    webp: 'Modern format with 25-35% better compression',
    svg: 'Vector format, best for simple graphics but larger for complex designs'
  },
  techniques: [
    'Use PNG optimization tools like TinyPNG or ImageOptim',
    'Consider responsive images for different screen densities',
    'Implement lazy loading (already done in SDGIcon component)',
    'Use proper caching headers for static assets',
    'Consider using a CDN for global distribution'
  ]
};

/**
 * Performance monitoring for image loading
 */
export const measureImageLoadTime = (imageSrc: string): Promise<number> => {
  return new Promise((resolve) => {
    const startTime = performance.now();
    const img = new Image();
    
    img.onload = () => {
      const loadTime = performance.now() - startTime;
      resolve(loadTime);
    };
    
    img.onerror = () => {
      resolve(-1); // Error loading
    };
    
    img.src = imageSrc;
  });
};

/**
 * Preload critical SDG images
 */
export const preloadCriticalSDGs = (sdgNumbers: number[]) => {
  // This would be used to preload the most commonly used SDG icons
  // Based on analytics or usage patterns
  sdgNumbers.forEach((sdg) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = new URL(`../assets/sdg_icons/SDG-${sdg}.svg`, import.meta.url).href;
    document.head.appendChild(link);
  });
};

export const downloadSDGIcon = (sdg: number) => {
  const link = document.createElement('a');
  link.href = new URL(`../assets/sdg_icons/SDG-${sdg}.svg`, import.meta.url).href;
  link.download = `SDG-${sdg}.svg`;
  link.click();
};

export default {
  SDG_IMAGE_ANALYSIS,
  getOptimizationRecommendations,
  OPTIMIZATION_GUIDELINES,
  measureImageLoadTime,
  preloadCriticalSDGs,
  downloadSDGIcon,
}; 