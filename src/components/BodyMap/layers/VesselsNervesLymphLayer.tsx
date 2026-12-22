import React from 'react';
import type { BiologicalSex } from '../../../types/anatomy';

interface Props {
  sex: BiologicalSex;
  mode: 'vessels' | 'nerves' | 'lymphEndocrine';
}

export const VesselsNervesLymphLayer: React.FC<Props> = ({ sex, mode }) => {
  const shSpread = sex === 'female' ? 10 : 0;

  if (mode === 'vessels') {
    return (
      <g fill="none" strokeLinecap="round" opacity="0.9">
        {/* Arterial Tree (Red) */}
        <g stroke="#ef4444">
          <path d="M206 232 Q204 214 198 218 L198 486" strokeWidth="4.6" />
          {/* Carotids & Brain */}
          <path d="M198 216 L193 90" strokeWidth="2.8" />
          <path d="M208 214 L222 92" strokeWidth="2.4" />
          {/* Subclavian / Brachial / Radial / Ulnar */}
          <path d={`M198 220 L${132 + shSpread} 214 L${100 + shSpread * 0.5} 342 L${74 + shSpread * 0.3} 448`} strokeWidth="2.8" />
          <path d={`M206 218 L${288 - shSpread} 214 L${320 - shSpread * 0.5} 342 L${346 - shSpread * 0.3} 448`} strokeWidth="2.8" />
          {/* Renal branches */}
          <line x1="198" y1="398" x2="180" y2="400" strokeWidth="2.4" />
          <line x1="198" y1="396" x2="240" y2="396" strokeWidth="2.4" />
          {/* Iliac / Femoral / Tibial */}
          <path d="M198 486 L176 544 L178 688 L166 854" strokeWidth="3.2" />
          <path d="M198 486 L236 544 L238 688 L250 854" strokeWidth="3.2" />
        </g>

        {/* Venous Tree (Blue) */}
        <g stroke="#3b82f6">
          <path d="M214 236 L216 492" strokeWidth="4.2" />
          <path d="M214 218 L201 94" strokeWidth="2.3" />
          <path d="M218 220 L232 94" strokeWidth="2.3" />
          <path d={`M214 222 L${124 + shSpread} 226 L${92 + shSpread * 0.5} 352 L${68 + shSpread * 0.3} 446`} strokeWidth="2.4" />
          <path d={`M214 222 L${296 - shSpread} 226 L${328 - shSpread * 0.5} 352 L${352 - shSpread * 0.3} 446`} strokeWidth="2.4" />
          <line x1="216" y1="402" x2="180" y2="404" strokeWidth="2.1" />
          <line x1="216" y1="400" x2="240" y2="400" strokeWidth="2.1" />
          <path d="M216 492 L168 548 L170 690 L158 856" strokeWidth="2.8" />
          <path d="M216 492 L244 548 L246 690 L258 856" strokeWidth="2.8" />
        </g>
      </g>
    );
  }

  if (mode === 'nerves') {
    return (
      <g fill="none" stroke="#facc15" strokeLinecap="round" filter="url(#nerveGlow)" opacity="0.88">
        {/* Spinal Cord */}
        <line x1="210" y1="90" x2="210" y2="424" strokeWidth="3.8" />
        {/* Brachial Plexus & Arms */}
        <path d={`M210 190 L${138 + shSpread} 218 L${100 + shSpread * 0.5} 348 L${74 + shSpread * 0.3} 466`} strokeWidth="2" />
        <path d={`M210 190 L${282 - shSpread} 218 L${320 - shSpread * 0.5} 348 L${346 - shSpread * 0.3} 466`} strokeWidth="2" />
        {/* Intercostal nerves */}
        {[224, 248, 272, 296, 320, 344, 368].map((ny) => (
          <React.Fragment key={ny}>
            <path d={`M210 ${ny} L164 ${ny + 14}`} strokeWidth="1.2" />
            <path d={`M210 ${ny} L256 ${ny + 14}`} strokeWidth="1.2" />
          </React.Fragment>
        ))}
        {/* Lumbosacral plexus, Sciatic & Femoral nerves */}
        <path d="M210 422 L176 544 L170 694 L162 858" strokeWidth="2.2" />
        <path d="M210 422 L244 544 L250 694 L258 858" strokeWidth="2.2" />
        <path d="M206 432 L188 538 L184 656" strokeWidth="1.4" />
        <path d="M214 432 L232 538 L236 656" strokeWidth="1.4" />
      </g>
    );
  }

  // Lymphatic & Endocrine layer
  return (
    <g>
      {/* Lymphatic Ducts */}
      <g fill="none" stroke="#34d399" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.82">
        <line x1="214" y1="184" x2="214" y2="478" />
        <path d="M186 178 L214 202" />
        <path d="M234 178 L214 202" />
        <path d="M148 232 L214 246" />
        <path d="M272 232 L214 246" />
        <path d="M186 492 L214 470" />
        <path d="M234 492 L214 470" />
      </g>
      {/* Lymph Node Clusters */}
      {[
        [186, 178], [184, 190], [234, 178], [236, 190],
        [146 + shSpread * 0.6, 232], [274 - shSpread * 0.6, 232],
        [186, 492], [234, 492], [198, 444], [222, 444]
      ].map(([lx, ly], i) => (
        <circle key={i} cx={lx} cy={ly} r="4" fill="#10b981" stroke="#ecfdf5" strokeWidth="1" />
      ))}
      {/* Endocrine Glands */}
      <circle cx="210" cy="78" r="4.5" fill="#c084fc" stroke="#faf5ff" strokeWidth="1" />
      <path d="M198 175 Q210 183 222 175 Q225 186 215 188 Q210 181 205 188 Q195 186 198 175 Z" fill="#c084fc" stroke="#7e22ce" strokeWidth="1" />
      <ellipse cx="210" cy="216" rx="8.5" ry="12" fill="#34d399" fillOpacity="0.82" stroke="#065f46" strokeWidth="1" />
    </g>
  );
};
