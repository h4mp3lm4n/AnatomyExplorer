import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type EyeMode = 'optics' | 'retina';

export const SensoryAnimation: React.FC<Props> = ({ level }) => {
  const [mode, setMode] = useState<EyeMode>('optics');
  const [distance, setDistance] = useState(50); // 0 = nah, 100 = fern
  const [lightLevel, setLightLevel] = useState(72); // 0 = dunkel, 100 = hell
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const { time } = useSimClock(playing, speed, 0.45);

  const effDistance = mode === 'optics' && playing ? Math.round(50 + Math.sin(time * Math.PI * 2) * 45) : distance;
  const lensRx = 15 - (effDistance / 100) * 8;
  const isNear = effDistance < 45;
  const objX = 28 + (1 - effDistance / 100) * 58;
  const photonPhase = ((time * 1.4) % 1 + 1) % 1;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{mode === 'optics' ? 'Auge: Akkommodation & Netzhautbild' : 'Netzhaut: Phototransduktion (Stäbchen & Zapfen)'}</h4>
          <span>
            {mode === 'optics'
              ? isNear
                ? 'Nahsicht → Ziliarmuskel kontrahiert, Linse stark gewölbt'
                : 'Fernsicht → Ziliarmuskel entspannt, Linse abgeflacht'
              : lightLevel > 40
              ? `Tageslicht (${lightLevel}%): Zapfen liefern scharfes Farbsehen (RGB)`
              : `Dämmerung (${lightLevel}%): Stäbchen übernehmen hochempfindliches Grausehen`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'optics' ? 'primary' : ''}`} onClick={() => setMode('optics')}>Optik & Linse</button>
          <button type="button" className={`sim-btn ${mode === 'retina' ? 'primary' : ''}`} onClick={() => setMode('retina')}>Phototransduktion</button>
        </div>
      </div>

      <div className="sim-stage">
        {mode === 'optics' ? (
          <svg viewBox="0 0 400 190" aria-label="Auge Akkommodation Animation">
            <defs>
              <radialGradient id="eyeGlobeGrad" cx="45%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
              </radialGradient>
              <linearGradient id="lensGlassGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.88" />
              </linearGradient>
            </defs>

            {/* Object arrow */}
            <g transform={`translate(${objX}, 0)`}>
              <line x1="0" y1="62" x2="0" y2="122" stroke="#facc15" strokeWidth="4.2" strokeLinecap="round" />
              <polygon points="-7,66 7,66 0,52" fill="#facc15" />
              <text x="0" y="140" textAnchor="middle" fill="#fde047" fontSize="7.6" fontWeight="700">Objekt</text>
            </g>

            {/* Eyeball */}
            <circle cx="268" cy="94" r="72" fill="url(#eyeGlobeGrad)" stroke="#38bdf8" strokeWidth="3" />
            {/* Retina highlight */}
            <path d="M322 44 A72 72 0 0 1 322 144" fill="none" stroke="#f43f5e" strokeWidth="5.5" strokeLinecap="round" />

            {/* Lens */}
            <ellipse cx="220" cy="94" rx={lensRx} ry="30" fill="url(#lensGlassGrad)" stroke="#0ea5e9" strokeWidth="2.4" />
            {/* Ciliary body ticks */}
            <rect x="215" y="54" width="10" height="9" rx="2" fill="#f43f5e" opacity={isNear ? 0.95 : 0.45} />
            <rect x="215" y="125" width="10" height="9" rx="2" fill="#f43f5e" opacity={isNear ? 0.95 : 0.45} />

            {/* Refracted light rays crossing to form inverted image on retina */}
            <line x1={objX} y1="54" x2="220" y2="70" stroke="#fef08a" strokeWidth="1.9" opacity="0.86" />
            <line x1={objX} y1="122" x2="220" y2="116" stroke="#fef08a" strokeWidth="1.9" opacity="0.86" />
            <line x1="220" y1="70" x2="334" y2="112" stroke="#fef08a" strokeWidth="1.9" opacity="0.86" />
            <line x1="220" y1="116" x2="334" y2="76" stroke="#fef08a" strokeWidth="1.9" opacity="0.86" />

            {/* Real inverted retinal image arrow */}
            <line x1="334" y1="76" x2="334" y2="112" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="329,108 339,108 334,118" fill="#fb7185" />
            <text x="364" y="88" textAnchor="middle" fill="#fb7185" fontSize="8" fontWeight="700">Retina</text>
            <text x="364" y="100" textAnchor="middle" fill="var(--text-muted)" fontSize="6.8">(kopfüber!)</text>
            <text x="220" y="150" textAnchor="middle" fill="#7dd3fc" fontSize="8.2" fontWeight="700">Linse ({isNear ? 'dick' : 'flach'})</text>
          </svg>
        ) : (
          <svg viewBox="0 0 400 190" aria-label="Phototransduktion in Stäbchen und Zapfen">
            {/* Incoming photons */}
            {[0, 0.33, 0.66].map((off, i) => {
              const x = 18 + ((photonPhase + off) % 1) * 145;
              const y = 52 + i * 42;
              return (
                <g key={off} opacity={0.18 + (lightLevel / 100) * 0.82}>
                  <line x1={x - 16} y1={y} x2={x} y2={y} stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
                  <circle cx={x} cy={y} r="4.5" fill="#fef08a" />
                </g>
              );
            })}
            <text x="64" y="28" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="700">Photonen (Licht)</text>

            {/* Cones (RGB) */}
            <g transform="translate(200, 62)" opacity={lightLevel > 30 ? 1 : 0.32}>
              <polygon points="-14,-14 26,0 -14,14" fill="#ef4444" stroke="#fecaca" strokeWidth="1.4" />
              <text x="38" y="4" fill="#fca5a5" fontSize="8" fontWeight="700">L/M/S-Zapfen (Farbe & Schärfe)</text>
            </g>
            {/* Rod */}
            <g transform="translate(200, 128)" opacity={lightLevel < 65 ? 1 : 0.45}>
              <rect x="-14" y="-12" width="40" height="24" rx="5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.4" />
              <text x="38" y="4" fill="#7dd3fc" fontSize="8" fontWeight="700">Stäbchen (Rhodopsin · Dämmerung)</text>
            </g>

            {/* Signal to Optic Nerve */}
            <rect x="336" y="34" width="46" height="122" rx="10" fill="rgba(250, 204, 21, 0.16)" stroke="#facc15" strokeWidth="1.8" />
            <text x="359" y="92" textAnchor="middle" fill="#fef08a" fontSize="7.4" fontWeight="700">N. opticus</text>
            <text x="359" y="104" textAnchor="middle" fill="var(--text-muted)" fontSize="6.6">(→ Gehirn)</text>

            <text x="200" y="176" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.8" fontWeight="700">
              {lightLevel > 40 ? 'Licht → cGMP↓ → Hyperpolarisation → Sehnerv-Signal!' : 'Dunkelheit: Dunkelstrom offen → Stäbchen extrem empfindlich'}
            </text>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
        {mode === 'optics' ? (
          <div className="sim-control-group" style={{ minWidth: 185 }}>
            <span>Nah</span>
            <input
              type="range"
              min={0}
              max={100}
              value={effDistance}
              onChange={(e) => {
                setPlaying(false);
                setDistance(Number(e.target.value));
              }}
            />
            <span>Fern</span>
          </div>
        ) : (
          <div className="sim-control-group" style={{ minWidth: 185 }}>
            <span>Dunkel</span>
            <input type="range" min={0} max={100} value={lightLevel} onChange={(e) => setLightLevel(Number(e.target.value))} />
            <span>Hell</span>
          </div>
        )}
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#38bdf8"
        content={{
          what: {
            grundschule:
              mode === 'optics'
                ? 'Ist etwas nah, macht sich deine Augenlinse dick und rund. Schaust du weit weg, wird sie flach — das Bild auf der Netzhaut steht sogar kopfüber!'
                : 'Bei Tageslicht malen Zapfen die Welt bunt. Im Dunkeln übernehmen die superempfindlichen Stäbchen — darum wirken nachts alle Katzen grau!',
            matura:
              mode === 'optics'
                ? 'Bei Nahsicht kontrahiert der Ziliarmuskel, die Zonulafasern erschlaffen und die elastische Linse kugelt sich ab (Nahakkommodation).'
                : 'Licht wandelt 11-cis-Retinal in all-trans-Retinal um, senkt cGMP und schließt Na⁺-Kanäle — Sinneszellen hyperpolarisieren paradoxerweise bei Licht!',
            uni:
              mode === 'optics'
                ? 'Hornhaut liefert ~43 dpt (konstant), die Linse steuert variabel ~19–33 dpt (~14 dpt Akkommodationsbreite junger Augen; nimmt durch Presbyopie ab).'
                : 'Rhodopsin/Iodopsin → Transducin (G_t) → PDE6 → cGMP↓ → CNG-Kanäle schließen → Hyperpolarisation von −40 auf −70 mV → Glutamatfreisetzung sinkt.'
          },
          why: {
            grundschule: 'Ohne das Nachstellen der Linse wäre entweder die Tafel oder dein Buch dauerhaft unscharf.',
            matura: 'Die sehr hohe Zapfendichte in der Fovea centralis garantiert scharfes Farbsehen beim Lesen und Erkennen von Details.',
            uni: 'Kurzsichtigkeit (Myopie) entsteht durch zu langen Augapfel (Fokus vor der Retina), Weitsichtigkeit (Hyperopie) durch zu kurzen (Fokus dahinter).'
          },
          controls: {
            grundschule: 'Probiere beide Tabs aus: Schiebe das Objekt nah/fern oder dimme das Licht ganz herunter!',
            matura: 'Pausiere in Nah- und Fernstellung und achte auf die Ziliarmuskel-Spannung (rot) sowie die Umkehr des Bildes auf der Retina.',
            uni: 'Wechsle zwischen optischer Brechung und retinaler Phototransduktion (für das Ohr gibt es jetzt eine eigene Hör- & Gleichgewichts-Simulation!).'
          }
        }}
      />
    </div>
  );
};
