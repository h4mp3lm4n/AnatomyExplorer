import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const MuscleAnimation: React.FC<Props> = ({ level }) => {
  const [angle, setAngle] = useState(58);
  const [view, setView] = useState<'arm' | 'sarcomere'>('sarcomere');

  const bendRad = (angle * Math.PI) / 180;
  const elbowX = 166;
  const elbowY = 128;
  const wristX = elbowX + Math.cos(Math.PI - bendRad) * -96;
  const wristY = elbowY - Math.sin(bendRad) * 96;
  const bicepsThick = 14 + (angle / 130) * 14;
  const tricepsThick = 24 - (angle / 130) * 10;

  // Sarcomere geometry
  const zOff = (angle / 130) * 34; // 0..34
  const zLeft = 40 + zOff;
  const zRight = 320 - zOff;
  const aLeft = 114;
  const aRight = 246;
  const hLeft = 140 + zOff;
  const hRight = 220 - zOff;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{view === 'arm' ? 'Antagonisten-Prinzip (Ellbogen)' : 'Sarkomer & Querbrückenzyklus'}</h4>
          <span>{view === 'arm' ? `Beugewinkel: ${angle}°` : `Kontraktion: ${Math.round((angle / 130) * 100)} %`}</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${view === 'arm' ? 'primary' : ''}`} onClick={() => setView('arm')}>Arm</button>
          <button type="button" className={`sim-btn ${view === 'sarcomere' ? 'primary' : ''}`} onClick={() => setView('sarcomere')}>Sarkomer</button>
        </div>
      </div>

      <div className="sim-stage">
        {view === 'arm' ? (
          <svg viewBox="0 0 360 196" aria-label="Bizeps und Trizeps Animation">
            <line x1="68" y1="128" x2={elbowX} y2={elbowY} stroke="var(--bone-stroke)" strokeWidth="14" strokeLinecap="round" />
            <line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="var(--bone-stroke)" strokeWidth="11" strokeLinecap="round" />
            <circle cx={elbowX} cy={elbowY} r="10" fill="var(--bg-panel)" stroke="#38bdf8" strokeWidth="3" />
            <circle cx={wristX} cy={wristY} r="12" fill="#f43f5e" fillOpacity="0.35" stroke="#fb7185" strokeWidth="2" />
            <ellipse cx="116" cy={112 - (bicepsThick - 14) * 0.4} rx={42 - (angle / 130) * 9} ry={bicepsThick} fill="#b91c1c" stroke="#fca5a5" strokeWidth="2" />
            <text x="116" y={116 - (bicepsThick - 14) * 0.4} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">
              Bizeps {angle > 70 ? '(zieht!)' : '(locker)'}
            </text>
            <ellipse cx="116" cy={150 + (tricepsThick - 14) * 0.25} rx={34 + (angle / 130) * 8} ry={tricepsThick * 0.65} fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
            <text x="116" y={154 + (tricepsThick - 14) * 0.25} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
              Trizeps {angle < 50 ? '(zieht!)' : '(locker)'}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 360 198" aria-label="Sarkomer mit Myosinköpfchen und A/I/H-Banden">
            {/* Z-Discs */}
            <line x1={zLeft} y1="26" x2={zLeft} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <line x1={zRight} y1="26" x2={zRight} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

            {/* Thin Actin Filaments */}
            {[44, 86, 128].map((yy) => (
              <g key={yy} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round">
                <line x1={zLeft} y1={yy} x2={hLeft} y2={yy} />
                <line x1={hRight} y1={yy} x2={zRight} y2={yy} />
              </g>
            ))}

            {/* Thick Myosin Filaments + animated cross-bridge heads */}
            {[65, 107].map((yy) => (
              <g key={yy}>
                <line x1={aLeft} y1={yy} x2={aRight} y2={yy} stroke="#e11d48" strokeWidth="11" strokeLinecap="round" />
                {[124, 140, 156, 204, 220, 236].map((mx) => (
                  <g key={mx} stroke="#fda4af" strokeWidth="2" strokeLinecap="round">
                    <line x1={mx} y1={yy - 5} x2={mx + (angle > 65 ? -3 : 3)} y2={yy - 16} />
                    <line x1={mx} y1={yy + 5} x2={mx + (angle > 65 ? -3 : 3)} y2={yy + 16} />
                  </g>
                ))}
              </g>
            ))}

            {/* Dynamic Band Brackets */}
            <g strokeWidth="1.5" fontSize="8" fontWeight="700">
              {/* A-Band (constant!) */}
              <line x1={aLeft} y1="162" x2={aRight} y2="162" stroke="#f43f5e" />
              <text x="180" y="173" textAnchor="middle" fill="#fda4af">A-Bande (Myosin): konstant</text>
              {/* I-Band (shrinks!) */}
              <line x1={zLeft} y1="184" x2={aLeft} y2="184" stroke="#38bdf8" />
              <text x={(zLeft + aLeft) / 2} y="194" textAnchor="middle" fill="#7dd3fc">I-Bande↓</text>
              {/* H-Zone (shrinks!) */}
              {hRight > hLeft + 6 && (
                <>
                  <line x1={hLeft} y1="18" x2={hRight} y2="18" stroke="#facc15" />
                  <text x="180" y="12" textAnchor="middle" fill="#fde047">H-Zone↓</text>
                </>
              )}
            </g>
          </svg>
        )}
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Entspannt</span>
          <input type="range" min={0} max={130} value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
          <span>Kontrahiert</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' && 'Zieh den Regler: Die roten Greif-Ärmchen (Myosin) ziehen die blauen Seile (Aktin) einfach in die Mitte zusammen!'}
        {level === 'matura' && 'Beachte die Messbalken: Die A-Bande bleibt exakt gleich lang, während I-Bande und H-Zone schmaler werden!'}
        {level === 'uni' && 'Querbrückenzyklus: ATP-Hydrolyse spannt den Myosinkopf, Pi-Abgabe löst den Kraftschlag aus, neues ATP löst den Rigor-Komplex.'}
      </div>
    </div>
  );
};
