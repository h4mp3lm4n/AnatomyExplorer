import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ORGAN_MAP } from '../data/anatomyData';
import { ANIMATION_LIST, SYSTEM_MAP } from '../data/systemsMeta';
import type { AnimationId, KnowledgeLevel, ThemeMode } from '../types/anatomy';
import { AnimationRenderer } from './Animations/AnimationRegistry';

interface SimulationLabProps {
  level: KnowledgeLevel;
  theme: ThemeMode;
  onJumpToOrgan: (organId: string) => void;
}

export const SimulationLab: React.FC<SimulationLabProps> = ({ level, theme, onJumpToOrgan }) => {
  const [selectedSim, setSelectedSim] = useState<AnimationId>('heart');
  const activeMeta = ANIMATION_LIST.find((a) => a.id === selectedSim) ?? ANIMATION_LIST[0];
  const sys = SYSTEM_MAP[activeMeta.systemId];
  const color = theme === 'dark' ? sys.color : sys.colorLight;

  return (
    <div className="lab-view" aria-label="Interaktives Physiologie-Labor">
      <aside className="lab-sidebar">
        <h2>Funktions-Labor</h2>
        <p style={{ margin: '0 4px 10px', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
          {ANIMATION_LIST.length} interaktive Physiologie-Simulationen zum direkten Erkunden.
        </p>
        {ANIMATION_LIST.map((sim) => {
          const sSys = SYSTEM_MAP[sim.systemId];
          const sColor = theme === 'dark' ? sSys.color : sSys.colorLight;
          return (
            <button
              key={sim.id}
              type="button"
              className={`lab-item ${sim.id === selectedSim ? 'active' : ''}`}
              onClick={() => setSelectedSim(sim.id)}
            >
              <strong style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span className="color-dot" style={{ background: sColor }} />
                {sim.title}
              </strong>
              <span>{sim.subtitle[level]}</span>
            </button>
          );
        })}
      </aside>

      <main className="lab-main">
        <div style={{ marginBottom: 16 }}>
          <span className="badge" style={{ borderColor: color, color }}>
            <span className="color-dot" style={{ background: color }} />
            {sys.name}
          </span>
          <h2 style={{ margin: '8px 0 4px', fontSize: '1.5rem' }}>{activeMeta.title}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {activeMeta.subtitle[level]}
          </p>
        </div>

        <AnimationRenderer animationId={selectedSim} level={level} />

        <div className="content-card" style={{ marginTop: 18 }}>
          <h3>Zugehörige Organe im Atlas öffnen</h3>
          <div className="related-pills">
            {activeMeta.relatedOrganIds
              .filter((id) => Boolean(ORGAN_MAP[id]))
              .map((oid) => {
                const org = ORGAN_MAP[oid];
                return (
                  <button
                    key={oid}
                    type="button"
                    className="related-pill"
                    onClick={() => onJumpToOrgan(oid)}
                  >
                    {org.name}
                    <ArrowRight size={12} />
                  </button>
                );
              })}
          </div>
        </div>
      </main>
    </div>
  );
};
