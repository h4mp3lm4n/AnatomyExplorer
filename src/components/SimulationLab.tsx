import React, { useMemo, useState } from 'react';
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

type LabCategory = 'all' | 'cardio' | 'nerves' | 'metabolism' | 'motion' | 'hormones';

const LAB_CATEGORIES: { id: LabCategory; label: string; ids: AnimationId[] }[] = [
  { id: 'all', label: 'Alle (20)', ids: [] },
  { id: 'cardio', label: 'Herz, Kreislauf & Atmung', ids: ['heart', 'bloodPressure', 'vessels', 'lungs', 'gasTransport'] },
  { id: 'nerves', label: 'Nerven, Sinne & Stimme', ids: ['synapse', 'neuron', 'sensory', 'hearing', 'smellTaste', 'vocalCords'] },
  { id: 'metabolism', label: 'Stoffwechsel & Organe', ids: ['digestion', 'liver', 'kidney'] },
  { id: 'motion', label: 'Bewegung & Abwehr', ids: ['muscle', 'boneJoint', 'immune', 'skin'] },
  { id: 'hormones', label: 'Hormone & Zyklus', ids: ['hormone', 'reproCycle'] },
];

export const SimulationLab: React.FC<SimulationLabProps> = ({ level, theme, onJumpToOrgan }) => {
  const [selectedSim, setSelectedSim] = useState<AnimationId>('heart');
  const [category, setCategory] = useState<LabCategory>('all');

  const filteredSims = useMemo(() => {
    if (category === 'all') return ANIMATION_LIST;
    const cat = LAB_CATEGORIES.find((c) => c.id === category);
    if (!cat) return ANIMATION_LIST;
    return ANIMATION_LIST.filter((a) => cat.ids.includes(a.id));
  }, [category]);

  const activeMeta = ANIMATION_LIST.find((a) => a.id === selectedSim) ?? ANIMATION_LIST[0];
  const sys = SYSTEM_MAP[activeMeta.systemId];
  const color = theme === 'dark' ? sys.color : sys.colorLight;

  const handleCategoryChange = (next: LabCategory) => {
    setCategory(next);
    if (next !== 'all') {
      const cat = LAB_CATEGORIES.find((c) => c.id === next);
      if (cat && !cat.ids.includes(selectedSim) && cat.ids.length > 0) {
        setSelectedSim(cat.ids[0]);
      }
    }
  };

  return (
    <div className="lab-view" aria-label="Interaktives Physiologie-Labor">
      <aside className="lab-sidebar">
        <h2>Funktions-Labor</h2>
        <p style={{ margin: '0 4px 10px', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
          {ANIMATION_LIST.length} interaktive 60-FPS-Physiologie-Simulationen zum direkten Erkunden.
        </p>

        {/* Category filter pills */}
        <div
          role="tablist"
          aria-label="Kategorien im Funktions-Labor"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 5,
            marginBottom: 10,
            padding: '0 2px',
          }}
        >
          {LAB_CATEGORIES.map((cat) => {
            const label = cat.id === 'all' ? `Alle (${ANIMATION_LIST.length})` : cat.label;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`sim-btn ${active ? 'primary' : ''}`}
                style={{
                  fontSize: '0.7rem',
                  padding: '4px 8px',
                  borderRadius: 999,
                }}
                onClick={() => handleCategoryChange(cat.id)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {filteredSims.map((sim) => {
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
