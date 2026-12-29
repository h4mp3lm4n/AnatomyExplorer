import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

export interface AtlasPin {
  id: string;
  label: string;
  latin: string;
  color: string;
  /** Pin position in NATURAL image coordinates (0..100%) — guaranteed 0.0px drift on every device! */
  x: number;
  y: number;
  desc: Record<KnowledgeLevel, string>;
}

interface InteractiveAtlasPlateProps {
  title: string;
  subtitle: Record<KnowledgeLevel, string>;
  /** Filename inside public/plates/ (e.g. 'heart.jpg') */
  imageFile: string;
  imageAlt: string;
  level: KnowledgeLevel;
  pins: AtlasPin[];
  fallback?: React.ReactNode;
}

/**
 * Computes exact rendered rectangle (fitW × fitH) matching the image's natural aspect ratio
 * inside an outer viewport box so percentage pins ALWAYS sit with 0.0px drift on any screen!
 */
export function useExactImageFit(
  containerRef: React.RefObject<HTMLDivElement | null>,
  naturalSize: { w: number; h: number } | null
) {
  const [fit, setFit] = useState<{ w: number; h: number } | null>(null);

  const recompute = useCallback(() => {
    const el = containerRef.current;
    if (!el || !naturalSize || naturalSize.w <= 0 || naturalSize.h <= 0) return;
    const style = window.getComputedStyle(el);
    const padX = parseFloat(style.paddingLeft || '0') + parseFloat(style.paddingRight || '0');
    const padY = parseFloat(style.paddingTop || '0') + parseFloat(style.paddingBottom || '0');
    const availW = Math.max(0, el.clientWidth - padX);
    const availH = Math.max(0, el.clientHeight - padY);
    if (availW <= 0 || availH <= 0) return;

    const imgAspect = naturalSize.w / naturalSize.h;
    let w = availW;
    let h = availW / imgAspect;
    if (h > availH && availH > 40) {
      h = availH;
      w = availH * imgAspect;
    }
    setFit({ w: Math.round(w), h: Math.round(h) });
  }, [containerRef, naturalSize]);

  useEffect(() => {
    recompute();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(recompute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef, recompute]);

  return fit;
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
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0
  });

  const activePin = pins.find((p) => p.id === selectedId) ?? pins[0];
  const imgSrc = `${import.meta.env.BASE_URL}plates/${imageFile}`;
  const fit = useExactImageFit(stageRef, naturalSize);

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

      {/* Compact Atlas Toolbar */}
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

      {/* Exact Natural-Aspect-Ratio Image Viewport (Zero Letterbox = 0.0px Pin Drift) */}
      <div
        ref={stageRef}
        className="atlas-plate-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          cursor: zoom > 1 ? 'grab' : 'default',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div
          className="plate-stage-exact"
          style={{
            position: 'relative',
            width: fit ? `${fit.w}px` : '100%',
            height: fit ? `${fit.h}px` : 'auto',
            aspectRatio: naturalSize ? `${naturalSize.w} / ${naturalSize.h}` : undefined,
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: draggingRef.current.active ? 'none' : 'transform 0.16s ease-out',
            flexShrink: 0
          }}
        >
          <img
            src={imgSrc}
            alt={imageAlt}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
              }
            }}
            onError={() => setImgFailed(true)}
            style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
          />

          {/* Exact-Image-Anchored Pins (0.0px drift on iPhone, iPad Pro, Laptop & 4K) */}
          {showLabels && naturalSize && (
            <>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}
              >
                {activePin && (
                  <g>
                    <circle cx={activePin.x} cy={activePin.y} r="3.2" fill="none" stroke={activePin.color} strokeWidth="0.6" opacity="0.9" />
                    <circle cx={activePin.x} cy={activePin.y} r="5.4" fill="none" stroke={activePin.color} strokeWidth="0.35" strokeDasharray="1.2 0.9" opacity="0.7" />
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
