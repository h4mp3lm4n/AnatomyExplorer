import React from 'react';
import type { BiologicalSex } from '../../../types/anatomy';

interface Props {
  sex: BiologicalSex;
}

export const OrgansLayer: React.FC<Props> = ({ sex }) => {
  return (
    <g filter="url(#atlasShadow)">
      {/* Brain (realistic cortical gyri/sulci, cerebellum, brainstem) */}
      <g>
        <path
          d="M178 62 C178 32 201 26 210 32 C219 26 242 32 242 62 C242 82 229 90 210 86 C191 90 178 82 178 62 Z"
          fill="url(#brainGrad)"
          stroke="#7e423d"
          strokeWidth="1.2"
        />
        {/* Gyri folds */}
        <g fill="none" stroke="#8f4c46" strokeWidth="1" strokeLinecap="round" opacity="0.72">
          <path d="M186 48 Q196 42 205 50" />
          <path d="M215 50 Q224 42 234 48" />
          <path d="M183 62 Q194 58 204 64" />
          <path d="M216 64 Q226 58 237 62" />
          <path d="M188 75 Q198 70 206 76" />
          <path d="M214 76 Q222 70 232 75" />
          <line x1="210" y1="32" x2="210" y2="86" />
        </g>
        {/* Cerebellum */}
        <ellipse cx="228" cy="88" rx="13" ry="8.5" fill="#c98780" stroke="#7e423d" strokeWidth="0.9" />
        {/* Brainstem */}
        <rect x="204" y="88" width="12" height="22" rx="4" fill="#d9a59b" stroke="#7e423d" strokeWidth="0.8" />
      </g>

      {/* Larynx, ringed Trachea & Bronchi */}
      <g>
        <path d="M198 148 L222 148 L219 166 L201 166 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="0.9" />
        <rect x="203" y="166" width="14" height="50" rx="5" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />
        {[172, 179, 186, 193, 200, 207].map((ty) => (
          <line key={ty} x1="204" y1={ty} x2="216" y2={ty} stroke="#94a3b8" strokeWidth="1.4" />
        ))}
        {/* Esophagus tucked behind */}
        <line x1="210" y1="142" x2="214" y2="338" stroke="#c4745c" strokeWidth="5.5" opacity="0.65" />
      </g>

      {/* Realistic Lobed Lungs */}
      <g>
        {/* Right Lung (viewer left, 3 lobes) */}
        <path
          d="M200 202 C170 204 149 234 150 278 C150 302 172 308 198 296 Z"
          fill="url(#lungRightGrad)"
          stroke="#753437"
          strokeWidth="1.2"
        />
        <path d="M154 252 Q178 248 199 258" fill="none" stroke="#6b2e31" strokeWidth="1" opacity="0.72" />
        <path d="M152 274 Q176 268 198 282" fill="none" stroke="#6b2e31" strokeWidth="1" opacity="0.72" />
        {/* Left Lung (viewer right, 2 lobes + cardiac notch) */}
        <path
          d="M220 202 C250 204 271 234 270 278 C270 302 248 308 228 296 C234 282 232 258 220 248 Z"
          fill="url(#lungLeftGrad)"
          stroke="#753437"
          strokeWidth="1.2"
        />
        <path d="M266 254 Q244 258 226 276" fill="none" stroke="#6b2e31" strokeWidth="1" opacity="0.72" />
      </g>

      {/* Realistic 3D Heart with Great Vessels & Coronary Arteries */}
      <g>
        {/* Aortic arch */}
        <path d="M208 232 Q208 212 222 214 Q230 218 226 238" fill="none" stroke="#b91c1c" strokeWidth="9" strokeLinecap="round" />
        {/* Pulmonary trunk */}
        <path d="M214 236 Q226 226 238 232" fill="none" stroke="#1d4ed8" strokeWidth="7" strokeLinecap="round" />
        {/* Superior vena cava */}
        <line x1="196" y1="210" x2="198" y2="246" stroke="#1e40af" strokeWidth="7" strokeLinecap="round" />
        {/* Ventricular body */}
        <path
          d="M208 242 C194 232 184 250 194 272 C204 290 220 298 230 294 C242 288 244 264 234 248 C227 238 214 236 208 242 Z"
          fill="url(#heart3dGrad)"
          stroke="#4c0d13"
          strokeWidth="1.2"
        />
        {/* Coronary vessels */}
        <path d="M214 248 Q220 268 226 288" fill="none" stroke="#fca5a5" strokeWidth="1.4" opacity="0.88" />
        <path d="M216 256 Q204 266 198 274" fill="none" stroke="#fca5a5" strokeWidth="1.1" opacity="0.8" />
      </g>

      {/* Muscular Dome Diaphragm */}
      <path
        d="M150 318 Q182 296 210 312 Q238 296 270 318"
        fill="none"
        stroke="#b5444e"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Liver, Gallbladder, Stomach, Spleen, Pancreas */}
      <g>
        <path
          d="M154 328 Q192 316 220 330 C216 356 176 374 158 370 C152 356 151 340 154 328 Z"
          fill="url(#liver3dGrad)"
          stroke="#3b120d"
          strokeWidth="1.2"
        />
        {/* Falciform ligament */}
        <line x1="196" y1="324" x2="191" y2="360" stroke="#f5d0c5" strokeWidth="1.6" opacity="0.65" />
        {/* Gallbladder */}
        <ellipse cx="188" cy="374" rx="6.5" ry="10" fill="url(#gallbladderGrad)" stroke="#14532d" strokeWidth="0.9" />
        {/* Spleen */}
        <ellipse cx="256" cy="356" rx="9" ry="16" fill="url(#spleen3dGrad)" stroke="#3b0764" strokeWidth="1" />
        {/* Pancreas behind stomach */}
        <path d="M196 382 Q220 374 244 382 Q240 392 218 390 Q198 392 196 382 Z" fill="url(#pancreasGrad)" stroke="#78350f" strokeWidth="0.8" />
        {/* J-shaped Stomach */}
        <path
          d="M212 332 C240 326 258 348 248 374 C236 392 208 390 202 372 C216 368 222 348 212 332 Z"
          fill="url(#stomach3dGrad)"
          stroke="#6b2e1b"
          strokeWidth="1.2"
        />
      </g>

      {/* Retroperitoneal Kidneys + Adrenals */}
      <g>
        <ellipse cx="180" cy="402" rx="11" ry="18" fill="url(#kidney3dGrad)" stroke="#3b120d" strokeWidth="1" />
        <ellipse cx="240" cy="398" rx="11" ry="18" fill="url(#kidney3dGrad)" stroke="#3b120d" strokeWidth="1" />
        <polygon points="170,386 188,386 179,374" fill="#d97706" stroke="#78350f" strokeWidth="0.7" />
        <polygon points="231,382 249,382 240,370" fill="#d97706" stroke="#78350f" strokeWidth="0.7" />
      </g>

      {/* Haustrated Large Intestine */}
      <path
        d="M170 476 L170 416 Q170 398 188 402 Q210 408 232 402 Q250 398 250 416 L250 468 Q250 484 228 486 L210 500"
        fill="none"
        stroke="url(#colonGrad)"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M170 476 L170 416 Q170 398 188 402 Q210 408 232 402 Q250 398 250 416 L250 468 Q250 484 228 486 L210 500"
        fill="none"
        stroke="#5e3218"
        strokeWidth="17"
        strokeDasharray="1.6 12"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Coiled Small Intestine */}
      <path
        d="M185 422 Q210 414 235 424 Q210 434 185 440 Q210 450 235 452 Q210 466 185 466 Q210 478 230 472"
        fill="none"
        stroke="url(#smallIntGrad)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ureters & Urinary Bladder */}
      <path d="M181 420 Q188 468 200 500" fill="none" stroke="#cbd5e1" strokeWidth="2.6" />
      <path d="M239 416 Q232 468 220 500" fill="none" stroke="#cbd5e1" strokeWidth="2.6" />
      <ellipse cx="210" cy="508" rx="16" ry="12.5" fill="url(#bladderGrad)" stroke="#6b341e" strokeWidth="1" />

      {/* Sex-specific Reproductive Organs */}
      {sex === 'female' ? (
        <g>
          {/* Uterus, Fallopian tubes, Ovaries */}
          <path d="M210 512 L198 518 L202 536 Q210 542 218 536 L222 518 Z" fill="#e11d48" fillOpacity="0.82" stroke="#881337" strokeWidth="1" />
          <path d="M200 518 Q186 514 182 522" fill="none" stroke="#fb7185" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M220 518 Q234 514 238 522" fill="none" stroke="#fb7185" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="180" cy="526" rx="5.5" ry="4" fill="#fda4af" stroke="#881337" strokeWidth="0.8" />
          <ellipse cx="240" cy="526" rx="5.5" ry="4" fill="#fda4af" stroke="#881337" strokeWidth="0.8" />
        </g>
      ) : (
        <g>
          {/* Prostate, Vas deferens, Testes */}
          <ellipse cx="210" cy="526" rx="9" ry="7" fill="#db2777" fillOpacity="0.78" stroke="#831843" strokeWidth="0.9" />
          <path d="M204 526 Q196 542 199 556" fill="none" stroke="#f9a8d4" strokeWidth="1.8" />
          <path d="M216 526 Q224 542 221 556" fill="none" stroke="#f9a8d4" strokeWidth="1.8" />
          <ellipse cx="199" cy="560" rx="5.5" ry="7.5" fill="#f472b6" fillOpacity="0.85" stroke="#831843" strokeWidth="0.9" />
          <ellipse cx="221" cy="560" rx="5.5" ry="7.5" fill="#f472b6" fillOpacity="0.85" stroke="#831843" strokeWidth="0.9" />
        </g>
      )}
    </g>
  );
};
