import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

export const MuscleAnimation: React.FC<Props> = ({ level }) => {
  const [angle, setAngle] = useState(58);
  const [view, setView] = useState<'arm' | 'sarcomere'>('sarcomere');
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(0.5);
  const { time } = useSimClock(playing, speed, 0.55);

  const effectiveAngle = playing ? Math.round(65 + Math.sin(time * Math.PI * 2) * 58) : angle;
  const bendRad = (effectiveAngle * Math.PI) / 180;
  const elbowX = 186;
  const elbowY = 128;
  const wristX = elbowX + Math.cos(Math.PI - bendRad) * -96;
  const wristY = elbowY - Math.sin(bendRad) * 96;
  const bicepsThick = 14 + (effectiveAngle / 130) * 14;
  const tricepsThick = 24 - (effectiveAngle / 130) * 10;

  // Sarcomere geometry
  const zOff = (effectiveAngle / 130) * 34;
  const zLeft = 48 + zOff;
  const zRight = 352 - zOff;
  const aLeft = 126;
  const aRight = 274;
  const hLeft = 156 + zOff;
  const hRight = 244 - zOff;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{view === 'arm' ? 'Antagonisten-Prinzip (Ellbogen)' : 'Sarkomer & Querbrückenzyklus'}</h4>
          <span>
            {view === 'arm'
              ? `Beugewinkel: ${effectiveAngle}° · Bizeps & Trizeps arbeiten als Gegenspieler`
              : `Kontraktion: ${Math.round((effectiveAngle / 130) * 100)} % · Aktin gleitet zwischen Myosin`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${view === 'arm' ? 'primary' : ''}`} onClick={() => setView('arm')}>Arm</button>
          <button type="button" className={`sim-btn ${view === 'sarcomere' ? 'primary' : ''}`} onClick={() => setView('sarcomere')}>Sarkomer</button>
        </div>
      </div>

      <div className="sim-stage">
        {view === 'arm' ? (
          <svg viewBox="0 0 400 200" aria-label="Bizeps und Trizeps Animation">
            <line x1="88" y1="128" x2={elbowX} y2={elbowY} stroke="var(--bone-stroke)" strokeWidth="14" strokeLinecap="round" />
            <line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="var(--bone-stroke)" strokeWidth="11" strokeLinecap="round" />
            <circle cx={elbowX} cy={elbowY} r="10" fill="var(--bg-panel)" stroke="#38bdf8" strokeWidth="3" />
            <circle cx={wristX} cy={wristY} r="12" fill="#f43f5e" fillOpacity="0.35" stroke="#fb7185" strokeWidth="2" />
            <ellipse cx="136" cy={112 - (bicepsThick - 14) * 0.4} rx={42 - (effectiveAngle / 130) * 9} ry={bicepsThick} fill="#b91c1c" stroke="#fca5a5" strokeWidth="2" />
            <text x="136" y={116 - (bicepsThick - 14) * 0.4} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">
              Bizeps {effectiveAngle > 70 ? '(zieht!)' : '(locker)'}
            </text>
            <ellipse cx="136" cy={150 + (tricepsThick - 14) * 0.25} rx={34 + (effectiveAngle / 130) * 8} ry={tricepsThick * 0.65} fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
            <text x="136" y={154 + (tricepsThick - 14) * 0.25} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
              Trizeps {effectiveAngle < 50 ? '(zieht!)' : '(locker)'}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 400 202" aria-label="Sarkomer mit Myosinköpfchen und A/I/H-Banden">
            {/* Z-Discs */}
            <line x1={zLeft} y1="26" x2={zLeft} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <line x1={zRight} y1="26" x2={zRight} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

            {/* Thin Actin Filaments */}
            {[44, 86, 128].map((yy) => (
              <g key={yy} stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round">
                <line x1={zLeft} y1={yy} x2={hLeft} y2={yy} />
                <line x1={hRight} y1={yy} x2={zRight} y2={yy} />
              </g>
            ))}

            {/* Thick Myosin Filaments + animated cross-bridge heads */}
            {[65, 107].map((yy) => (
              <g key={yy}>
                <line x1={aLeft} y1={yy} x2={aRight} y2={yy} stroke="#e11d48" strokeWidth="11" strokeLinecap="round" />
                {[138, 154, 170, 230, 246, 262].map((mx) => (
                  <g key={mx} stroke="#fda4af" strokeWidth="2.1" strokeLinecap="round">
                    <line x1={mx} y1={yy - 5} x2={mx + (effectiveAngle > 65 ? -4 : 4)} y2={yy - 16} />
                    <line x1={mx} y1={yy + 5} x2={mx + (effectiveAngle > 65 ? -4 : 4)} y2={yy + 16} />
                  </g>
                ))}
              </g>
            ))}

            {/* Dynamic Band Brackets */}
            <g strokeWidth="1.6" fontSize="8.2" fontWeight="700">
              <line x1={aLeft} y1="162" x2={aRight} y2="162" stroke="#f43f5e" />
              <text x="200" y="174" textAnchor="middle" fill="#fda4af">A-Bande (Myosin): konstant</text>
              <line x1={zLeft} y1="184" x2={aLeft} y2="184" stroke="#38bdf8" />
              <text x={(zLeft + aLeft) / 2} y="195" textAnchor="middle" fill="#7dd3fc">I-Bande↓</text>
              {hRight > hLeft + 8 && (
                <>
                  <line x1={hLeft} y1="18" x2={hRight} y2="18" stroke="#facc15" />
                  <text x="200" y="12" textAnchor="middle" fill="#fde047">H-Zone↓</text>
                </>
              )}
            </g>
          </svg>
        )}
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
        <div className="sim-control-group" style={{ minWidth: 195 }}>
          <span>Entspannt</span>
          <input
            type="range"
            min={0}
            max={130}
            value={effectiveAngle}
            onChange={(e) => {
              setPlaying(false);
              setAngle(Number(e.target.value));
            }}
          />
          <span>Kontrahiert</span>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#e11d48"
        content={{
          what: {
            grundschule: 'Muskeln können immer nur ziehen, niemals schieben! Im Kleinen ziehen rote Greif-Ärmchen (Myosin) blaue Seile (Aktin) zusammen.',
            matura: 'Bei der Gleitfilamenttheorie verkürzen sich I-Bande und H-Zone, während die A-Bande (Länge des Myosins) exakt konstant bleibt.',
            uni: 'ATP-Hydrolyse spannt den Myosinkopf, Ca²⁺-Bindung an Troponin C gibt die Aktin-Bindestelle frei, Pi-Abgabe löst den Kraftschlag aus.'
          },
          why: {
            grundschule: 'So kannst du laufen, schreiben, lächeln und schwere Sachen heben — Bizeps und Trizeps wechseln sich perfekt ab!',
            matura: 'Nur das Zusammenspiel von Agonist und Antagonist ermöglicht kontrollierte Bewegungen in beide Gelenkrichtungen.',
            uni: 'Fehlendes ATP blockiert die Ablösung des Myosinkopfs (Rigor mortis / Totenstarre).'
          },
          controls: {
            grundschule: 'Schalte zwischen „Arm“ und „Sarkomer“ um und bewege den Regler selbst hin und her!',
            matura: 'Pausiere die Animation und vergleiche die dynamischen Messbalken von A-Bande, I-Bande und H-Zone.',
            uni: 'Beobachte bei 0,25× Tempo die gegensinnige Dickenzunahme von Agonist/Antagonist und die Filamentüberlappung.'
          }
        }}
      />
    </div>
  );
};
