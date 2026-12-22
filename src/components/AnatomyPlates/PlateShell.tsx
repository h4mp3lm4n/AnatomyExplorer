import React, { useEffect, useRef, useState } from 'react';
import { Expand, Minimize2 } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

export interface PlatePart {
  id: string;
  label: string;
  latin: string;
  color: string;
  desc: Record<KnowledgeLevel, string>;
}

interface PlateShellProps {
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  level: KnowledgeLevel;
  parts: PlatePart[];
  defaultExploded?: boolean;
  children: (ctx: {
    explode: number; // 0..1
    selectedPartId: string;
    onSelectPart: (id: string) => void;
  }) => React.ReactNode;
}

export const PlateShell: React.FC<PlateShellProps> = ({
  title,
  subtitle,
  level,
  parts,
  defaultExploded = false,
  children
}) => {
  const [explode, setExplode] = useState<number>(defaultExploded ? 1 : 0);
  const [selectedPartId, setSelectedPartId] = useState<string>(parts[0]?.id ?? '');
  const animRef = useRef<number>(0);

  const animateTo = (target: number) => {
    cancelAnimationFrame(animRef.current);
    const start = explode;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 520);
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setExplode(start + (target - start) * eased);
      if (p < 1) animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  const activePart = parts.find((p) => p.id === selectedPartId) ?? parts[0];

  return (
    <div className="sim-card plate-card">
      <div className="sim-header">
        <div>
          <h4>{title}</h4>
          <span>{subtitle[level]}</span>
        </div>
        <button
          type="button"
          className="sim-btn primary"
          onClick={() => animateTo(explode > 0.5 ? 0 : 1)}
        >
          {explode > 0.5 ? <Minimize2 size={14} /> : <Expand size={14} />}
          {explode > 0.5 ? 'Zusammensetzen' : 'Explodieren'}
        </button>
      </div>

      <div className="sim-stage plate-stage">
        {children({
          explode,
          selectedPartId,
          onSelectPart: setSelectedPartId
        })}
      </div>

      <div className="sim-controls">
        <div className="sim-control-group">
          <span>Schnitt</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(explode * 100)}
            onChange={(e) => setExplode(Number(e.target.value) / 100)}
          />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 38 }}>
            {Math.round(explode * 100)}%
          </span>
        </div>
      </div>

      {/* Clickable Parts Grid */}
      <div className="plate-parts-list">
        {parts.map((part) => (
          <button
            key={part.id}
            type="button"
            className={`plate-part-chip ${part.id === selectedPartId ? 'active' : ''}`}
            onClick={() => setSelectedPartId(part.id)}
          >
            <span className="color-dot" style={{ background: part.color }} />
            <span>{part.label}</span>
          </button>
        ))}
      </div>

      {activePart && (
        <div className="sim-note plate-note" style={{ borderLeft: `3px solid ${activePart.color}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
            <strong>{activePart.label}</strong>
            {level !== 'grundschule' && (
              <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {activePart.latin}
              </span>
            )}
          </div>
          <span>{activePart.desc[level]}</span>
        </div>
      )}
    </div>
  );
};
