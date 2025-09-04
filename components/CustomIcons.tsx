import React from 'react';
import { Svg, Path, Circle, Line, Rect, G } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const AntitabagismoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Cigarro */}
    <Rect x="4" y="10" width="14" height="4" rx="2" fill={color} />
    <Rect x="16" y="11" width="2" height="2" rx="1" fill={color} />
    
    {/* Fumaça */}
    <Path d="M19 8C19 8 20 7 20 6C20 5 19 4 19 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Path d="M21 9C21 9 22 8 22 7C22 6 21 5 21 5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    
    {/* Sinal de proibido */}
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none" />
    <Line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const AlcoolicosIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Taça de vinho */}
    <Path d="M8 2H16L15 8C15 11.314 12.314 14 9 14H9C5.686 14 3 11.314 3 8L2 2H8Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Path d="M8 2H16" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Line x1="9" y1="14" x2="9" y2="20" stroke={color} strokeWidth="2" />
    <Line x1="6" y1="20" x2="12" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" />
    
    {/* Líquido */}
    <Path d="M4 6C4 6 6 8 8 8C10 8 12 6 14 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </Svg>
);

export const SaudeIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Estetoscópio */}
    <Path d="M11 2C11 2 13 2 13 4C13 6 11 6 11 6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M5 2C5 2 7 2 7 4C7 6 5 6 5 6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M11 6V12C11 14.209 9.209 16 7 16H5C2.791 16 1 14.209 1 12V6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M13 6V12C13 14.209 14.791 16 17 16H19C21.209 16 23 14.209 23 12V6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    
    {/* Diafragma */}
    <Circle cx="20" cy="18" r="3" stroke={color} strokeWidth="2" fill="none" />
    <Circle cx="20" cy="18" r="1" fill={color} />
    
    {/* Coração */}
    <Path d="M8 10C8 8.5 9 7.5 10.5 7.5C11.5 7.5 12 8 12 8S12.5 7.5 13.5 7.5C15 7.5 16 8.5 16 10C16 12 12 15 12 15S8 12 8 10Z" fill={color} />
  </Svg>
);

export const NotificacaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Sino */}
    <Path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Indicador de notificação */}
    <Circle cx="18" cy="6" r="3" fill={color} />
    <Circle cx="18" cy="6" r="1.5" fill="#FF0000" />
  </Svg>
);

export const EducacaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Chapéu de formatura */}
    <Path d="M22 10L12 5L2 10L12 15L22 10Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <Path d="M6 12V16C6 17.1046 8.68629 20 12 20C15.3137 20 18 17.1046 18 16V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Borla */}
    <Line x1="22" y1="10" x2="22" y2="16" stroke={color} strokeWidth="2" />
    <Circle cx="22" cy="16" r="1" fill={color} />
    
    {/* Livros */}
    <Rect x="8" y="18" width="8" height="1" fill={color} />
    <Rect x="9" y="19" width="6" height="1" fill={color} />
    <Rect x="10" y="20" width="4" height="1" fill={color} />
  </Svg>
);

export const FinanceiroIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Cifrão */}
    <Path d="M12 1V23" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6312 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6312 13.6815 18 14.5717 18 15.5C18 16.4283 17.6312 17.3185 16.9749 17.9749C16.3185 18.6312 15.4283 19 14.5 19H6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Seta de crescimento */}
    <Path d="M18 6L21 3L18 0" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M15 3H21" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    
    {/* Gráfico */}
    <Path d="M3 20L7 16L11 18L15 14" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CidadaoIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Prédio governamental */}
    <Rect x="2" y="8" width="20" height="14" stroke={color} strokeWidth="2" fill="none" />
    
    {/* Colunas */}
    <Line x1="6" y1="8" x2="6" y2="22" stroke={color} strokeWidth="2" />
    <Line x1="10" y1="8" x2="10" y2="22" stroke={color} strokeWidth="2" />
    <Line x1="14" y1="8" x2="14" y2="22" stroke={color} strokeWidth="2" />
    <Line x1="18" y1="8" x2="18" y2="22" stroke={color} strokeWidth="2" />
    
    {/* Telhado/Frontão */}
    <Path d="M2 8L12 2L22 8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Entrada */}
    <Rect x="10" y="16" width="4" height="6" fill={color} />
    
    {/* Escadas */}
    <Line x1="1" y1="22" x2="23" y2="22" stroke={color} strokeWidth="2" />
    <Line x1="2" y1="20" x2="22" y2="20" stroke={color} strokeWidth="1" />
    
    {/* Pessoa */}
    <Circle cx="12" cy="12" r="1.5" fill={color} />
    <Path d="M10.5 14.5C10.5 14.5 11 14 12 14C13 14 13.5 14.5 13.5 14.5" stroke={color} strokeWidth="1" strokeLinecap="round" />
  </Svg>
);

