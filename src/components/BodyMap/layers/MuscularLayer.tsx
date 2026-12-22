import React from 'react';
import type { BiologicalSex } from '../../../types/anatomy';

interface Props {
  sex: BiologicalSex;
}

export const MuscularLayer: React.FC<Props> = ({ sex }) => {
  const shSpread = sex === 'female' ? 12 : 0;

  return (
    <g filter="url(#atlasShadow)">
      {/* Head & Neck muscles */}
      <g fill="url(#muscleMain)" stroke="#4c0d13" strokeWidth="0.7">
        {/* Temporalis & Masseter */}
        <path d="M174 52 Q178 36 196 42 Q192 64 178 72 Z" opacity="0.88" />
        <path d="M246 52 Q242 36 224 42 Q228 64 242 72 Z" opacity="0.88" />
        <ellipse cx="184" cy="98" rx="8" ry="16" transform="rotate(-12 184 98)" />
        <ellipse cx="236" cy="98" rx="8" ry="16" transform="rotate(12 236 98)" />
        {/* Frontalis & Orbicularis */}
        <path d="M180 42 Q210 34 240 42 Q238 56 210 54 Q182 56 180 42 Z" opacity="0.72" />
        <ellipse cx="192" cy="73" rx="10" ry="6.5" opacity="0.78" />
        <ellipse cx="228" cy="73" rx="10" ry="6.5" opacity="0.78" />
        <ellipse cx="210" cy="110" rx="15" ry="7.5" opacity="0.8" />
        {/* Sternocleidomastoideus (V-shape neck) */}
        <path d="M181 112 L198 182 L208 182 L192 110 Z" />
        <path d="M239 112 L222 182 L212 182 L228 110 Z" />
        {/* Trapezius slopes */}
        <path d={`M188 134 Q158 158 ${134 + shSpread} 192 L182 186 Z`} opacity="0.9" />
        <path d={`M232 134 Q262 158 ${286 - shSpread} 192 L238 186 Z`} opacity="0.9" />
      </g>

      {/* Torso Musculature */}
      <g>
        {/* Pectoralis major (fan-shaped) */}
        <path
          d={`M${138 + shSpread} 194 Q174 186 208 196 L208 266 Q170 278 ${142 + shSpread} 258 Z`}
          fill="url(#muscleMain)"
          stroke="#4c0d13"
          strokeWidth="0.9"
        />
        <path
          d={`M${282 - shSpread} 194 Q246 186 212 196 L212 266 Q250 278 ${278 - shSpread} 258 Z`}
          fill="url(#muscleMain)"
          stroke="#4c0d13"
          strokeWidth="0.9"
        />
        {/* Striation overlay on Pectoralis */}
        <path
          d={`M${138 + shSpread} 194 Q174 186 208 196 L208 266 Q170 278 ${142 + shSpread} 258 Z`}
          fill="url(#muscleStriations)"
        />
        <path
          d={`M${282 - shSpread} 194 Q246 186 212 196 L212 266 Q250 278 ${278 - shSpread} 258 Z`}
          fill="url(#muscleStriations)"
        />

        {/* Deltoids */}
        <path
          d={`M${138 + shSpread} 190 Q${106 + shSpread} 198 ${100 + shSpread} 240 L${120 + shSpread} 274 Q${136 + shSpread} 250 ${144 + shSpread} 218 Z`}
          fill="url(#muscleLight)"
          stroke="#4c0d13"
          strokeWidth="0.9"
        />
        <path
          d={`M${282 - shSpread} 190 Q${314 - shSpread} 198 ${320 - shSpread} 240 L${300 - shSpread} 274 Q${284 - shSpread} 250 ${276 - shSpread} 218 Z`}
          fill="url(#muscleLight)"
          stroke="#4c0d13"
          strokeWidth="0.9"
        />

        {/* Rectus abdominis (6-pack with Linea alba & white tendinous intersections) */}
        <g fill="url(#muscleMain)" stroke="#4c0d13" strokeWidth="0.8">
          {[278, 320, 362, 404].map((ay, idx) => (
            <React.Fragment key={ay}>
              <rect x={182} y={ay} width="24" height={idx === 3 ? 62 : 34} rx="6" />
              <rect x={214} y={ay} width="24" height={idx === 3 ? 62 : 34} rx="6" />
            </React.Fragment>
          ))}
        </g>
        {/* Linea alba & tendinous aponeurosis */}
        <rect x="206" y="196" width="8" height="278" rx="4" fill="url(#tendonGrad)" opacity="0.88" />
        {[314, 356, 398].map((ty) => (
          <rect key={ty} x="180" y={ty} width="60" height="5" rx="2" fill="url(#tendonGrad)" opacity="0.8" />
        ))}

        {/* Obliquus externus & Serratus anterior */}
        <g fill="url(#muscleLight)" stroke="#4c0d13" strokeWidth="0.7">
          <path d={`M${142 + shSpread} 270 Q156 300 179 312 L179 448 Q148 446 144 378 Z`} opacity="0.92" />
          <path d={`M${278 - shSpread} 270 Q264 300 241 312 L241 448 Q272 446 276 378 Z`} opacity="0.92" />
        </g>
        {/* White Inguinal Ligaments */}
        <line x1="154" y1="454" x2="206" y2="508" stroke="url(#tendonGrad)" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="266" y1="454" x2="214" y2="508" stroke="url(#tendonGrad)" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Arms (Biceps, Brachialis, Brachioradialis, Forearm Flexors) */}
      <g fill="url(#muscleMain)" stroke="#4c0d13" strokeWidth="0.8">
        <ellipse cx={106 + shSpread * 0.7} cy="306" rx="14" ry="44" transform={`rotate(18 ${106 + shSpread * 0.7} 306)`} />
        <ellipse cx={314 - shSpread * 0.7} cy="306" rx="14" ry="44" transform={`rotate(-18 ${314 - shSpread * 0.7} 306)`} />
        <ellipse cx={82 + shSpread * 0.5} cy="388" rx="11" ry="42" transform={`rotate(15 ${82 + shSpread * 0.5} 388)`} />
        <ellipse cx={338 - shSpread * 0.5} cy="388" rx="11" ry="42" transform={`rotate(-15 ${338 - shSpread * 0.5} 388)`} />
      </g>
      {/* White forearm tendons */}
      <g stroke="url(#tendonGrad)" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        <line x1={74 + shSpread * 0.4} y1="422" x2={68 + shSpread * 0.4} y2="462" />
        <line x1={346 - shSpread * 0.4} y1="422" x2={352 - shSpread * 0.4} y2="462" />
      </g>

      {/* Legs (Quadriceps: Rectus femoris, Vastus lateralis/medialis, Adductors, Tibialis anterior) */}
      <g fill="url(#muscleMain)" stroke="#4c0d13" strokeWidth="0.85">
        {/* Left thigh (viewer left) */}
        <path d="M148 486 Q134 556 146 646 L160 650 Q162 566 170 492 Z" fill="url(#muscleLight)" />
        <ellipse cx="170" cy="566" rx="14" ry="74" transform="rotate(3 170 566)" />
        <path d="M180 496 Q198 548 190 644 L177 648 Q182 564 176 500 Z" />
        {/* Right thigh (viewer right) */}
        <path d="M272 486 Q286 556 274 646 L260 650 Q258 566 250 492 Z" fill="url(#muscleLight)" />
        <ellipse cx="250" cy="566" rx="14" ry="74" transform="rotate(-3 250 566)" />
        <path d="M240 496 Q222 548 230 644 L243 648 Q238 564 244 500 Z" />

        {/* Sartorius ribbon */}
        <path d="M148 486 Q178 552 192 652" fill="none" stroke="#c83c47" strokeWidth="7" strokeLinecap="round" opacity="0.72" />
        <path d="M272 486 Q242 552 228 652" fill="none" stroke="#c83c47" strokeWidth="7" strokeLinecap="round" opacity="0.72" />

        {/* Calves (Gastrocnemius & Tibialis anterior) */}
        <ellipse cx="164" cy="756" rx="16" ry="62" />
        <ellipse cx="256" cy="756" rx="16" ry="62" />
      </g>
      {/* Striation overlay on quads */}
      <g opacity="0.65">
        <ellipse cx="170" cy="566" rx="13" ry="70" fill="url(#muscleStriations)" transform="rotate(3 170 566)" />
        <ellipse cx="250" cy="566" rx="13" ry="70" fill="url(#muscleStriations)" transform="rotate(-3 250 566)" />
      </g>
      {/* Patellar Tendons & Knees */}
      <g fill="url(#tendonGrad)" stroke="#78716c" strokeWidth="0.8">
        <ellipse cx="172" cy="664" rx="12" ry="15" />
        <ellipse cx="248" cy="664" rx="12" ry="15" />
        <rect x="167" y="676" width="10" height="24" rx="3" />
        <rect x="243" y="676" width="10" height="24" rx="3" />
        {/* Shin tendons */}
        <rect x="160" y="818" width="9" height="44" rx="4" />
        <rect x="251" y="818" width="9" height="44" rx="4" />
      </g>
    </g>
  );
};
