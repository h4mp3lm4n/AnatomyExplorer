import React from 'react';
import type { BiologicalSex } from '../../../types/anatomy';

interface Props {
  sex: BiologicalSex;
  mode: 'skin' | 'fat';
}

export function getBodyOutlinePath(sex: BiologicalSex): string {
  if (sex === 'female') {
    return [
      'M210 18',
      'C182 18 168 42 169 72',
      'C170 98 182 117 192 126',
      'C195 140 193 158 189 170',
      'L162 183 C136 194 118 208 109 238',
      'L86 318 L66 404 L51 452',
      'C48 463 54 470 60 463 L69 445',
      'L64 478 C63 485 70 487 74 478 L79 454',
      'L78 486 C78 494 85 495 87 486 L89 456',
      'L90 481 C91 488 98 488 99 479 L98 449',
      'L105 440 C110 431 104 414 98 403',
      'L114 330 L138 266',
      'C146 296 144 330 144 358',
      'C146 392 152 418 144 448',
      'C134 480 128 506 132 542',
      'C136 574 146 616 148 660',
      'L145 752 L147 826 L136 870',
      'C132 885 143 897 161 897',
      'C178 897 184 888 184 873 L183 826 L193 704',
      'L202 586 C205 572 215 572 218 586',
      'L227 704 L237 826 L236 873',
      'C236 888 242 897 259 897',
      'C277 897 288 885 284 870 L273 826 L275 752 L272 660',
      'C274 616 284 574 288 542',
      'C292 506 286 480 276 448',
      'C268 418 274 392 276 358',
      'C276 330 274 296 282 266',
      'L306 330 L322 403',
      'C316 414 310 431 315 440 L322 449',
      'L321 479 C322 488 329 488 330 481 L331 456',
      'L333 486 C335 495 342 494 342 486 L341 454',
      'L346 478 C350 487 357 485 356 478 L351 445',
      'L360 463 C366 470 372 463 369 452 L354 404 L334 318 L311 238',
      'C302 208 284 194 258 183 L231 170',
      'C227 158 225 140 228 126',
      'C238 117 250 98 251 72 C252 42 238 18 210 18 Z'
    ].join(' ');
  }

  // Male athletic anatomical silhouette (broader shoulders, straighter waist, narrower pelvis)
  return [
    'M210 18',
    'C180 18 164 42 165 73',
    'C166 100 179 119 189 128',
    'C191 142 189 160 184 172',
    'L150 184 C121 195 102 212 94 244',
    'L73 324 L56 408 L42 456',
    'C39 467 46 474 53 466 L62 448',
    'L57 480 C56 488 64 489 67 480 L72 455',
    'L71 488 C71 496 79 497 81 488 L83 458',
    'L84 483 C85 490 92 490 93 481 L92 451',
    'L99 442 C104 432 98 415 92 404',
    'L108 332 L131 268',
    'C138 302 140 340 144 374',
    'C148 408 148 440 142 478',
    'C136 512 136 544 140 582',
    'C144 616 146 658 146 690',
    'L143 760 L146 828 L135 872',
    'C131 887 143 898 161 898',
    'C179 898 185 889 185 874 L184 828 L194 704',
    'L202 586 C205 572 215 572 218 586',
    'L226 704 L236 828 L235 874',
    'C235 889 241 898 259 898',
    'C277 898 289 887 285 872 L274 828 L277 760 L274 690',
    'C274 658 276 616 280 582',
    'C284 544 284 512 278 478',
    'C272 440 272 408 276 374',
    'C280 340 282 302 289 268',
    'L312 332 L328 404',
    'C322 415 316 432 321 442 L328 451',
    'L327 481 C328 490 335 490 336 483 L337 458',
    'L339 488 C341 497 349 496 349 488 L348 455',
    'L353 480 C356 489 364 488 363 480 L358 448',
    'L367 466 C374 474 381 467 378 456 L364 408 L347 324 L326 244',
    'C318 212 299 195 270 184 L236 172',
    'C231 160 229 142 231 128',
    'C241 119 254 100 255 73 C256 42 240 18 210 18 Z'
  ].join(' ');
}

export const BodySilhouetteAndFatLayer: React.FC<Props> = ({ sex, mode }) => {
  const outline = getBodyOutlinePath(sex);

  if (mode === 'skin') {
    return (
      <g>
        <path
          d={outline}
          fill="url(#skinMain)"
          stroke={sex === 'female' ? 'rgba(130, 82, 58, 0.72)' : 'rgba(110, 70, 50, 0.75)'}
          strokeWidth="1.7"
        />
        <path d={outline} fill="url(#skinHighlight)" />
        {/* Ears */}
        <ellipse cx={sex === 'female' ? 168 : 164} cy="77" rx="5.5" ry="13.5" fill="url(#skinMain)" stroke="rgba(120,76,52,0.55)" strokeWidth="1" />
        <ellipse cx={sex === 'female' ? 252 : 256} cy="77" rx="5.5" ry="13.5" fill="url(#skinMain)" stroke="rgba(120,76,52,0.55)" strokeWidth="1" />

        {/* Subtle Anatomical Surface Contours */}
        <g fill="none" stroke="rgba(120, 72, 48, 0.34)" strokeWidth="1.2" strokeLinecap="round">
          {/* Facial landmarks */}
          <path d="M185 68 Q193 64 201 67" />
          <path d="M219 67 Q227 64 235 68" />
          <path d="M206 72 L204 92 Q210 96 216 92 L214 72" opacity="0.65" />
          <path d="M198 110 Q210 114 222 110" />
          {/* Clavicle hollows */}
          <path d={sex === 'female' ? 'M190 189 Q168 186 146 196' : 'M186 189 Q158 185 132 197'} />
          <path d={sex === 'female' ? 'M230 189 Q252 186 274 196' : 'M234 189 Q262 185 288 197'} />
          {/* Chest / breast contour */}
          {sex === 'female' ? (
            <>
              <path d="M150 250 C148 278 172 296 198 286 C204 282 204 268 202 256" strokeWidth="1.5" opacity="0.48" />
              <path d="M270 250 C272 278 248 296 222 286 C216 282 216 268 218 256" strokeWidth="1.5" opacity="0.48" />
              <circle cx="176" cy="272" r="2.2" fill="rgba(160, 92, 72, 0.35)" stroke="none" />
              <circle cx="244" cy="272" r="2.2" fill="rgba(160, 92, 72, 0.35)" stroke="none" />
            </>
          ) : (
            <>
              <path d="M140 248 Q166 280 202 274" strokeWidth="1.4" opacity="0.45" />
              <path d="M280 248 Q254 280 218 274" strokeWidth="1.4" opacity="0.45" />
              <circle cx="164" cy="259" r="2" fill="rgba(140, 82, 62, 0.32)" stroke="none" />
              <circle cx="256" cy="259" r="2" fill="rgba(140, 82, 62, 0.32)" stroke="none" />
            </>
          )}
          {/* Umbilicus & Linea alba hint */}
          <line x1="210" y1="296" x2="210" y2="412" opacity="0.22" />
          <ellipse cx="210" cy="436" rx="3.2" ry="4.5" fill="rgba(105,60,40,0.4)" stroke="none" />
          {/* Knee hints */}
          <path d="M160 662 Q173 655 186 664" opacity="0.35" />
          <path d="M234 664 Q247 655 260 662" opacity="0.35" />
        </g>
      </g>
    );
  }

  // Subcutaneous Fat Layer (Adipose tissue lobules, sex-specific distribution)
  return (
    <g>
      <path d={outline} fill="url(#fatBase)" fillOpacity="0.34" stroke="#b45309" strokeWidth="1.1" />
      <path d={outline} fill="url(#fatLobules)" opacity="0.92" />

      {/* Accentuated adipose depots */}
      <g fill="#fbbf24" fillOpacity="0.38" stroke="#d97706" strokeWidth="0.9">
        {sex === 'female' ? (
          <>
            {/* Breast adipose tissue */}
            <ellipse cx="176" cy="264" rx="28" ry="26" />
            <ellipse cx="244" cy="264" rx="28" ry="26" />
            {/* Gynoid hip & thigh fat pads */}
            <ellipse cx="152" cy="492" rx="22" ry="52" transform="rotate(-10 152 492)" />
            <ellipse cx="268" cy="492" rx="22" ry="52" transform="rotate(10 268 492)" />
            <ellipse cx="170" cy="586" rx="21" ry="48" />
            <ellipse cx="250" cy="586" rx="21" ry="48" />
          </>
        ) : (
          <>
            {/* Android abdominal adipose depot */}
            <ellipse cx="210" cy="412" rx="52" ry="54" />
            <ellipse cx="164" cy="422" rx="18" ry="38" />
            <ellipse cx="256" cy="422" rx="18" ry="38" />
          </>
        )}
        {/* Cheek subcutaneous fat */}
        <ellipse cx="187" cy="96" rx="11" ry="13" />
        <ellipse cx="233" cy="96" rx="11" ry="13" />
        {/* Upper arm fat */}
        <ellipse cx="106" cy="314" rx="12" ry="36" transform="rotate(18 106 314)" />
        <ellipse cx="314" cy="314" rx="12" ry="36" transform="rotate(-18 314 314)" />
      </g>
    </g>
  );
};
