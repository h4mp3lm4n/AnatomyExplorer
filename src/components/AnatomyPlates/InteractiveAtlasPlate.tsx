import React, { useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

export interface AtlasPin {
  id: string;
  label: string;
  latin: string;
  color: string;
  /** Pin position in image coordinates (0..100%) */
  x: number;
  y: number;
  desc: Record<KnowledgeLevel, string>;
}

interface InteractiveAtlasPlateProps {
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  /** Filename inside public/plates/ (e.g. 'heart.png' or 'heart.webp') */
  imageFile: string;
  imageAlt: string;
  level: KnowledgeLevel;
  pins: AtlasPin[];
  /** Optional fallback JSX (e.g. SVG schematic) if image fails to load */
  fallback?: React.ReactNode;
}

export const InteractiveAtlasPlate: React.FC<InteractiveAtlasPlateProps> = ({
  title,
  subtitle,
  imageFile,
  imageAlt,
  level,
  pins,
  fallback
}) => {
  const [selectedId, setSelectedId] = useState<string>(pins[0]?.id ?? '');
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const draggingRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0
  });

  const activePin = pins.find((p) => p.id === selectedId) ?? pins[0];
  const imgSrc = `${import.meta.env.BASE_URL}plates/${imageFile}`;

  const clampZoom = (next: number) => {
    const clamped = Math.min(3, Math.max(1, Number(next.toFixed(2))));
    setZoom(clamped);
    if (clamped === 1) setPan({ x: 0, y: 0 });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    const limit = 240 * (zoom - 1);
    setPan({
      x: Math.max(-limit, Math.min(limit, draggingRef.current.origX + dx)),
      y: Math.max(-limit, Math.min(limit, draggingRef.current.origY + dy))
    });
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  if (imgFailed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className="atlas-plate-frame">
      <div className="sim-header" style={{ marginBottom: 0 }}>
        <div>
          <h4>{title}</h4>
          <span>{subtitle[level]}</span>
        </div>
      </div>

      {/* Atlas Toolbar */}
      <div className="atlas-plate-toolbar" role="toolbar" aria-label="Tafel-Werkzeuge">
        <button
          type="button"
          className={`sim-btn ${showLabels ? 'primary' : ''}`}
          onClick={() => setShowLabels((s) => !s)}
          title={showLabels ? 'Beschriftungen ausblenden' : 'Beschriftungen einblenden'}
          style={{ padding: '4px 9px', fontSize: '0.73rem' }}
        >
          {showLabels ? <Eye size={13} /> : <EyeOff size={13} />}
          {showLabels ? 'Beschriftung ein' : 'Unbeschriftet'}
        </button>

        <div className="zoom-controls" style={{ display: 'flex', alignItems: 'center' }}>
          <button
            type="button"
            className="sim-btn"
            style={{ padding: '4px 7px' }}
            onClick={() => clampZoom(zoom - 0.35)}
            disabled={zoom <= 1}
            aria-label="Herauszoomen"
          >
            <ZoomOut size={13} />
          </button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', minWidth: 38, textAlign: 'center', color: 'var(--text-secondary)' }}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="sim-btn"
            style={{ padding: '4px 7px' }}
            onClick={() => clampZoom(zoom + 0.35)}
            disabled={zoom >= 3}
            aria-label="Hineinzoomen"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            className="sim-btn"
            style={{ padding: '4px 7px' }}
            onClick={resetView}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Ansicht zurücksetzen"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Interactive Textbook Plate Stage */}
      <div
        className="atlas-plate-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ cursor: zoom > 1 ? 'grab' : 'default' }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: draggingRef.current.active ? 'none' : 'transform 0.16s ease-out'
          }}
        >
          <img
            src={imgSrc}
            alt={imageAlt}
            draggable={false}
            onError={() => setImgFailed(true)}
          />

          {/* Toggleable Leader Line & Pins */}
          {showLabels && (
            <>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}
              >
                {activePin && (
                  <g>
                    <circle cx={activePin.x} cy={activePin.y} r="3.4" fill="none" stroke={activePin.color} strokeWidth="0.6" opacity="0.85" />
                    <circle cx={activePin.x} cy={activePin.y} r="5.6" fill="none" stroke={activePin.color} strokeWidth="0.35" strokeDasharray="1.2 0.9" opacity="0.7" />
                  </g>
                )}
              </svg>

              {pins.map((pin, idx) => {
                const isAct = pin.id === activePin?.id;
                const scaleFactor = 1 / Math.sqrt(zoom);
                return (
                  <button
                    key={pin.id}
                    type="button"
                    className={`atlas-pin ${isAct ? 'active' : ''}`}
                    style={{
                      position: 'absolute',
                      left: `${pin.x}%`,
                      top: `${pin.y}%`,
                      transform: `translate(-50%, -50%) scale(${isAct ? 1.18 * scaleFactor : scaleFactor})`,
                      width: 24,
                      height: 24,
                      borderRadius: '999px',
                      border: `2px solid ${pin.color}`,
                      background: isAct ? pin.color : 'rgba(15, 23, 42, 0.84)',
                      color: isAct ? '#0f172a' : '#f8fafc',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 0,
                      zIndex: isAct ? 6 : 4
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(pin.id);
                    }}
                    aria-label={`${idx + 1}. ${pin.label} (${pin.latin})`}
                    title={`${pin.label} (${pin.latin})`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Clickable Legend Chips */}
      <div className="plate-parts-list">
        {pins.map((pin, idx) => (
          <button
            key={pin.id}
            type="button"
            className={`plate-part-chip ${pin.id === activePin?.id ? 'active' : ''}`}
            onClick={() => setSelectedId(pin.id)}
          >
            <span className="color-dot" style={{ background: pin.color }} />
            <span>
              <strong>{idx + 1}.</strong> {pin.label}
            </span>
          </button>
        ))}
      </div>

      {/* Level-Adapted Callout Card */}
      {activePin && (
        <div className="atlas-callout-card" style={{ borderLeftColor: activePin.color }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
            <strong>{activePin.label}</strong>
            {level !== 'grundschule' && <span className="latin">{activePin.latin}</span>}
          </div>
          <p>{activePin.desc[level]}</p>
        </div>
      )}
    </div>
  );
};
