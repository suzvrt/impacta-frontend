import { forwardRef } from 'react';
import React from 'react';

// Import all SDG icons
import sdg01 from '../../assets/sdg_icons/SDG-1.svg';
import sdg02 from '../../assets/sdg_icons/SDG-2.svg';
import sdg03 from '../../assets/sdg_icons/SDG-3.svg';
import sdg04 from '../../assets/sdg_icons/SDG-4.svg';
import sdg05 from '../../assets/sdg_icons/SDG-5.svg';
import sdg06 from '../../assets/sdg_icons/SDG-6.svg';
import sdg07 from '../../assets/sdg_icons/SDG-7.svg';
import sdg08 from '../../assets/sdg_icons/SDG-8.svg';
import sdg09 from '../../assets/sdg_icons/SDG-9.svg';
import sdg10 from '../../assets/sdg_icons/SDG-10.svg';
import sdg11 from '../../assets/sdg_icons/SDG-11.svg';
import sdg12 from '../../assets/sdg_icons/SDG-12.svg';
import sdg13 from '../../assets/sdg_icons/SDG-13.svg';
import sdg14 from '../../assets/sdg_icons/SDG-14.svg';
import sdg15 from '../../assets/sdg_icons/SDG-15.svg';
import sdg16 from '../../assets/sdg_icons/SDG-16.svg';
import sdg17 from '../../assets/sdg_icons/SDG-17.svg';

interface SDGIconProps {
  sdg: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  showTooltip?: boolean;
  onClick?: () => void;
}

// Mapping of SDG numbers to imported images
const sdgIcons: Record<number, string> = {
  1: sdg01,
  2: sdg02,
  3: sdg03,
  4: sdg04,
  5: sdg05,
  6: sdg06,
  7: sdg07,
  8: sdg08,
  9: sdg09,
  10: sdg10,
  11: sdg11,
  12: sdg12,
  13: sdg13,
  14: sdg14,
  15: sdg15,
  16: sdg16,
  17: sdg17,
};

// SDG titles in Portuguese
const sdgTitles: Record<number, string> = {
  1: 'Erradicação da Pobreza',
  2: 'Fome Zero e Agricultura Sustentável',
  3: 'Saúde e Bem-Estar',
  4: 'Educação de Qualidade',
  5: 'Igualdade de Gênero',
  6: 'Água Potável e Saneamento',
  7: 'Energia Limpa e Acessível',
  8: 'Trabalho Decente e Crescimento Econômico',
  9: 'Indústria, Inovação e Infraestrutura',
  10: 'Redução das Desigualdades',
  11: 'Cidades e Comunidades Sustentáveis',
  12: 'Consumo e Produção Responsáveis',
  13: 'Ação Contra a Mudança Global do Clima',
  14: 'Vida na Água',
  15: 'Vida Terrestre',
  16: 'Paz, Justiça e Instituições Eficazes',
  17: 'Parcerias e Meios de Implementação',
};

export const SDGIcon = forwardRef<HTMLImageElement, SDGIconProps>(
  ({ sdg, size = 'md', className = '', showTooltip = true, onClick }, ref) => {
    const iconSrc = sdgIcons[sdg];
    const title = sdgTitles[sdg];

    if (!iconSrc) {
      console.warn(`SDG icon not found for SDG ${sdg}`);
      return null;
    }

    const sizeClasses = {
      xs: 'h-4 w-4',
      sm: 'h-6 w-6',
      md: 'h-8 w-8',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16',
      '2xl': 'h-20 w-20',
    };

    const tooltipText = showTooltip ? `ODS ${sdg}: ${title}` : undefined;

    return (
      <img
        ref={ref}
        src={iconSrc}
        alt={`ODS ${sdg}: ${title}`}
        title={tooltipText}
        className={`
          ${sizeClasses[size]} 
          ${onClick ? 'cursor-pointer' : 'cursor-help'}
          transition-transform hover:scale-110
          object-contain
          ${className}
        `}
        onClick={onClick}
        loading="lazy"
      />
    );
  }
);

SDGIcon.displayName = 'SDGIcon';

export { sdgTitles, sdgIcons }; 