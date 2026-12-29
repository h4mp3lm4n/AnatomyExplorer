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

  // Logarithmic tonotopic position:
  // 0 = Left (Basis am Steigbügel, schmal & steif = 16.000 Hz hoch)
  // 1 = Right (Schneckenspitze / Helicotrema, breit & weich = 100 Hz tief)
  const logNorm = (Math.log10(freq) - Math.log10(100)) / (Math.log10(16000) - Math.log10(100)); // 0 (100Hz) .. 1 (16kHz)
  const tonotopicPos = 1 - logNorm; // 0 = base (16kHz, left), 1 = apex (100Hz, right)
  const waveSpeed = 2.1 + logNorm * 4.6;
  const eardrumShake = Math.sin(time * waveSpeed * 3) * 3.5;

  // Tapered unrolled basilar membrane coordinates
  const xStart = 160;
  const width = 244;
  const peakX = xStart + 22 + tonotopicPos * (width - 44);
  const basilarPts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const f = i / 72;
    const x = xStart + f * width;
    const dist = (x - peakX) / 28;
    const envelope = Math.exp(-0.5 * dist * dist) * 19;
    const carrier = Math.sin(f * (9 + logNorm * 14) - time * waveSpeed * 2.2);
    const y = 114 + carrier * envelope;
    basilarPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  // Sensory hair cells along the membrane — ONLY the ones near peakX deflect & fire impulses!
  const hairCells = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const hx = xStart + 18 + (i / 8) * (width - 36);
    const activity = Math.exp(-0.5 * Math.pow((hx - peakX) / 26, 2));
    return { hx, activity };
  });

  // Cupula deflection opposite to head acceleration
  const cupulaDeflect = playing && mode === 'vestibular' ? Math.sin(time * 1.4) * 26 : -rotation * 0.45;
  const effectiveRot = playing && mode === 'vestibular' ? Math.round(-Math.sin(time * 1.4) * 50) : rotation;

  const freqZone =
    freq >= 5000
      ? 'Hoher Ton (z. B. Vogelgezwitscher, Pfeifen) → schmale, steife Basis links!'
      : freq >= 600
      ? 'Mittlerer Ton (z. B. Sprache, Gesang) → Mitte der Basilarmembran!'
      : 'Tiefer Ton (z. B. Bass, Donner) → breite, weiche Spitze (Helicotrema) rechts!';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'cochlea'
              ? `Hören: Ausgerollte Hörschnecke (${freq.toLocaleString('de-DE')} Hz)`
              : `Gleichgewichtsorgan: Bogengang & Cupula (${effectiveRot}°)`}
          </h4>
          <span>
            {mode === 'cochlea'
              ? freqZone
              : Math.abs(cupulaDeflect) < 4
              ? 'Ruhelage: Cupula steht aufrecht → Kopf bewegt sich nicht'
              : cupulaDeflect > 0
              ? 'Drehung nach links → Flüssigkeit biegt Cupula nach rechts'
              : 'Drehung nach rechts → Flüssigkeit biegt Cupula nach links'}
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

      {/* Quick pitch presets for instant understanding */}
      {mode === 'cochlea' && (
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {[
            { label: 'Tiefer Bass (200 Hz)', f: 200 },
            { label: 'Stimme (1.000 Hz)', f: 1000 },
            { label: 'Hohes Pfeifen (4.500 Hz)', f: 4500 },
            { label: 'Sehr hoch (12.000 Hz)', f: 12000 },
          ].map((p) => (
            <button
              key={p.f}
              type="button"
              className={`sim-btn ${Math.abs(freq - p.f) < 120 ? 'primary' : ''}`}
              style={{ fontSize: '0.72rem', padding: '4px 9px' }}
              onClick={() => setFreq(p.f)}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      <div className="sim-stage">
        {mode === 'cochlea' ? (
          <svg viewBox="0 0 420 250" aria-label="Schallleitung und ausgerollte Hörschnecke mit Haarzellen">
            <defs>
              <linearGradient id="cochleaCanalGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0f766e" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#0d9488" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.24" />
              </linearGradient>
            </defs>

            {/* Incoming Sound Waves */}
            {[0, 1, 2].map((i) => {
              const cx = 14 + ((time * (22 + logNorm * 44) + i * 22) % 62);
              return (
                <path
                  key={i}
                  d={`M${cx} 82 Q${cx + 8} 114 ${cx} 146`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.6"
                  opacity={1 - (cx - 14) / 70}
                  strokeLinecap="round"
                />
              );
            })}
            <text x="44" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="700">1. Schallwelle</text>

            {/* Eardrum */}
            <ellipse
              cx={88 + eardrumShake * 0.4}
              cy="114"
              rx="6"
              ry="30"
              fill="#f59e0b"
              fillOpacity="0.68"
              stroke="#fde68a"
              strokeWidth="2"
            />
            <text x="88" y="160" textAnchor="middle" fill="#fbbf24" fontSize="7.4" fontWeight="700">2. Trommelfell</text>

            {/* Ossicles lever chain */}
            <polyline
              points={`${92 + eardrumShake * 0.4},106 116,88 136,100 156,114`}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="124" y="76" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.2" fontWeight="700">3. Gehörknöchelchen</text>
            <text x="124" y="172" textAnchor="middle" fill="var(--text-muted)" fontSize="6.8">(20× Verstärkung)</text>

            {/* Title banner explaining what the unrolled cochlea diagram IS */}
            <text x="282" y="20" textAnchor="middle" fill="#5eead4" fontSize="8.6" fontWeight="700">
              4. Ausgerollte Hörschnecke (Basilarmembran) — wie ein Klavier!
            </text>
            <text x="282" y="32" textAnchor="middle" fill="var(--text-muted)" fontSize="7.2">
              Die Schnecke ist hier flach ausgerollt, um zu zeigen, WO jeder Ton gemessen wird
            </text>

            {/* Tapered Unrolled Cochlea Duct (narrow/stiff left -> wide/soft right) */}
            <path
              d="M158 76 L406 60 L406 164 L158 148 Z"
              fill="url(#cochleaCanalGrad)"
              stroke="#2dd4bf"
              strokeWidth="2"
            />

            {/* Traveling wave along basilar membrane */}
            <path d={basilarPts.join(' ')} fill="none" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />

            {/* Highlighted peak zone */}
            <circle cx={peakX} cy="114" r="9" fill="#ef4444" fillOpacity="0.45" stroke="#fde047" strokeWidth="2" />
            <line x1={peakX} y1="54" x2={peakX} y2="104" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x={peakX} y="49" textAnchor="middle" fill="#fde047" fontSize="8" fontWeight="800">
              Wellen-Maximum ({freq.toLocaleString('de-DE')} Hz)
            </text>

            {/* Hair cells (Corti-Organ) underneath the membrane — light up ONLY at peakX! */}
            {hairCells.map((hc, i) => {
              const hot = hc.activity > 0.35;
              const sway = hot ? Math.sin(time * waveSpeed * 3) * 4 * hc.activity : 0;
              return (
                <g key={i} transform={`translate(${hc.hx}, 148)`}>
                  <rect x="-5" y="0" width="10" height="14" rx="2" fill={hot ? '#facc15' : '#334155'} stroke={hot ? '#fff' : '#64748b'} strokeWidth="1" />
                  <line x1="-2" y1="0" x2={-2 + sway} y2="-9" stroke={hot ? '#fde047' : '#94a3b8'} strokeWidth="1.5" />
                  <line x1="2" y1="0" x2={2 + sway} y2="-9" stroke={hot ? '#fde047' : '#94a3b8'} strokeWidth="1.5" />
                  {/* Nerve impulse traveling downward to Hörnerv when excited */}
                  <line x1="0" y1="14" x2="0" y2="48" stroke={hot ? '#fb923c' : '#475569'} strokeWidth={hot ? 2.4 : 1.1} />
                  {hot && (
                    <circle cx="0" cy={18 + ((time * 2.4) % 1) * 28} r="3.4" fill="#fef08a" />
                  )}
                </g>
              );
            })}

            {/* Auditory nerve collector bar */}
            <rect x="164" y="196" width="236" height="22" rx="10" fill="rgba(251, 146, 60, 0.22)" stroke="#fb923c" strokeWidth="1.8" />
            <text x="282" y="210" textAnchor="middle" fill="#fed7aa" fontSize="8" fontWeight="700">
              5. Hörnerv (N. cochlearis) meldet Tonhöhe ans Gehirn!
            </text>

            {/* Clear non-overlapping axis labels */}
            <text x="160" y="236" textAnchor="start" fill="#5eead4" fontSize="6.9" fontWeight="700">Basis (steif · 16 kHz hoch)</text>
            <text x="406" y="236" textAnchor="end" fill="#7dd3fc" fontSize="6.9" fontWeight="700">Spitze (weich · 100 Hz tief)</text>
          </svg>
        ) : (
          <svg viewBox="0 0 420 226" aria-label="Bogengang und Cupula im Gleichgewichtsorgan">
            <circle cx="210" cy="116" r="76" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="28" />
            <circle cx="210" cy="116" r="76" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 6" />
            <rect x="172" y="170" width="76" height="34" rx="10" fill="#0f172a" stroke="#7dd3fc" strokeWidth="1.8" />

            <g transform="translate(210, 174)">
              <path
                d={`M-14 0 Q${-12 + cupulaDeflect * 0.6} -28 ${cupulaDeflect} -52 Q${12 + cupulaDeflect * 0.6} -28 14 0 Z`}
                fill="#34d399"
                fillOpacity="0.45"
                stroke="#6ee7b7"
                strokeWidth="2.2"
              />
              {[-8, -2, 4, 9].map((hx) => (
                <line key={hx} x1={hx} y1="0" x2={hx + cupulaDeflect * 0.45} y2="-22" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
              ))}
            </g>

            <text x="210" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">
              Endolymphe bleibt kurz träge zurück → biegt die gallertartige Cupula!
            </text>
            <text x="210" y="216" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="700">
              Gebogene Sinneshärchen in der Ampulle → Gleichgewichtsnerv (N. vestibularis)
            </text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        {mode === 'cochlea' ? (
          <div className="sim-control-group" style={{ minWidth: 215 }}>
            <span>Tonhöhe:</span>
            <input
              type="range"
              min={100}
              max={16000}
              step={50}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
            />
            <span style={{ fontFamily: 'var(--font-mono)', minWidth: 62 }}>{freq} Hz</span>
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
                ? 'Stell dir die Hörschnecke wie ein aufgerolltes Klavier vor! Hier ist sie flach ausgebreitet: Hohe Töne lassen die schmale Seite links wackeln, tiefe Töne die breite Seite rechts. Dort leuchten die gelben Sinneshaarzellen auf und schicken ein Signal zum Hörnerv!'
                : 'Drehst du deinen Kopf, schwappt Flüssigkeit in kleinen Ringen im Innenohr kurz nach und biegt feine Härchen — so weiß dein Gehirn sofort, wohin du dich drehst!',
            matura:
              mode === 'cochlea'
                ? 'Das Mittelohr (Trommelfell + Gehörknöchelchen) verstärkt den Schalldruck ~20-fach. In der ausgerollten Cochlea erreicht jede Frequenz ihr Schwingungsmaximum an einem exakten Ort der Basilarmembran (Tonotopie): hoch = Basis (links), tief = Spitze (rechts).'
                : 'Bei Winkelbeschleunigung bleibt die Endolymphe in den Bogengängen träge zurück und lenkt die gallertartige Cupula samt Sinneshaarzellen aus.',
            uni:
              mode === 'cochlea'
                ? 'Impedanzanpassung (~17:1 Flächenverhältnis + ~1,3:1 Hebelwirkung). Békésy-Wanderwelle auf der mechanisch gradierten Basilarmembran; äußere Haarzellen verstärken aktiv über Prestin, innere Haarzellen erregen afferente Fasern des N. cochlearis.'
                : 'Stereozilien-Auslenkung Richtung Kinozilium öffnet mechanosensitive MET-Kanäle (K⁺-Einstrom aus K⁺-reicher Endolymphe) → Depolarisation → vestibulookulärer Reflex (VOR).'
          },
          why: {
            grundschule: 'Genau durch dieses „Klavier im Ohr“ kannst du Musik, Stimmen und leises Rascheln unterscheiden — und beim Laufen das Gleichgewicht halten.',
            matura: 'Die Orts-Frequenz-Kodierung (Tonotopie) verwandelt komplexe Schallwellen in klare Nervenmuster; die 3 senkrecht aufeinanderstehenden Bogengänge erfassen alle Raumrichtungen.',
            uni: 'Lärmschäden treffen zuerst die exponierte Basis (4-kHz-Senke / Hochton-Hörverlust); Bogengangsfehlfunktionen lösen Drehschwindel und Nystagmus aus.'
          },
          controls: {
            grundschule: 'Klicke oben auf „Tiefer Bass“, „Stimme“ oder „Hohes Pfeifen“ und beobachte, welche gelben Haarzellen unten aufleuchten!',
            matura: 'Ziehe den Frequenz-Regler von 100 Hz bis 16.000 Hz und verfolge parallel Wanderwellen-Maximum, Haarzellen-Reizung und Nervenimpuls zum Hörnerv.',
            uni: 'Vergleiche den logarithmischen Frequenzmaßstab entlang der ausgerollten Cochlea und nutze im Gleichgewichts-Tab die manuelle Kopfdrehung.'
          }
        }}
      />
    </div>
  );
};
