import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type LiverMode = 'fed' | 'fasting' | 'bile';

export const LiverMetabolismAnimation: React.FC<Props> = ({ level, organId }) => {
  const initialMode: LiverMode = organId === 'gallenblase' ? 'bile' : 'fed';
  const [mode, setMode] = useState<LiverMode>(initialMode);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.45);
  const p = ((time % 1) + 1) % 1;

  const accent = mode === 'fed' ? '#a855f7' : mode === 'fasting' ? '#f97316' : '#eab308';

  // Hexagonal hepatic lobule vertices around center (210, 112)
  const hexPoints = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    return { x: 210 + Math.cos(a) * 90, y: 112 + Math.sin(a) * 78 };
  });
  const hexPath = hexPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ') + ' Z';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'fed'
              ? 'Leberläppchen: Nach Mahlzeit (Insulin · Glykogenaufbau)'
              : mode === 'fasting'
              ? 'Leberläppchen: Fastenphase (Glukagon · Glykogenolyse)'
              : 'Galle & Fettverdauung (Emulgierung im Duodenum)'}
          </h4>
          <span>
            {mode === 'fed' && 'Glukose aus der Pfortader → in Hepatozyten als Glykogen gespeichert'}
            {mode === 'fasting' && 'Glykogen wird abgebaut → Glukose fließt über die Zentralvene ins Blut'}
            {mode === 'bile' && 'Gallensäuren zerteilen große Fetttropfen in winzige Mizellen für die Lipase'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button type="button" className={`sim-btn ${mode === 'fed' ? 'primary' : ''}`} onClick={() => setMode('fed')}>Nach Mahlzeit</button>
          <button type="button" className={`sim-btn ${mode === 'fasting' ? 'primary' : ''}`} onClick={() => setMode('fasting')}>Fastenphase</button>
          <button type="button" className={`sim-btn ${mode === 'bile' ? 'primary' : ''}`} onClick={() => setMode('bile')}>Galle & Fett</button>
        </div>
      </div>

      <div className="sim-stage">
        {mode !== 'bile' ? (
          <svg viewBox="0 0 420 226" aria-label="Hexagonales Leberläppchen Stoffwechsel">
            <defs>
              <radialGradient id="lobuleGrad" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#451a03" stopOpacity="0.88" />
                <stop offset="60%" stopColor="#9a3412" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.85" />
              </radialGradient>
            </defs>

            {/* Hexagonal Hepatic Lobule */}
            <path d={hexPath} fill="url(#lobuleGrad)" stroke="#fdba74" strokeWidth="2.2" />

            {/* Radial liver sinusoids converging to central vein */}
            {hexPoints.map((pt, i) => (
              <g key={i}>
                <line x1={pt.x} y1={pt.y} x2="210" y2="112" stroke="#fca5a5" strokeWidth="7" strokeOpacity="0.35" />
                <line x1={pt.x} y1={pt.y} x2="210" y2="112" stroke="#991b1b" strokeWidth="3.2" strokeOpacity="0.8" />
                {/* Counter-current green bile canaliculus arrow toward portal triad */}
                <line
                  x1={210 + (pt.x - 210) * 0.32}
                  y1={112 + (pt.y - 112) * 0.32}
                  x2={210 + (pt.x - 210) * 0.85}
                  y2={112 + (pt.y - 112) * 0.85}
                  stroke="#a3e635"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                  opacity="0.7"
                />
                {/* Moving blood / glucose particles along sinusoid */}
                {[0, 0.5].map((off) => {
                  const f = ((p + off) % 1);
                  const px = pt.x + (210 - pt.x) * f;
                  const py = pt.y + (112 - pt.y) * f;
                  return (
                    <circle
                      key={off}
                      cx={px}
                      cy={py}
                      r={mode === 'fed' ? 4 : 3.5}
                      fill={mode === 'fed' ? '#38bdf8' : '#fb923c'}
                      stroke="#fff"
                      strokeWidth="0.6"
                    />
                  );
                })}
                {/* Portal triad nodes (Glisson) */}
                <g transform={`translate(${pt.x}, ${pt.y})`}>
                  <circle cx="-5" cy="-3" r="5.5" fill="#6366f1" stroke="#c7d2fe" strokeWidth="1" />
                  <circle cx="5" cy="-3" r="4.2" fill="#ef4444" stroke="#fecaca" strokeWidth="1" />
                  <circle cx="0" cy="5.5" r="3.8" fill="#84cc16" stroke="#d9f99d" strokeWidth="1" />
                </g>
              </g>
            ))}

            {/* Kupffer macrophage cells inside sinusoids */}
            <circle cx="176" cy="96" r="4.8" fill="#fde047" stroke="#713f12" strokeWidth="1" />
            <circle cx="246" cy="128" r="4.8" fill="#fde047" stroke="#713f12" strokeWidth="1" />

            {/* Central Vein */}
            <circle cx="210" cy="112" r="17" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="2.4" />
            <text x="210" y="115" textAnchor="middle" fill="#e0f2fe" fontSize="6.8" fontWeight="700">Zentralvene</text>

            {/* Legend / Callouts */}
            <text x="210" y="20" textAnchor="middle" fill={accent} fontSize="9.5" fontWeight="700">
              {mode === 'fed' ? 'Insulin aktiv → Hepatozyten speichern Glukose als Glykogen' : 'Glukagon aktiv → Glykogenolyse gibt Glukose ins Blut ab'}
            </text>

            <g transform="translate(14, 158)" fontSize="7.4">
              <circle cx="6" cy="0" r="4" fill="#6366f1" /><text x="15" y="3" fill="var(--text-secondary)">Pfortader (nährstoffreich)</text>
              <circle cx="6" cy="14" r="4" fill="#ef4444" /><text x="15" y="17" fill="var(--text-secondary)">Leberarterie (O₂-reich)</text>
              <circle cx="6" cy="28" r="4" fill="#84cc16" /><text x="15" y="31" fill="var(--text-secondary)">Gallengang (Gegenstrom!)</text>
            </g>
            <g transform="translate(298, 170)" fontSize="7.4">
              <circle cx="6" cy="0" r="4" fill="#fde047" /><text x="15" y="3" fill="var(--text-secondary)">Kupffer-Fresszellen</text>
              <circle cx="6" cy="14" r="4" fill={mode === 'fed' ? '#38bdf8' : '#fb923c'} />
              <text x="15" y="17" fill="var(--text-secondary)">{mode === 'fed' ? 'Glukose → Speicher' : 'Glukose → Blut'}</text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 420 226" aria-label="Galle und Emulgierung großer Fetttropfen in Mizellen">
            {/* Large fat globule on the left */}
            <g transform="translate(88, 112)">
              <circle r={42 - p * 6} fill="#facc15" fillOpacity="0.72" stroke="#ca8a04" strokeWidth="2.5" />
              <text x="0" y="4" textAnchor="middle" fill="#422006" fontSize="9.5" fontWeight="800">Großer</text>
              <text x="0" y="16" textAnchor="middle" fill="#422006" fontSize="9.5" fontWeight="800">Fetttropfen</text>
            </g>

            {/* Bile acid amphipathic molecules streaming from gallbladder */}
            <path d="M138 112 L198 112" stroke="#84cc16" strokeWidth="3.5" strokeDasharray="6 4" />
            <polygon points="196,106 208,112 196,118" fill="#84cc16" />
            <text x="168" y="96" textAnchor="middle" fill="#bef264" fontSize="8" fontWeight="700">Gallensäuren</text>
            <text x="168" y="130" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">(Emulgierung)</text>

            {/* Small micelles formed */}
            {[
              { x: 256, y: 78 },
              { x: 298, y: 112 },
              { x: 256, y: 148 },
              { x: 344, y: 84 },
              { x: 344, y: 144 },
            ].map((m, i) => {
              const drift = Math.sin(p * Math.PI * 2 + i) * 5;
              return (
                <g key={i} transform={`translate(${m.x + drift}, ${m.y})`}>
                  <circle r="16" fill="#eab308" fillOpacity="0.55" stroke="#84cc16" strokeWidth="3.5" strokeDasharray="4 3" />
                  <circle r="6" fill="#fef08a" />
                </g>
              );
            })}

            <text x="210" y="24" textAnchor="middle" fill="#bef264" fontSize="9.5" fontWeight="700">
              Gallensäuren + Pankreas-Lipase vervielfachen die Angriffsfläche!
            </text>
            <text x="310" y="196" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">
              Winzige Mizellen → Aufnahme in die Darmzotten
            </text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed} />

      <SimContextBox
        level={level}
        accent={accent}
        content={{
          what: {
            grundschule:
              mode === 'fed'
                ? 'Nach dem Essen packt deine Leber überschüssigen Zucker ordentlich in kleine Vorratspakete (Glykogen).'
                : mode === 'fasting'
                ? 'Wenn du länger nichts isst, öffnet die Leber ihre Vorratspakete und schickt Energie zurück ins Blut!'
                : 'Galle wirkt wie Spülmittel für Fett: Sie zerteilt große Fettkugeln in winzige Tröpfchen, die der Darm leicht aufnehmen kann.',
            matura:
              mode === 'fed'
                ? 'Im sechseckigen Leberläppchen fließt Mischblut aus Pfortader und Leberarterie durch die Sinusoide zur Zentralvene. Insulin fördert die Glykogensynthese.'
                : mode === 'fasting'
                ? 'Bei niedrigem Blutzucker aktiviert Glukagon die Glykogenolyse und Gluconeogenese — die Leber stabilisiert den Blutzuckerspiegel.'
                : 'Die Leber produziert Galle, die Gallenblase konzentriert sie. Amphipathische Gallensäuren emulgieren Fette im Duodenum zu Mizellen.',
            uni:
              mode === 'fed'
                ? 'Glisson-Trias (V. portae, A. hepatica propria, Ductus bilifer) → fenestrierte Sinusoide (mit Kupffer- & Ito-Zellen) → V. centralis. Periportale vs. perivenöse Zonierung.'
                : mode === 'fasting'
                ? 'Glukagon/cAMP/PKA hemmt Glykogensynthase und aktiviert Glykogenphosphorylase sowie PEPCK/FBPase-1 (Gluconeogenese). Gleichzeitig laufen Harnstoffzyklus und Ketogenese.'
                : 'Galle enthält primäre/sekundäre Gallensäuren, Phospholipide, Cholesterin und Bilirubin; >90 % werden im terminalen Ileum rückresorbiert (enterohepatischer Kreislauf).'
          },
          why: {
            grundschule: 'Die Leber ist die große Chemie-Fabrik deines Körpers: Sie versorgt dich mit Energie, entgiftet das Blut und hilft beim Fettverdauen.',
            matura: 'Ohne Leberpuffer würde der Blutzucker nach Mahlzeiten gefährlich steigen und im Schlaf lebensbedrohlich absinken.',
            uni: 'Ausfall der Leberfunktion verursacht Hypoglykämie, Hyperammoniämie, Ikterus, Gerinnungsstörung und Fettmalabsorption (Steatorrhoe).'
          },
          controls: {
            grundschule: 'Schalte oben zwischen „Nach Mahlzeit“, „Fastenphase“ und „Galle & Fett“ um und beobachte die Richtung der Teilchen!',
            matura: 'Achte auf das Gegenstromprinzip im Leberläppchen: Blut strömt nach innen zur Zentralvene, Galle nach außen zum Gallengang!',
            uni: 'Vergleiche den Stoffwechsel-Switch (Insulin vs. Glukagon) mit der Rolle der Kupffer-Zellen und dem Gallenfluss im Portalfeld.'
          }
        }}
      />
    </div>
  );
};
