import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimStepBar, useSimClock, useSteppedAutoPlay } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

interface VocalMode {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accent: string;
  desc: Record<KnowledgeLevel, string>;
}

const VOCAL_MODES: VocalMode[] = [
  {
    id: 'breathe',
    shortLabel: '1. Atmen',
    title: 'Ruhiges Atmen',
    subtitle: 'Stimmritze weit geöffnet (Dreiecksform)',
    accent: '#38bdf8',
    desc: {
      grundschule: 'Wenn du einfach ruhig atmest, stehen die Stimmbänder ganz weit auseinander — die Luft strömt völlig geräuschlos hindurch!',
      matura: 'Der einzige Stimmritzenöffner (M. cricoarytenoideus posterior) dreht die Stellknorpel nach außen. Die Glottis öffnet sich weit zu einem Dreieck.',
      uni: 'Abduktion der Plicae vocales durch den M. cricoarytenoideus posterior („Posticus“, innerviert vom N. laryngeus recurrens) sichert minimalen Atemwegswiderstand.'
    }
  },
  {
    id: 'speak',
    shortLabel: '2. Sprechen / Singen',
    title: 'Sprechen & Singen (Phonation)',
    subtitle: 'Stimmbänder geschlossen & schwingen im Luftstrom',
    accent: '#34d399',
    desc: {
      grundschule: 'Deine Stimmbänder legen sich dicht aneinander und flattern blitzschnell im Ausatem-Strom — je straffer sie gespannt sind, desto höher klingt der Ton!',
      matura: 'Ausatemluft drückt die geschlossenen Stimmlippen kurz auseinander; durch den Bernoulli-Effekt schnellen sie wieder zusammen (myoelastisch-aerodynamische Schwingung).',
      uni: 'Die Grundfrequenz f₀ (~110 Hz tief bis >320 Hz hoch) steigt über Dehnung/Spannung durch den M. cricothyroideus (N. laryngeus superior) und den M. vocalis.'
    }
  },
  {
    id: 'whisper',
    shortLabel: '3. Flüstern',
    title: 'Flüstern',
    subtitle: 'Vorne geschlossen, hinten kleines „Flüsterdreieck“',
    accent: '#a78bfa',
    desc: {
      grundschule: 'Beim Flüstern lassen die Stimmbänder hinten eine winzige Lücke offen. Die Luft rauscht nur leise durch — deshalb vibriert der Hals nicht!',
      matura: 'Der vordere bandhafte Teil der Stimmritze schließt sich, doch der hintere Knorpelteil bleibt als schmales Flüsterdreieck offen → turbulentes Rauschen statt Ton.',
      uni: 'Fehlende Kontraktion des M. arytenoideus transversus belässt eine hintere Pars intercartilaginea offen; es entsteht stimmloses Reibegeräusch ohne periodische Schwingung.'
    }
  },
  {
    id: 'swallow',
    shortLabel: '4. Schlucken / Husten',
    title: 'Schlucken & Husten (Schutzverschluss)',
    subtitle: 'Stimmritze fest versiegelt + Kehldeckel deckt ab',
    accent: '#f59e0b',
    desc: {
      grundschule: 'Beim Schlucken klappt der Kehldeckel wie ein Schutzdeckel über den Eingang und die Stimmbänder drücken sich fest zu — so verschluckst du dich nicht!',
      matura: 'Kehlkopf hebt sich, der Kehldeckel (Epiglottis) legt sich über den Eingang und alle Schließmuskeln dichten die Luftröhre vollständig gegen Nahrung ab.',
      uni: 'Dreifache Schutzebene beim Schlucken (Epiglottis, Taschenfalten, Stimmlippen). Beim Husten öffnet sich die versiegelte Glottis explosionsartig bei hohem intrathorakalen Druck.'
    }
  }
];

export const VocalCordsAnimation: React.FC<Props> = ({ level }) => {
  const [pitch, setPitch] = useState(175); // Hz 110..320
  const player = useSteppedAutoPlay(VOCAL_MODES.length, 1, false, 8.5, 1);
  const mode = VOCAL_MODES[player.step];

  const { time } = useSimClock(true, 1, 1);
  const isSpeaking = mode.id === 'speak';
  const pitchNorm = (pitch - 110) / (320 - 110); // 0..1
  const vib = isSpeaking ? Math.sin(time * (14 + pitchNorm * 22)) * (5 - pitchNorm * 2.2) : 0;

  // Vocal fold geometry (top-down glottis view inside round larynx ring)
  const stretch = isSpeaking ? pitchNorm * 16 : 0;
  const topY = 58 - stretch * 0.45;
  const botY = 172 + stretch * 0.55;
  const midGap =
    mode.id === 'breathe' ? 38 :
    mode.id === 'speak' ? Math.max(2, Math.abs(vib)) :
    mode.id === 'whisper' ? 6 :
    0; // swallow sealed
  const backGap =
    mode.id === 'breathe' ? 42 :
    mode.id === 'whisper' ? 24 :
    0;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Kehlkopf & Stimmbänder in Aktion (Ansicht von oben)</h4>
          <span>
            <strong style={{ color: mode.accent }}>{mode.title}</strong> · {mode.subtitle}
          </span>
        </div>
        {isSpeaking && (
          <strong style={{ fontFamily: 'var(--font-mono)', color: mode.accent, fontSize: '0.88rem' }}>
            {pitch} Hz {pitch < 150 ? '(tief)' : pitch > 240 ? '(hoch)' : '(mittel)'}
          </strong>
        )}
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 420 232" aria-label="Kehlkopf und Stimmbänder Ansicht von oben">
          <defs>
            <radialGradient id="tracheaDark" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#020617" />
              <stop offset="100%" stopColor="#1e293b" />
            </radialGradient>
            <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="50%" stopColor="#fff1f2" />
              <stop offset="100%" stopColor="#fecdd3" />
            </linearGradient>
          </defs>

          {/* Outer larynx cartilage ring */}
          <ellipse cx="210" cy="116" rx="108" ry="96" fill="#475569" fillOpacity="0.28" stroke="#94a3b8" strokeWidth="3" />
          {/* Inner dark airway opening (trachea below) */}
          <ellipse cx="210" cy="116" rx="82" ry="74" fill="url(#tracheaDark)" stroke="#64748b" strokeWidth="2" />

          {/* Airflow rings / sound wave shimmer when speaking */}
          {isSpeaking &&
            [0, 0.35, 0.7].map((off) => {
              const r = 16 + ((time * 0.9 + off) % 1) * 58;
              return (
                <circle
                  key={off}
                  cx="210"
                  cy="116"
                  r={r}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  opacity={1 - ((time * 0.9 + off) % 1)}
                />
              );
            })}

          {/* Left Vocal Fold (Plica vocalis) */}
          <path
            d={`M210 ${topY} Q${164 - midGap * 0.55} 116 ${210 - backGap} ${botY} L126 ${botY} Q122 116 128 ${topY} Z`}
            fill="url(#foldGrad)"
            stroke="#fb7185"
            strokeWidth="2"
          />
          {/* Right Vocal Fold */}
          <path
            d={`M210 ${topY} Q${256 + midGap * 0.55} 116 ${210 + backGap} ${botY} L294 ${botY} Q298 116 292 ${topY} Z`}
            fill="url(#foldGrad)"
            stroke="#fb7185"
            strokeWidth="2"
          />

          {/* Arytenoid cartilages (Stellknorpel) pivoting at bottom */}
          <circle cx={210 - backGap - 8} cy={botY} r="10" fill="#38bdf8" fillOpacity="0.65" stroke="#bae6fd" strokeWidth="1.6" />
          <circle cx={210 + backGap + 8} cy={botY} r="10" fill="#38bdf8" fillOpacity="0.65" stroke="#bae6fd" strokeWidth="1.6" />

          {/* Epiglottis flap swinging down on Swallow */}
          {mode.id === 'swallow' && (
            <g>
              <ellipse cx="210" cy="108" rx="68" ry="54" fill="#d97706" fillOpacity="0.72" stroke="#fde68a" strokeWidth="2.6" />
              <text x="210" y="106" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">Kehldeckel (Epiglottis)</text>
              <text x="210" y="121" textAnchor="middle" fill="#fef3c7" fontSize="8.2" fontWeight="700">deckt Luftröhre sicher ab!</text>
            </g>
          )}

          {/* Labels */}
          <text x="210" y="20" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontWeight="700">Vorne (Adamsapfel / Schildknorpel)</text>
          <text x="210" y="224" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">Hinten (blaue Kreise = Stellknorpel öffnen & schließen)</text>

          <text x="58" y="112" textAnchor="middle" fill="#fda4af" fontSize="8.4" fontWeight="700">Stimmbänder</text>
          <text x="58" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">(Plicae vocales)</text>

          <text x="364" y="112" textAnchor="middle" fill={mode.accent} fontSize="8.2" fontWeight="700">
            {mode.id === 'breathe'
              ? 'Weit offen'
              : mode.id === 'speak'
              ? 'Schwingt!'
              : mode.id === 'whisper'
              ? 'Flüsterdreieck'
              : 'Dicht zu!'}
          </text>
          <text x="364" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4">
            {mode.id === 'breathe' ? 'freie Atmung' : mode.id === 'speak' ? `${pitch}× pro Sek.` : mode.id === 'whisper' ? 'nur Luftrauschen' : 'Schutzreflex'}
          </text>
        </svg>
      </div>

      {/* Pitch control only when Speaking */}
      {isSpeaking && (
        <div className="sim-controls">
          <div className="sim-control-group">
            <span>Tonhöhe (Spannung): Tief (110 Hz)</span>
            <input type="range" min={110} max={320} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} />
            <span>Hoch (320 Hz)</span>
          </div>
        </div>
      )}

      <SimStepBar
        labels={VOCAL_MODES.map((m) => m.shortLabel)}
        activeIndex={player.step}
        progress={player.progress}
        auto={player.auto}
        onSelect={player.selectStep}
        onPrev={player.prevStep}
        onNext={player.nextStep}
        onToggleAuto={player.toggleAuto}
      />

      <div className="sim-note" style={{ borderLeft: `3px solid ${mode.accent}` }}>
        <strong>{mode.title}:</strong> {mode.desc[level]}
      </div>

      <SimContextBox
        level={level}
        accent={mode.accent}
        content={{
          what: {
            grundschule: 'Im Kehlkopf spannen sich zwei elastische Hautfalten — deine Stimmbänder. Durch Luft, Spannung und die blauen Stellknorpel entstehen Atmen, Sprechen, Singen und Flüstern.',
            matura: 'Die Stimmritze (Glottis) wird von feinen Kehlkopfmuskeln über die beweglichen Stellknorpel (Aryknorpel) geöffnet, geschlossen oder für höhere Töne gedehnt.',
            uni: 'Der Kehlkopf erfüllt drei Kernfunktionen: Atemwegssicherung, Schutz der unteren Atemwege (Schluckakt/Hustenstoß) und primäre Tonerzeugung (Phonation).'
          },
          why: {
            grundschule: 'Ohne Kehlkopf könntest du weder sprechen noch sicher schlucken — er schützt deine Lunge vor jedem Essenskrümel!',
            matura: 'Die Kombination aus Stimmband-Schwingung (Grundton) und Mund-/Rachenraum (Resonanzfilter) macht Sprache und Musik erst möglich.',
            uni: 'Verletzungen des N. laryngeus recurrens (z. B. nach Schilddrüsen-OP) führen zu Heiserkeit bis Atemnot (beidseitige Parese).'
          },
          controls: {
            grundschule: 'Klicke durch alle 4 Stellungen — und verschiebe beim „Sprechen / Singen“ den Tonhöhen-Regler!',
            matura: 'Beobachte bei „Sprechen / Singen“, wie sich die Stimmlippen bei höheren Frequenzen verlängern und schneller schwingen.',
            uni: 'Vergleiche den hinteren Knorpelteil (Pars intercartilaginea) beim Flüstern mit dem vollständigen Verschluss beim Schluckschutz.'
          }
        }}
      />
    </div>
  );
};
