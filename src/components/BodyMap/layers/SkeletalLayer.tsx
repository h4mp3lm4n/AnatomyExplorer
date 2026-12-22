import React from 'react';
import type { BiologicalSex } from '../../../types/anatomy';

interface Props {
  sex: BiologicalSex;
}

export const SkeletalLayer: React.FC<Props> = ({ sex }) => {
  const isFemale = sex === 'female';
  const shSpread = isFemale ? 11 : 0;
  const hipHalf = isFemale ? 58 : 49;

  return (
    <g filter="url(#atlasShadow)" stroke="#6b6252" strokeWidth="0.9">
      {/* Realistic Cranium & Facial Skeleton */}
      <g>
        <ellipse cx="210" cy="60" rx="35" ry="42" fill="url(#boneMain)" />
        {/* Zygomatic arches & jaw */}
        <path
          d="M177 72 Q178 96 188 106 L192 122 Q210 132 228 122 L232 106 Q242 96 243 72"
          fill="url(#boneMain)"
        />
        {/* Eye Orbits */}
        <ellipse cx="194" cy="74" rx="10" ry="8.5" fill="#1e293b" stroke="#574e3f" strokeWidth="1" />
        <ellipse cx="226" cy="74" rx="10" ry="8.5" fill="#1e293b" stroke="#574e3f" strokeWidth="1" />
        {/* Piriform nasal cavity */}
        <path d="M210 80 L204 96 Q210 99 216 96 Z" fill="#1e293b" stroke="none" />
        {/* Maxilla & Mandible Teeth */}
        <rect x="196" y="103" width="28" height="10" rx="3" fill="#f8fafc" stroke="#78716c" strokeWidth="0.6" />
        {[200, 205, 210, 215, 220].map((tx) => (
          <line key={tx} x1={tx} y1="103" x2={tx} y2="113" stroke="#94a3b8" strokeWidth="0.6" />
        ))}
        <line x1="196" y1="108" x2="224" y2="108" stroke="#64748b" strokeWidth="0.7" />
        {/* Coronal suture */}
        <path d="M180 42 Q210 34 240 42" fill="none" stroke="#8a7f6c" strokeWidth="0.8" strokeDasharray="2 2" />
      </g>

      {/* Vertebral Column + Intervertebral Discs */}
      <g>
        {Array.from({ length: 20 }).map((_, i) => {
          const yy = 132 + i * 17.5;
          const w = i < 5 ? 16 : i < 14 ? 20 : 24;
          return (
            <React.Fragment key={i}>
              <rect x={210 - w / 2} y={yy} width={w} height="12" rx="3.5" fill="url(#boneMain)" />
              <rect x={210 - (w - 2) / 2} y={yy + 12} width={w - 2} height="4.5" rx="2" fill="#94a3b8" opacity="0.7" stroke="none" />
            </React.Fragment>
          );
        })}
      </g>

      {/* Clavicles (S-curved) */}
      <path d={`M203 190 Q168 179 ${134 + shSpread} 195`} fill="none" stroke="url(#boneMain)" strokeWidth="7.5" strokeLinecap="round" />
      <path d={`M217 190 Q252 179 ${286 - shSpread} 195`} fill="none" stroke="url(#boneMain)" strokeWidth="7.5" strokeLinecap="round" />

      {/* Sternum (Manubrium, Corpus, Xiphoid) */}
      <path d="M200 192 L220 192 L217 209 L219 278 L210 296 L201 278 L203 209 Z" fill="url(#boneMain)" />

      {/* 12 Pairs of Anatomically Curved Ribs + Costal Cartilage */}
      <g fill="none" strokeLinecap="round">
        {[202, 219, 236, 253, 270, 287, 304, 321, 338, 355].map((ry, idx) => {
          const span = (idx < 6 ? 52 + idx * 4.5 : 79 - (idx - 5) * 6) - shSpread * 0.45;
          const isTrue = idx < 7;
          return (
            <React.Fragment key={ry}>
              {/* Bone rib */}
              <path d={`M200 ${ry} Q${210 - span} ${ry - 2} ${210 - span * 0.72} ${ry + 21}`} stroke="url(#boneVert)" strokeWidth="5.8" />
              <path d={`M220 ${ry} Q${210 + span} ${ry - 2} ${210 + span * 0.72} ${ry + 21}`} stroke="url(#boneVert)" strokeWidth="5.8" />
              {/* Costal cartilage connecting to sternum */}
              {isTrue && (
                <>
                  <path d={`M${210 - span * 0.72} ${ry + 21} Q${210 - span * 0.35} ${ry + 18} 202 ${ry + 4}`} stroke="url(#cartilageGrad)" strokeWidth="4.2" />
                  <path d={`M${210 + span * 0.72} ${ry + 21} Q${210 + span * 0.35} ${ry + 18} 218 ${ry + 4}`} stroke="url(#cartilageGrad)" strokeWidth="4.2" />
                </>
              )}
            </React.Fragment>
          );
        })}
      </g>

      {/* Sex-Dimorphic Pelvis (wider inlet & obtuse subpubic angle for female) */}
      <g fill="url(#boneMain)">
        <path
          d={[
            `M${210 - hipHalf} 468`,
            `Q${210 - hipHalf + 18} 446 210 472`,
            `Q${210 + hipHalf - 18} 446 ${210 + hipHalf} 468`,
            `Q${210 + hipHalf + 8} 512 ${210 + hipHalf - 14} 538`,
            isFemale ? `Q232 558 210 532` : `Q226 550 210 526`,
            isFemale ? `Q188 558 ${210 - hipHalf + 14} 538` : `Q194 550 ${210 - hipHalf + 14} 526`,
            `Q${210 - hipHalf - 8} 512 ${210 - hipHalf} 468 Z`
          ].join(' ')}
        />
        {/* Obturator foramina */}
        <ellipse cx={isFemale ? 182 : 185} cy="512" rx={isFemale ? 13 : 10} ry={isFemale ? 15 : 13} fill="#0f172a" fillOpacity="0.65" />
        <ellipse cx={isFemale ? 238 : 235} cy="512" rx={isFemale ? 13 : 10} ry={isFemale ? 15 : 13} fill="#0f172a" fillOpacity="0.65" />
        {/* Sacrum wedge */}
        <path d="M196 468 L224 468 L215 516 L205 516 Z" fill="url(#boneVert)" />
      </g>

      {/* Arms (Humerus, Radius, Ulna, Hand Bones) */}
      <g fill="none" stroke="url(#boneMain)" strokeLinecap="round">
        {/* Left arm */}
        <line x1={126 + shSpread} y1="208" x2={100 + shSpread * 0.6} y2="338" strokeWidth="10" />
        <line x1={98 + shSpread * 0.6} y1="344" x2={72 + shSpread * 0.3} y2="442" strokeWidth="6.5" />
        <line x1={104 + shSpread * 0.6} y1="346" x2={83 + shSpread * 0.3} y2="442" strokeWidth="4.8" />
        {/* Right arm */}
        <line x1={294 - shSpread} y1="208" x2={320 - shSpread * 0.6} y2="338" strokeWidth="10" />
        <line x1={322 - shSpread * 0.6} y1="344" x2={348 - shSpread * 0.3} y2="442" strokeWidth="6.5" />
        <line x1={316 - shSpread * 0.6} y1="346" x2={337 - shSpread * 0.3} y2="442" strokeWidth="4.8" />
      </g>
      {/* Hands (Metacarpals & Phalanges) */}
      {[-1, 1].map((side) => {
        const hx = side === -1 ? 76 + shSpread * 0.3 : 344 - shSpread * 0.3;
        return (
          <g key={side} stroke="url(#boneMain)" strokeWidth="2.4" strokeLinecap="round">
            <line x1={hx} y1="448" x2={hx + side * 12} y2="478" />
            <line x1={hx + side * 2} y1="450" x2={hx + side * 2} y2="486" />
            <line x1={hx - side * 2} y1="450" x2={hx - side * 4} y2="488" />
            <line x1={hx - side * 6} y1="450" x2={hx - side * 10} y2="484" />
            <line x1={hx - side * 10} y1="446" x2={hx - side * 18} y2="468" />
          </g>
        );
      })}

      {/* Legs (Femurs, Patellas, Tibia, Fibula, Feet) */}
      <g fill="none" stroke="url(#boneMain)" strokeLinecap="round">
        {/* Left leg */}
        <line x1="168" y1="518" x2="176" y2="656" strokeWidth="14" />
        <line x1="174" y1="676" x2="165" y2="836" strokeWidth="11" />
        <line x1="162" y1="684" x2="155" y2="834" strokeWidth="4.2" />
        {/* Right leg */}
        <line x1="252" y1="518" x2="244" y2="656" strokeWidth="14" />
        <line x1="246" y1="676" x2="255" y2="836" strokeWidth="11" />
        <line x1="258" y1="684" x2="265" y2="834" strokeWidth="4.2" />
      </g>
      {/* Femur heads & greater trochanters */}
      <circle cx="168" cy="518" r="10.5" fill="url(#boneMain)" />
      <circle cx="252" cy="518" r="10.5" fill="url(#boneMain)" />
      {/* Patellas */}
      <ellipse cx="176" cy="666" rx="9" ry="10.5" fill="url(#boneMain)" />
      <ellipse cx="244" cy="666" rx="9" ry="10.5" fill="url(#boneMain)" />
      {/* Feet (Tarsals, Metatarsals, Toes) */}
      <path d="M150 842 L176 842 L172 878 L138 878 Z" fill="url(#boneMain)" />
      <path d="M244 842 L270 842 L282 878 L248 878 Z" fill="url(#boneMain)" />
    </g>
  );
};
