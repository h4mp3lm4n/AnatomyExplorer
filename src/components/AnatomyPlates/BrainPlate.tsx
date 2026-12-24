import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { PlateShell, type PlatePart } from './PlateShell';

const PARTS: PlatePart[] = [
  {
    id: 'frontal',
    label: 'Stirnlappen',
    latin: 'Lobus frontalis',
    color: '#e5989b',
    desc: {
      grundschule: 'Hier planst du deine Ideen, bewegst deine Muskeln und überlegst, was du sagen willst!',
      matura: 'Steuert Willkürmotorik (Gyrus praecentralis), Planung, Impulskontrolle und Sprache (Broca-Areal).',
      uni: 'Präfrontaler Cortex (Exekutivfunktionen), prämotorisches Areal, M1 (Betz-Zellen Lamina V) und Broca (BA 44/45).'
    }
  },
  {
    id: 'parietal',
    label: 'Scheitellappen',
    latin: 'Lobus parietalis',
    color: '#f2cc8f',
    desc: {
      grundschule: 'Merkt jede Berührung, Wärme, Kälte und sagt dir, wo deine Hände und Füße gerade sind.',
      matura: 'Primär somatosensorischer Cortex (Gyrus postcentralis) für Tastsinn, Schmerz, Temperatur und Raumorientierung.',
      uni: 'S1 (BA 3,1,2) mit somatotopem Homunkulus, posteriorer Parietalcortex (visuell-motorische Koordination).'
    }
  },
  {
    id: 'temporal',
    label: 'Schläfenlappen',
    latin: 'Lobus temporalis',
    color: '#90be6d',
    desc: {
      grundschule: 'Hört Musik und Stimmen und hilft dir, Wörter und Gesichter gut zu merken.',
      matura: 'Enthält Hörrinde, Sprachverständnis (Wernicke-Areal) und den Hippocampus für das Gedächtnis.',
      uni: 'Heschl-Querwindung (A1), Wernicke (BA 22), Hippocampusformation (LTP) und Amygdala im medialen Temporallappen.'
    }
  },
  {
    id: 'occipital',
    label: 'Hinterhauptslappen',
    latin: 'Lobus occipitalis',
    color: '#72b5e8',
    desc: {
      grundschule: 'Das Kino in deinem Kopf! Hier werden die Bilder aus deinen Augen zusammengesetzt.',
      matura: 'Primäre und sekundäre Sehrinde (V1/V2) zur Verarbeitung von Farben, Formen und Bewegung.',
      uni: 'Cortex striatus (BA 17, Gennari-Streifen) um den Sulcus calcarinus; Projektion über Radiatio optica.'
    }
  },
  {
    id: 'corpus-callosum',
    label: 'Balken & Thalamus',
    latin: 'Corpus callosum & Thalamus',
    color: '#c7a4ff',
    desc: {
      grundschule: 'Die große Brücke zwischen der linken und rechten Gehirnhälfte plus dem Postamt für alle Sinne.',
      matura: 'Faserbrücke aus ~200 Mio. Axonen verbindet beide Hemisphären; Thalamus filtert fast alle Sinnesreize.',
      uni: 'Kommissurenfaserbündel (Rostrum, Genu, Truncus, Splenium) und dienzephaler Thalamus („Tor zum Bewusstsein“).'
    }
  },
  {
    id: 'cerebellum',
    label: 'Kleinhirn',
    latin: 'Cerebellum',
    color: '#d48c7e',
    desc: {
      grundschule: 'Sorgt für super Gleichgewicht beim Balancieren und weiche, geschickte Bewegungen.',
      matura: 'Koordiniert Feinmotorik, Muskeltonus und Gleichgewicht; zeigt innen den „Lebensbaum“ (Arbor vitae).',
      uni: 'Dreischichtige Rinde (Purkinje-Zellen, GABAerg), tiefe Kerne und zerebelläre LTD für motorisches Lernen.'
    }
  },
  {
    id: 'brainstem',
    label: 'Hirnstamm',
    latin: 'Truncus encephali',
    color: '#b8a99a',
    desc: {
      grundschule: 'Dein automatischer Lebenswächter für Atmung, Herzschlag und Schutzreflexe.',
      matura: 'Mittelhirn, Brücke (Pons) und verlängertes Mark (Medulla oblongata) mit Atem- & Kreislaufzentren.',
      uni: 'Hirnnervenkerne III–XII, Prä-Bötzinger-Komplex, NTS, ARAS und decussatio pyramidum.'
    }
  }
];

export const BrainPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <PlateShell
      title="Gehirn — Explosionsmodell (Sagittal/Lateral)"
      subtitle={{
        grundschule: 'Drücke auf „Explodieren“ und entdecke alle bunten Zimmer deines Gehirns!',
        matura: 'Interaktive Auftrennung der Großhirnlappen, Zwischenhirn, Kleinhirn & Hirnstamm',
        uni: 'Encephalon: Telencephalon, Diencephalon, Metencephalon & Myelencephalon'
      }}
      level={level}
      parts={PARTS}
      defaultExploded={false}
    >
      {({ explode, selectedPartId, onSelectPart }) => {
        const hl = (id: string) => ({
          opacity: selectedPartId === id ? 1 : 0.88,
          stroke: selectedPartId === id ? '#facc15' : '#3d2420',
          strokeWidth: selectedPartId === id ? 2.6 : 1.3,
          cursor: 'pointer',
          transition: 'opacity 0.2s ease, stroke 0.2s ease'
        });

        return (
          <svg viewBox="0 0 420 300" aria-label="Gehirn Explosionsanimation">
            {/* Internal Corpus Callosum & Thalamus (revealed on explode) */}
            <g transform={`translate(0, ${-explode * 4})`} onClick={() => onSelectPart('corpus-callosum')}>
              <path
                d="M150 132 Q204 94 256 130 Q254 148 232 146 Q204 118 164 144 Z"
                fill="#c7a4ff"
                {...hl('corpus-callosum')}
              />
              <ellipse cx="212" cy="152" rx="22" ry="13" fill="#a78bfa" {...hl('corpus-callosum')} />
            </g>

            {/* Frontal Lobe */}
            <g transform={`translate(${-explode * 54}, ${-explode * 20})`} onClick={() => onSelectPart('frontal')}>
              <path
                d="M90 140 C86 82 132 48 188 46 L186 116 Q152 128 134 152 Q102 156 90 140 Z"
                fill="#e5989b"
                {...hl('frontal')}
              />
              <g fill="none" stroke="#6d3033" strokeWidth="1.2" opacity="0.6" pointerEvents="none">
                <path d="M104 116 Q126 98 148 106" />
                <path d="M114 86 Q142 70 168 84" />
                <path d="M104 134 Q124 126 142 132" />
              </g>
              <text x="132" y="76" textAnchor="middle" fill="#4a1d20" fontSize="7.4" fontWeight="800" pointerEvents="none">Frontal</text>
            </g>

            {/* Parietal Lobe */}
            <g transform={`translate(${explode * 12}, ${-explode * 36})`} onClick={() => onSelectPart('parietal')}>
              <path
                d="M190 46 Q254 44 282 92 L248 122 Q216 112 188 116 Z"
                fill="#f2cc8f"
                {...hl('parietal')}
              />
              <g fill="none" stroke="#7c5b22" strokeWidth="1.2" opacity="0.58" pointerEvents="none">
                <path d="M204 66 Q228 58 250 74" />
                <path d="M198 92 Q226 84 256 96" />
              </g>
              <text x="234" y="82" textAnchor="middle" fill="#5c3d0e" fontSize="7.4" fontWeight="800" pointerEvents="none">Parietal</text>
            </g>

            {/* Occipital Lobe */}
            <g transform={`translate(${explode * 58}, ${-explode * 4})`} onClick={() => onSelectPart('occipital')}>
              <path
                d="M284 94 Q324 126 306 168 L252 158 Q258 136 248 122 Z"
                fill="#72b5e8"
                {...hl('occipital')}
              />
              <g fill="none" stroke="#1e4d70" strokeWidth="1.2" opacity="0.55" pointerEvents="none">
                <path d="M270 124 Q292 126 302 142" />
                <path d="M262 146 Q282 146 294 156" />
              </g>
              <text x="284" y="138" textAnchor="middle" fill="#0c2d48" fontSize="7.2" fontWeight="800" pointerEvents="none">Occipital</text>
            </g>

            {/* Temporal Lobe */}
            <g transform={`translate(${-explode * 22}, ${explode * 30})`} onClick={() => onSelectPart('temporal')}>
              <path
                d="M138 152 Q188 126 248 138 L244 176 Q192 192 146 176 Z"
                fill="#90be6d"
                {...hl('temporal')}
              />
              <g fill="none" stroke="#2f521a" strokeWidth="1.2" opacity="0.58" pointerEvents="none">
                <path d="M158 158 Q192 148 228 156" />
                <path d="M164 172 Q196 166 226 170" />
              </g>
              <text x="194" y="168" textAnchor="middle" fill="#1b3a0d" fontSize="7.4" fontWeight="800" pointerEvents="none">Temporal</text>
            </g>

            {/* Cerebellum (Arbor Vitae cross-section) */}
            <g transform={`translate(${explode * 48}, ${explode * 38})`} onClick={() => onSelectPart('cerebellum')}>
              <ellipse cx="268" cy="196" rx="34" ry="24" fill="#d48c7e" {...hl('cerebellum')} />
              <path d="M250 198 L268 184 L286 198 M268 184 L268 212 M258 206 L268 196 L278 206" fill="none" stroke="#f8ecea" strokeWidth="2.1" strokeLinecap="round" pointerEvents="none" />
              <text x="268" y="232" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.2" fontWeight="700">Cerebellum</text>
            </g>

            {/* Brainstem (Midbrain, Pons, Medulla) */}
            <g transform={`translate(${explode * 4}, ${explode * 52})`} onClick={() => onSelectPart('brainstem')}>
              <path
                d="M206 164 L228 164 L232 188 Q236 202 224 210 L220 246 L204 246 L202 204 Q198 186 206 164 Z"
                fill="#b8a99a"
                {...hl('brainstem')}
              />
              <path d="M204 192 Q216 196 230 190" fill="none" stroke="#5c4d3e" strokeWidth="1.3" opacity="0.6" pointerEvents="none" />
              <text x="192" y="226" textAnchor="end" fill="var(--text-secondary)" fontSize="7.2" fontWeight="700">Hirnstamm</text>
            </g>

            {/* Subtle explosion guide lines when exploded */}
            {explode > 0.25 && (
              <g stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" opacity={explode * 0.7} pointerEvents="none">
                <line x1="210" y1="150" x2={150 - explode * 30} y2={110 - explode * 18} />
                <line x1="210" y1="150" x2={220 + explode * 10} y2={88 - explode * 28} />
                <line x1="210" y1="150" x2={275 + explode * 44} y2={132 - explode * 4} />
                <line x1="210" y1="150" x2={268 + explode * 36} y2={196 + explode * 28} />
              </g>
            )}
          </svg>
        );
      }}
    </PlateShell>
  );
};
