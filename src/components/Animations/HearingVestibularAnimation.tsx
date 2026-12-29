import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

type EarMode = 'cochlea' | 'vestibular';

export const HearingVestibularAnimation: React.FC<Props> = ({ level }) => {
  const [mode, setMode] = useState<EarMode>('cochlea');
  const [freq, setFreq] = useState(1800); // 100..16000 Hz
  const [rotation, setRotation] = useState(0); // -60..+60 deg head turn
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 1.0);

  // Logarithmic tonotopic position (0 = oval window / base = high freq, 1 = apex = low freq)
  const logNorm = (Math.log10(freq) - Math.log10(100)) / (Math.log10(16000) - Math.log10(100)); // 0..1
  const tonotopicPos = 1 - logNorm; // 1 = apex (100Hz), 0 = base (16kHz)
  const waveSpeed = 2 + logNorm * 5;
  const eardrumShake = Math.sin(time * waveSpeed * 3) * 3.5;

  // Build real-time traveling wave envelope along unrolled basilar membrane
  const basilarPts: string[] = [];
  const xStart = 176;
  const width = 224;
  const peakX = xStart + 18 + tonotopicPos * (width - 36);
  for (let i = 0; i <= 70; i++) {
    const f = i / 70;
    const x = xStart + f * width;
    const dist = (x - peakX) / 36;
    const envelope = Math.exp(-0.5 * dist * dist) * 26;
    const carrier = Math.sin(f * (10 + logNorm * 14) - time * waveSpeed * 2.2);
    const y = 112 + carrier * envelope;
    basilarPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  // Cupula deflection opposite to head acceleration
  const cupulaDeflect = playing && mode === 'vestibular' ? Math.sin(time * 1.4) * 26 : -rotation * 0.45;
  const effectiveRot = playing && mode === 'vestibular' ? Math.round(-Math.sin(time * 1.4) * 50) : rotation;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'cochlea'
              ? `Schallleitung & Cochlea-Tonotopie (${freq.toLocaleString('de-DE')} Hz)`
              : `Gleichgewichtsorgan: Bogengang & Cupula (${effectiveRot}°)`}
          </h4>
          <span>
            {mode === 'cochlea'
              ? freq > 4000
                ? 'Hoher Ton → steife Basis nahe dem ovalen Fenster schwingt maximal'
                : freq < 500
                ? 'Tiefer Ton → breite Schneckenspitze (Helikotrema) schwingt maximal'
                : 'Mittlere Frequenz (Sprache) → Zentrum der Basilarmembran'
              : Math.abs(cupulaDeflect) < 4
              ? 'Ruhelage: Cupula aufrecht → beidseits gleicher Basistonus'
              : cupulaDeflect > 0
              ? 'Drehung nach links → Endolymphe biegt Cupula nach rechts'
              : 'Drehung nach rechts → Endolymphe biegt Cupula nach links'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'cochlea' ? 'primary' : ''}`} onClick={() => setMode('cochlea')}>
            Hören (Cochlea)
          </button>
          <button type="button" className={`sim-btn ${mode === 'vestibular' ? 'primary' : ''}`} onClick={() => setMode('vestibular')}>
            Gleichgewicht
          </button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'cochlea' ? (
          <svg viewBox="0 0 420 218" aria-label="Schallleitung und Wanderwelle auf der Basilarmembran">
            {/* Incoming sound waves */}
            {[0, 1, 2].map((i) => {
              const cx = 18 + ((time * (22 + logNorm * 45) + i * 24) % 68);
              return (
                <path
                  key={i}
                  d={`M${cx} 76 Q${cx + 8} 112 ${cx} 148`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.8"
                  opacity={1 - (cx - 18) / 76}
                  strokeLinecap="round"
                />
              );
            })}
            <text x="48" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">Schallwelle</text>

            {/* Eardrum (Tympanic membrane) */}
            <ellipse
              cx={98 + eardrumShake * 0.4}
              cy="112"
              rx="6"
              ry="32"
              fill="#f59e0b"
              fillOpacity="0.6"
              stroke="#fde68a"
              strokeWidth="2"
            />
            <text x="98" y="160" textAnchor="middle" fill="#fbbf24" fontSize="7.6" fontWeight="700">Trommelfell</text>

            {/* Ossicles lever chain (Hammer, Amboss, Steigbügel -> 20× Druckverstärkung) */}
            <polyline
              points={`${102 + eardrumShake * 0.4},104 128,84 150,96 172,112`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="136" y="72" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5">Gehörknöchelchen</text>
            <text x="136" y="172" textAnchor="middle" fill="var(--text-muted)" fontSize="6.9">(~20× Verstärkung)</text>

            {/* Unrolled Cochlea chamber */}
            <rect x="174" y="64" width="230" height="96" rx="18" fill="rgba(13, 148, 136, 0.16)" stroke="#2dd4bf" strokeWidth="2.2" />

            {/* Traveling wave on basilar membrane */}
            <path d={basilarPts.join(' ')} fill="none" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />

            {/* Peak highlight dot */}
            <circle cx={peakX} cy="112" r="7" fill="#ef4444" fillOpacity="0.65" stroke="#fde047" strokeWidth="1.8" />
            <text x={peakX} y="56" textAnchor="middle" fill="#fde047" fontSize="7.8" fontWeight="700">
              Maximum ({freq.toLocaleString('de-DE')} Hz)
            </text>

            {/* Frequency axis */}
            <text x="184" y="176" fill="#5eead4" fontSize="7.6" fontWeight="700">Basis (16.000 Hz · steif)</text>
            <text x="396" y="176" textAnchor="end" fill="#5eead4" fontSize="7.6" fontWeight="700">Spitze (100 Hz · weich)</text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 218" aria-label="Bogengang und Cupula im Gleichgewichtsorgan">
            {/* Semicircular canal ring */}
            <circle cx="210" cy="116" r="76" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="28" />
            <circle cx="210" cy="116" r="76" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 6" />

            {/* Ampulla base at bottom of ring */}
            <rect x="172" y="170" width="76" height="34" rx="10" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.8" />

            {/* Gelatinous Cupula bending with endolymph inertia */}
            <g transform="translate(210, 174)">
              <path
                d={`M-14 0 Q${-12 + cupulaDeflect * 0.6} -28 ${cupulaDeflect} -52 Q${12 + cupulaDeflect * 0.6} -28 14 0 Z`}
                fill="#34d399"
                fillOpacity="0.45"
                stroke="#6ee7b7"
                strokeWidth="2.2"
              />
              {/* Hair cell stereocilia */}
              {[-8, -2, 4, 9].map((hx) => (
                <line key={hx} x1={hx} y1="0" x2={hx + cupulaDeflect * 0.45} y2="-22" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
              ))}
            </g>

            {/* Direction indicator */}
            <text x="210" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
              Endolymphe bleibt kurz träge zurück → biegt die Cupula!
            </text>
            <text x="210" y="213" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">
              Haarsinneszellen in der Ampulle → N. vestibularis (VIII)
            </text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        {mode === 'cochlea' ? (
          <div className="sim-control-group" style={{ minWidth: 215 }}>
            <span>Frequenz:</span>
            <input
              type="range"
              min={100}
              max={16000}
              step={50}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
            />
            <span style={{ fontFamily: 'var(--font-mono)', minWidth: 58 }}>{freq} Hz</span>
          </div>
        ) : (
          <div className="sim-control-group" style={{ minWidth: 205 }}>
            <span>Kopfdrehung:</span>
            <input
              type="range"
              min={-60}
              max={60}
              value={effectiveRot}
              onChange={(e) => {
                setPlaying(false);
                setRotation(Number(e.target.value));
              }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', minWidth: 38 }}>{effectiveRot}°</span>
          </div>
        )}
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#14b8a6"
        content={{
          what: {
            grundschule:
              mode === 'cochlea'
                ? 'Schall bringt dein Trommelfell zum Zittern. In der Hörschnecke wackelt jeder Ton an einer anderen Stelle: hohe Töne vorne, tiefe hinten!'
                : 'Drehst du deinen Kopf, schwappt Flüssigkeit in kleinen Ringen im Ohr kurz nach und biegt feine Härchen — so spürst du jede Drehung!',
            matura:
              mode === 'cochlea'
                ? 'Die Gehörknöchelchen verstärken den Schalldruck (~20×). Die Wanderwelle in der Cochlea erreicht je nach Frequenz ihr Maximum an einer spezifischen Stelle (Tonotopie).'
                : 'Bei Winkelbeschleunigung bleibt die Endolymphe in den Bogengängen träge zurück und lenkt die gallertartige Cupula mitsamt Haarzellen aus.',
            uni:
              mode === 'cochlea'
                ? 'Impedanzanpassung (Flächenverhältnis ~17:1 + Hebelwirkung ~1,3:1). Die schmale, steife Basis kodiert hohe Frequenzen, der breite, nachgiebige Apex tiefe (Békésy-Wanderwelle); äußere Haarzellen verstärken aktiv.'
                : 'Auslenkung der Stereozilien Richtung Kinozilium öffnet mechanosensitive MET-Kanäle (K⁺-Einstrom aus K⁺-reicher Endolymphe) → Depolarisation → vestibulookulärer Reflex (VOR).'
          },
          why: {
            grundschule: 'So kannst du Musik, Stimmen und Gefahr genau unterscheiden — und beim Laufen oder Drehen die Balance halten.',
            matura: 'Die Tonotopie übersetzt Luftdruckwellen in ein exaktes Nervenmuster; die drei Bogengänge decken alle Raumachsen ab.',
            uni: 'Schädigung der basalen Haarzellen durch Lärm führt zu typischem Hochton-Hörverlust; Störungen der Bogengänge erzeugen Drehschwindel und Nystagmus.'
          },
          controls: {
            grundschule: 'Zieh die Frequenz von tief (100 Hz) bis hoch (16.000 Hz) oder schalte auf „Gleichgewicht“ und drehe den Kopf!',
            matura: 'Beobachte beim Verstellen der Frequenz, wie sich das Maximum der Wanderwelle entlang der ausgerollten Cochlea verschiebt.',
            uni: 'Analysiere die logarithmische Ortsfrequenz-Abbildung in der Cochlea und pausiere im Gleichgewichts-Tab für definierte Kopfdrehwinkel.'
          }
        }}
      />
    </div>
  );
};
