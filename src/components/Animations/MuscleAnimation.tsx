import React, { useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const MuscleAnimation: React.FC<Props> = ({ level }) => {
  const [angle, setAngle] = useState(55); // 0 = gestreckt, 130 = stark gebeugt
  const [view, setView] = useState<'arm' | 'sarcomere'>('arm');

  const rad = ((180 - angle) * Math.PI) / 180;
  const elbowX = 166;
  const elbowY = 128;
  const forearmLen = 96;
  const handX = elbowX + Math.cos(rad) * -forearmLen;
  const handY = elbowY - Math.sin(rad) * forearmLen;
  // Recompute cleanly so 0 deg is straight right, 130 deg is bent up-left toward shoulder
  const bendRad = ((angle) * Math.PI) / 180;
  const wristX = elbowX + Math.cos(Math.PI - bendRad) * forearmLen * -1;
  const wristY = elbowY - Math.sin(bendRad) * forearmLen;
  void handX;
  void handY;

  const bicepsThick = 14 + (angle / 130) * 14;
  const tricepsThick = 24 - (angle / 130) * 10;

  // Sarcomere actin overlap
  const zOffset = (angle / 130) * 32;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{view === 'arm' ? 'Antagonisten-Prinzip (Ellbogen)' : 'Sarkomer (Gleitfilamenttheorie)'}</h4>
          <span>{view === 'arm' ? `Beugewinkel: ${angle}°` : 'Aktin & Myosin gleiten ineinander'}</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${view === 'arm' ? 'primary' : ''}`} onClick={() => setView('arm')}>Arm</button>
          <button type="button" className={`sim-btn ${view === 'sarcomere' ? 'primary' : ''}`} onClick={() => setView('sarcomere')}>Sarkomer</button>
        </div>
      </div>

      <div className="sim-stage">
        {view === 'arm' ? (
          <svg viewBox="0 0 360 200" aria-label="Bizeps und Trizeps Animation">
            {/* Upper arm bone (Humerus) */}
            <line x1="68" y1="128" x2={elbowX} y2={elbowY} stroke="var(--bone-stroke)" strokeWidth="14" strokeLinecap="round" />
            {/* Forearm bones */}
            <line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="var(--bone-stroke)" strokeWidth="11" strokeLinecap="round" />
            {/* Elbow joint */}
            <circle cx={elbowX} cy={elbowY} r="10" fill="var(--bg-panel)" stroke="#38bdf8" strokeWidth="3" />
            {/* Fist */}
            <circle cx={wristX} cy={wristY} r="12" fill="#f43f5e" fillOpacity="0.35" stroke="#fb7185" strokeWidth="2" />

            {/* Biceps (top) */}
            <ellipse cx="116" cy={112 - (bicepsThick - 14) * 0.4} rx={42 - (angle / 130) * 9} ry={bicepsThick} fill="#ef4444" fillOpacity="0.72" stroke="#fca5a5" strokeWidth="2" />
            <text x="116" y={116 - (bicepsThick - 14) * 0.4} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">
              Bizeps {angle > 70 ? '(zieht!)' : '(locker)'}
            </text>

            {/* Triceps (bottom) */}
            <ellipse cx="116" cy={150 + (tricepsThick - 14) * 0.25} rx={34 + (angle / 130) * 8} ry={tricepsThick * 0.65} fill="#3b82f6" fillOpacity="0.65" stroke="#93c5fd" strokeWidth="2" />
            <text x="116" y={154 + (tricepsThick - 14) * 0.25} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">
              Trizeps {angle < 50 ? '(zieht!)' : '(locker)'}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 360 176" aria-label="Sarkomer Gleitfilamenttheorie">
            {/* Z-lines */}
            <line x1={48 + zOffset} y1="24" x2={48 + zOffset} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
            <line x1={312 - zOffset} y1="24" x2={312 - zOffset} y2="146" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

            {/* Actin (thin) */}
            {[42, 84, 126].map((yy) => (
              <g key={yy} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round">
                <line x1={48 + zOffset} y1={yy} x2={148 + zOffset} y2={yy} />
                <line x1={212 - zOffset} y1={yy} x2={312 - zOffset} y2={yy} />
              </g>
            ))}

            {/* Myosin (thick, stays same length!) */}
            {[63, 105].map((yy) => (
              <line key={yy} x1="118" y1={yy} x2="242" y2={yy} stroke="#f43f5e" strokeWidth="11" strokeLinecap="round" />
            ))}

            <text x={48 + zOffset} y="164" textAnchor="middle" fill="#facc15" fontSize="8.5" fontWeight="700">Z-Scheibe</text>
            <text x={312 - zOffset} y="164" textAnchor="middle" fill="#facc15" fontSize="8.5" fontWeight="700">Z-Scheibe</text>
            <text x="180" y="16" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="700">
              A-Bande (Myosin) bleibt gleich lang!
            </text>
          </svg>
        )}
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Strecken</span>
          <input type="range" min={0} max={130} value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
          <span>Beugen</span>
        </div>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Schiebe den Regler hin und her: Ein Muskel kann immer nur ziehen! Wenn du den Arm beugst, wird der Bizeps dick und kurz – und der Trizeps lässt locker.'}
        {level === 'matura' &&
          'Agonist und Antagonist arbeiten stets gegensinnig. Schalte auf „Sarkomer“: Die Z-Scheiben rücken zusammen, während Aktin und Myosin selbst gleich lang bleiben.'}
        {level === 'uni' &&
          'Ca²⁺-Bindung an Troponin C gibt Myosin-Bindungsstellen am Aktin frei. Der ATP-getriebene Querbrückenzyklus verkürzt die I-Bande und H-Zone bei konstanter A-Bandenlänge.'}
      </div>
    </div>
  );
};
