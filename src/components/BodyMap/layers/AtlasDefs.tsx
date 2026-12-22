import React from 'react';
import type { ThemeMode } from '../../../types/anatomy';

interface AtlasDefsProps {
  theme: ThemeMode;
}

export const AtlasDefs: React.FC<AtlasDefsProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <defs>
      {/* Background Aura */}
      <radialGradient id="atlasAura" cx="50%" cy="38%" r="55%">
        <stop offset="0%" stopColor={isDark ? '#38bdf8' : '#0284c7'} stopOpacity={isDark ? '0.16' : '0.09'} />
        <stop offset="60%" stopColor={isDark ? '#1e293b' : '#cbd5e1'} stopOpacity="0.06" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>

      {/* Realistic Skin Gradients (warm anatomical shading) */}
      <linearGradient id="skinMain" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor={isDark ? '#8c6148' : '#c99372'} />
        <stop offset="28%" stopColor={isDark ? '#c69374' : '#e6b898'} />
        <stop offset="50%" stopColor={isDark ? '#d9ab8c' : '#f1cbb0'} />
        <stop offset="72%" stopColor={isDark ? '#c28d6e' : '#e2b290'} />
        <stop offset="100%" stopColor={isDark ? '#7d543e' : '#bd8463'} />
      </linearGradient>

      <radialGradient id="skinHighlight" cx="44%" cy="35%" r="58%">
        <stop offset="0%" stopColor="#ffe4cf" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#7a4c36" stopOpacity="0" />
      </radialGradient>

      {/* Subcutaneous Adipose Tissue (Lobule Pattern + Gradient) */}
      <linearGradient id="fatBase" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#b45309" stopOpacity="0.92" />
        <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.94" />
        <stop offset="50%" stopColor="#fcd34d" stopOpacity="0.96" />
        <stop offset="72%" stopColor="#eab308" stopOpacity="0.94" />
        <stop offset="100%" stopColor="#92400e" stopOpacity="0.92" />
      </linearGradient>
      <pattern id="fatLobules" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="url(#fatBase)" opacity="0.22" />
        <circle cx="3.5" cy="3.5" r="2.6" fill="#fde68a" fillOpacity="0.55" stroke="#b45309" strokeWidth="0.45" />
        <circle cx="9.2" cy="4.2" r="2.2" fill="#fcd34d" fillOpacity="0.5" stroke="#b45309" strokeWidth="0.45" />
        <circle cx="5.8" cy="9.2" r="2.7" fill="#fbbf24" fillOpacity="0.52" stroke="#92400e" strokeWidth="0.45" />
        <circle cx="1.2" cy="9.6" r="1.7" fill="#fde68a" fillOpacity="0.42" stroke="#b45309" strokeWidth="0.35" />
      </pattern>

      {/* Striated Muscle Gradients & Fiber Texture */}
      <linearGradient id="muscleMain" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5f1219" />
        <stop offset="30%" stopColor="#a62632" />
        <stop offset="52%" stopColor="#c83c47" />
        <stop offset="78%" stopColor="#921d28" />
        <stop offset="100%" stopColor="#4c0d13" />
      </linearGradient>
      <linearGradient id="muscleLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d14b56" />
        <stop offset="55%" stopColor="#9e242f" />
        <stop offset="100%" stopColor="#69141d" />
      </linearGradient>
      <linearGradient id="tendonGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f1ece1" />
        <stop offset="50%" stopColor="#d9d1c3" />
        <stop offset="100%" stopColor="#bdb3a3" />
      </linearGradient>
      <pattern id="muscleStriations" width="6" height="10" patternUnits="userSpaceOnUse">
        <line x1="1" y1="0" x2="1" y2="10" stroke="#450a0a" strokeWidth="0.6" opacity="0.32" />
        <line x1="3.5" y1="0" x2="3.5" y2="10" stroke="#fca5a5" strokeWidth="0.5" opacity="0.22" />
        <line x1="5.2" y1="0" x2="5.2" y2="10" stroke="#450a0a" strokeWidth="0.45" opacity="0.24" />
      </pattern>

      {/* Realistic Ivory Bone Shading */}
      <linearGradient id="boneMain" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9c927d" />
        <stop offset="28%" stopColor="#e6dfd0" />
        <stop offset="52%" stopColor="#f5f0e6" />
        <stop offset="78%" stopColor="#d4cbb8" />
        <stop offset="100%" stopColor="#8c816d" />
      </linearGradient>
      <linearGradient id="boneVert" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f2ede2" />
        <stop offset="65%" stopColor="#d9d0be" />
        <stop offset="100%" stopColor="#9e937f" />
      </linearGradient>
      <linearGradient id="cartilageGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#64748b" stopOpacity="0.65" />
        <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#64748b" stopOpacity="0.65" />
      </linearGradient>

      {/* Organ Gradients */}
      <radialGradient id="brainGrad" cx="42%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#f7cfc4" />
        <stop offset="60%" stopColor="#dfa499" />
        <stop offset="100%" stopColor="#9e625b" />
      </radialGradient>
      <radialGradient id="lungRightGrad" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#f3b6b2" />
        <stop offset="55%" stopColor="#d47a79" />
        <stop offset="100%" stopColor="#8d4447" />
      </radialGradient>
      <radialGradient id="lungLeftGrad" cx="55%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#f3b6b2" />
        <stop offset="55%" stopColor="#d47a79" />
        <stop offset="100%" stopColor="#8d4447" />
      </radialGradient>
      <radialGradient id="heart3dGrad" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#e35656" />
        <stop offset="48%" stopColor="#a81d25" />
        <stop offset="100%" stopColor="#5e0d12" />
      </radialGradient>
      <radialGradient id="liver3dGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#a84932" />
        <stop offset="55%" stopColor="#7c2d1f" />
        <stop offset="100%" stopColor="#4a1811" />
      </radialGradient>
      <radialGradient id="gallbladderGrad" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#86efac" />
        <stop offset="55%" stopColor="#22a559" />
        <stop offset="100%" stopColor="#14532d" />
      </radialGradient>
      <radialGradient id="stomach3dGrad" cx="35%" cy="35%" r="68%">
        <stop offset="0%" stopColor="#f1ad8c" />
        <stop offset="58%" stopColor="#c46b4b" />
        <stop offset="100%" stopColor="#7f3822" />
      </radialGradient>
      <radialGradient id="spleen3dGrad" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#a8559f" />
        <stop offset="65%" stopColor="#6b2762" />
        <stop offset="100%" stopColor="#42153d" />
      </radialGradient>
      <radialGradient id="kidney3dGrad" cx="36%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#b45a46" />
        <stop offset="60%" stopColor="#7d3025" />
        <stop offset="100%" stopColor="#4a1913" />
      </radialGradient>
      <linearGradient id="pancreasGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f5d996" />
        <stop offset="55%" stopColor="#d9aa5b" />
        <stop offset="100%" stopColor="#9c7131" />
      </linearGradient>
      <linearGradient id="colonGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8b48a" />
        <stop offset="50%" stopColor="#c78458" />
        <stop offset="100%" stopColor="#8b4f2b" />
      </linearGradient>
      <linearGradient id="smallIntGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5c9a8" />
        <stop offset="55%" stopColor="#d68d65" />
        <stop offset="100%" stopColor="#9e5a39" />
      </linearGradient>
      <radialGradient id="bladderGrad" cx="42%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#f3c6a5" />
        <stop offset="65%" stopColor="#c97d56" />
        <stop offset="100%" stopColor="#7c4028" />
      </radialGradient>

      {/* Soft depth shadow for cutaway organs & plates */}
      <filter id="atlasShadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.4" floodColor="#000000" floodOpacity={isDark ? '0.52' : '0.26'} />
      </filter>
      <filter id="nerveGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="1.4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
};
