import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Layers, RotateCcw, Scissors, ZoomIn, ZoomOut } from 'lucide-react';
import { CUTAWAY_DEPTH_LABELS, LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';
import { AtlasDefs } from './layers/AtlasDefs';
import { BodySilhouetteAndFatLayer, getBodyOutlinePath } from './layers/BodySilhouetteAndFatLayer';
import { MuscularLayer } from './layers/MuscularLayer';
import { OrgansLayer } from './layers/OrgansLayer';
import { SkeletalLayer } from './layers/SkeletalLayer';
import { VesselsNervesLymphLayer } from './layers/VesselsNervesLymphLayer';

interface BodyMapProps {
  organs: OrganData[];
  selectedOrganId: string;
  onSelectOrgan: (id: string) => void;
  level: KnowledgeLevel;
  theme: ThemeMode;
  sex: BiologicalSex;
  activeRegion: BodyRegion;
  onRegionChange: (region: BodyRegion) => void;
  discoveredIds: string[];
  activeLayers: Record<LayerKey, boolean>;
  onToggleLayer: (key: LayerKey) => void;
  cutawayDepth: number;
  onCutawayDepthChange: (depth: number) => void;
}

const REGION_KEYS: BodyRegion[] = [
  'ganzkoerper',
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

type VB = [number, number, number, number];

function parseViewBox(vb: string): VB {
  const parts = vb.split(' ').map(Number);
  return [parts[0], parts[1], parts[2], parts[3]];
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerpVB(a: VB, b: VB, t: number): VB {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
    a[3] + (b[3] - a[3]) * t
  ];
}

export const BodyMap: React.FC<BodyMapProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan,
  level,
  theme,
  sex,
  activeRegion,
  onRegionChange,
  discoveredIds,
  activeLayers,
  onToggleLayer,
  cutawayDepth,
  onCutawayDepthChange
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);
  const [cutawayEnabled, setCutawayEnabled] = useState<boolean>(true);
  const [cutProgress, setCutProgress] = useState<number>(1); // 0 -> 1 peel animation

  const selectedOrgan = useMemo(
    () => organs.find((o) => o.id === selectedOrganId) ?? organs[0],
    [organs, selectedOrganId]
  );

  // Target viewBox
  const targetVB: VB = useMemo(() => {
    const [bx, by, bw, bh] = parseViewBox(REGION_META[activeRegion].viewBox);
    const zw = bw / zoom;
    const zh = bh / zoom;
    let zx = bx + (bw - zw) / 2;
    let zy = by + (bh - zh) / 2;
    // Slight nudge toward selected organ when zoomed in on a region
    if (activeRegion !== 'ganzkoerper' && selectedOrgan.region === activeRegion) {
      const targetCx = selectedOrgan.hotspot.x;
      const targetCy = selectedOrgan.hotspot.y;
      zx = bx + (bw - zw) * 0.5 + (targetCx - (bx + bw / 2)) * 0.25;
      zy = by + (bh - zh) * 0.5 + (targetCy - (by + bh / 2)) * 0.25;
    }
    return [zx, zy, zw, zh];
  }, [activeRegion, zoom, selectedOrgan]);

  // Smooth 2-stage cinematic camera transition (Zoom Out -> Move -> Zoom In)
  const [displayVB, setDisplayVB] = useState<VB>(targetVB);
  const currentVBRef = useRef<VB>(targetVB);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const from = currentVBRef.current;
    const to = targetVB;
    const dist = Math.hypot(
      from[0] + from[2] / 2 - (to[0] + to[2] / 2),
      from[1] + from[3] / 2 - (to[1] + to[3] / 2)
    );
    const sizeDiff = Math.abs(from[2] - to[2]);
    if (dist < 1 && sizeDiff < 1) return;

    cancelAnimationFrame(rafRef.current);

    // If moving between two zoomed-in regions far apart, do a cinematic zoom-out pullback first
    const bothZoomed = from[2] < 360 && to[2] < 360;
    const shouldPullback = bothZoomed && dist > 95;

    const overviewVB: VB = [
      Math.min(from[0], to[0]) - 50,
      Math.min(from[1], to[1]) - 50,
      Math.max(360, Math.abs(from[0] - to[0]) + Math.max(from[2], to[2]) + 100),
      Math.max(480, Math.abs(from[1] - to[1]) + Math.max(from[3], to[3]) + 100)
    ];

    const startTime = performance.now();
    const totalMs = shouldPullback ? 740 : 480;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.max(0, Math.min(1, elapsed / totalMs));
      let next: VB;
      if (shouldPullback) {
        if (p < 0.38) {
          next = lerpVB(from, overviewVB, easeInOutCubic(p / 0.38));
        } else {
          next = lerpVB(overviewVB, to, easeInOutCubic((p - 0.38) / 0.62));
        }
      } else {
        next = lerpVB(from, to, easeInOutCubic(p));
      }
      currentVBRef.current = next;
      setDisplayVB(next);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetVB]);

  // Animate surgical cutaway peel-through whenever focused organ or cutawayDepth changes
  useEffect(() => {
    setCutProgress(0);
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 420));
      setCutProgress(easeInOutCubic(p));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [selectedOrganId, cutawayDepth, cutawayEnabled]);

  const effectiveDepth = cutawayDepth === 0 ? selectedOrgan.cutawayDepth ?? 5 : cutawayDepth;
  const cx = selectedOrgan.hotspot.x;
  const cy = selectedOrgan.hotspot.y;
  const regionRadius =
    selectedOrgan.region === 'kopf-hals'
      ? 44
      : selectedOrgan.region === 'arme-haende'
      ? 46
      : activeRegion === 'ganzkoerper'
      ? 64
      : 70;
  const cutR = cutawayEnabled ? Math.max(0, regionRadius * cutProgress) : 0;
  const bodyClipPath = useMemo(() => getBodyOutlinePath(sex), [sex]);

  // Determine which hotspots are shown
  const visibleOrgans = useMemo(() => {
    return organs.filter((organ) => {
      if (organ.sexSpecific && organ.sexSpecific !== sex && organ.id !== selectedOrganId) return false;
      const sys = SYSTEM_MAP[organ.systemId];
      if (!activeLayers[sys.layerKey] && organ.id !== selectedOrganId) return false;
      if (activeRegion !== 'ganzkoerper' && organ.region !== activeRegion && organ.id !== selectedOrganId) {
        return false;
      }
      return true;
    });
  }, [organs, activeLayers, activeRegion, selectedOrganId, sex]);

  const handleRegionClick = (r: BodyRegion) => {
    onRegionChange(r);
    setZoom(1);
  };

  const viewBoxStr = `${displayVB[0].toFixed(1)} ${displayVB[1].toFixed(1)} ${displayVB[2].toFixed(1)} ${displayVB[3].toFixed(1)}`;

  return (
    <section className="map-stage" aria-label="Interaktiver Ganzkörper-Atlas">
      <div className="map-toolbar">
        <div className="region-pills">
          {REGION_KEYS.map((rk) => (
            <button
              key={rk}
              className={`pill-btn ${activeRegion === rk ? 'active' : ''}`}
              onClick={() => handleRegionClick(rk)}
              type="button"
            >
              {REGION_META[rk].name}
            </button>
          ))}
        </div>

        <div className="zoom-controls">
          <button
            type="button"
            className={`pill-btn ${cutawayEnabled ? 'active' : ''}`}
            title="Anatomisches Schnittfenster beim Fokus öffnen"
            onClick={() => setCutawayEnabled((v) => !v)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginRight: 4 }}
          >
            <Scissors size={13} />
            Schnitt
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Hineinzoomen"
            onClick={() => setZoom((z) => Math.min(2.8, Number((z + 0.4).toFixed(2))))}
          >
            <ZoomIn size={15} />
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Herauszoomen"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.4).toFixed(2))))}
          >
            <ZoomOut size={15} />
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Ansicht zurücksetzen"
            onClick={() => {
              onRegionChange('ganzkoerper');
              setZoom(1);
              onCutawayDepthChange(0);
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Cutaway Depth Bar */}
      <div className="cutaway-bar">
        <span className="cutaway-label">
          <Scissors size={13} />
          Schichten-Schnitt ({sex === 'female' ? 'Frau' : 'Mann'}):
        </span>
        <div className="cutaway-steps">
          {CUTAWAY_DEPTH_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`cutaway-step-btn ${cutawayDepth === idx ? 'active' : ''}`}
              onClick={() => onCutawayDepthChange(idx)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="map-canvas-wrap">
        <svg
          className="body-svg"
          viewBox={viewBoxStr}
          role="img"
          aria-label={`Realistisches anatomisches Ganzkörpermodell (${sex === 'female' ? 'Frau' : 'Mann'})`}
          preserveAspectRatio="xMidYMid meet"
        >
          <AtlasDefs theme={theme} />

          {/* Dynamic Cutaway Masks & Body Silhouette ClipPath */}
          <defs>
            <clipPath id="bodySilhouetteClip">
              <path d={bodyClipPath} />
            </clipPath>
            <mask id="cutSkinMask">
              <rect x="0" y="0" width="420" height="920" fill="white" />
              {cutawayEnabled && effectiveDepth >= 2 && cutR > 0 && <circle cx={cx} cy={cy} r={cutR * 1.12} fill="black" />}
            </mask>
            <mask id="cutFatMask">
              <rect x="0" y="0" width="420" height="920" fill="white" />
              {cutawayEnabled && effectiveDepth >= 3 && cutR > 0 && <circle cx={cx} cy={cy} r={cutR * 0.99} fill="black" />}
            </mask>
            <mask id="cutMuscleMask">
              <rect x="0" y="0" width="420" height="920" fill="white" />
              {cutawayEnabled && effectiveDepth >= 4 && cutR > 0 && <circle cx={cx} cy={cy} r={cutR * 0.87} fill="black" />}
            </mask>
            <mask id="cutSkeletonMask">
              <rect x="0" y="0" width="420" height="920" fill="white" />
              {cutawayEnabled && effectiveDepth >= 5 && cutR > 0 && <circle cx={cx} cy={cy} r={cutR * 0.74} fill="black" />}
            </mask>
          </defs>

          <ellipse cx="210" cy="390" rx="150" ry="340" fill="url(#atlasAura)" />

          {/* Depth 5: Deepest Core — Organs, Vessels, Nerves, Lymph/Endocrine */}
          {activeLayers.organs && <OrgansLayer sex={sex} />}
          {activeLayers.vessels && <VesselsNervesLymphLayer sex={sex} mode="vessels" />}
          {activeLayers.nerves && <VesselsNervesLymphLayer sex={sex} mode="nerves" />}
          {activeLayers.lymphEndocrine && <VesselsNervesLymphLayer sex={sex} mode="lymphEndocrine" />}

          {/* Depth 4: Skeleton (cut away when focusing depth 5) */}
          {activeLayers.skeleton && (
            <g mask={cutawayEnabled && effectiveDepth >= 5 ? 'url(#cutSkeletonMask)' : undefined} opacity={activeLayers.organs ? 0.92 : 1}>
              <SkeletalLayer sex={sex} />
            </g>
          )}

          {/* Depth 3: Skeletal Musculature (clipped cleanly inside body outline) */}
          {activeLayers.muscles && (
            <g clipPath="url(#bodySilhouetteClip)">
              <g mask={cutawayEnabled && effectiveDepth >= 4 ? 'url(#cutMuscleMask)' : undefined}>
                <MuscularLayer sex={sex} />
              </g>
            </g>
          )}

          {/* Depth 2: Subcutaneous Fat Tissue (clipped cleanly inside body outline) */}
          {activeLayers.fat && (
            <g clipPath="url(#bodySilhouetteClip)">
              <g mask={cutawayEnabled && effectiveDepth >= 3 ? 'url(#cutFatMask)' : undefined} opacity="0.9">
                <BodySilhouetteAndFatLayer sex={sex} mode="fat" />
              </g>
            </g>
          )}

          {/* Depth 1: Skin & Surface Contour (cut away when focusing depth >= 2) */}
          {activeLayers.skin && (
            <g
              mask={cutawayEnabled && effectiveDepth >= 2 ? 'url(#cutSkinMask)' : undefined}
              opacity={activeLayers.muscles || activeLayers.skeleton || activeLayers.organs ? 0.62 : 0.95}
            >
              <BodySilhouetteAndFatLayer sex={sex} mode="skin" />
            </g>
          )}

          {/* Concentric Cutaway Tissue Rims (visualizes peeling through Skin -> Fat -> Muscle -> Bone) */}
          {cutawayEnabled && effectiveDepth >= 2 && cutR > 6 && (
            <g clipPath="url(#bodySilhouetteClip)" pointerEvents="none" opacity={cutProgress}>
              {activeLayers.skin && effectiveDepth >= 2 && (
                <circle cx={cx} cy={cy} r={cutR * 1.12} fill="none" stroke="#d9ab8c" strokeWidth="5.5" opacity="0.92" />
              )}
              {(activeLayers.fat || effectiveDepth >= 3) && effectiveDepth >= 3 && (
                <circle cx={cx} cy={cy} r={cutR * 0.99} fill="none" stroke="#f59e0b" strokeWidth="5" opacity="0.88" />
              )}
              {(activeLayers.muscles || effectiveDepth >= 4) && effectiveDepth >= 4 && (
                <circle cx={cx} cy={cy} r={cutR * 0.87} fill="none" stroke="#b91c1c" strokeWidth="4.5" opacity="0.86" />
              )}
              {(activeLayers.skeleton || effectiveDepth >= 5) && effectiveDepth >= 5 && (
                <circle cx={cx} cy={cy} r={cutR * 0.74} fill="none" stroke="#e2e8f0" strokeWidth="2.8" strokeDasharray="5 3" opacity="0.85" />
              )}
            </g>
          )}

          {/* Interactive Hotspots */}
          {visibleOrgans.map((organ) => {
            const sys = SYSTEM_MAP[organ.systemId];
            const color = theme === 'dark' ? sys.color : sys.colorLight;
            const isSelected = organ.id === selectedOrganId;
            const isDiscovered = discoveredIds.includes(organ.id);
            const r = isSelected ? 8.2 : activeRegion === 'ganzkoerper' ? 5.6 : 4.8;

            return (
              <g
                key={organ.id}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectOrgan(organ.id)}
                onMouseEnter={() => setHoveredOrgan(organ)}
                onMouseLeave={() => setHoveredOrgan(null)}
                role="button"
                tabIndex={0}
                aria-label={`${organ.name} (${organ.latinName}) auswählen`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectOrgan(organ.id);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    cx={organ.hotspot.x}
                    cy={organ.hotspot.y}
                    r={r + 5}
                    fill="none"
                    stroke={color}
                    strokeWidth="2.4"
                    className="hotspot-pulse"
                  />
                )}
                <circle cx={organ.hotspot.x} cy={organ.hotspot.y} r={r + 5} fill="transparent" />
                <circle
                  cx={organ.hotspot.x}
                  cy={organ.hotspot.y}
                  r={r}
                  fill={isSelected ? color : theme === 'dark' ? '#0f172a' : '#ffffff'}
                  stroke={color}
                  strokeWidth={isSelected ? 2.6 : 2.1}
                />
                {isDiscovered && !isSelected && <circle cx={organ.hotspot.x} cy={organ.hotspot.y} r="2.1" fill={color} />}
              </g>
            );
          })}
        </svg>

        {hoveredOrgan && (
          <div className="map-tooltip">
            <span
              className="color-dot"
              style={{
                background:
                  theme === 'dark'
                    ? SYSTEM_MAP[hoveredOrgan.systemId].color
                    : SYSTEM_MAP[hoveredOrgan.systemId].colorLight
              }}
            />
            <strong>{hoveredOrgan.name}</strong>
            <span>{level === 'grundschule' ? hoveredOrgan.everydayName : hoveredOrgan.latinName}</span>
          </div>
        )}
      </div>

      {/* 8-Layer Bar */}
      <div className="layer-bar" role="group" aria-label="Anatomische Schichten">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: 4 }}>
          <Layers size={14} /> Schichten:
        </span>
        {LAYER_META.map((layer) => {
          const isOn = activeLayers[layer.key];
          return (
            <button
              key={layer.key}
              type="button"
              className={`layer-chip ${isOn ? 'on' : ''}`}
              onClick={() => onToggleLayer(layer.key)}
            >
              <span
                className="color-dot"
                style={{ background: isOn ? layer.color : 'var(--text-muted)', opacity: isOn ? 1 : 0.4 }}
              />
              {layer.label}
              {isOn && <Check size={12} style={{ opacity: 0.7 }} />}
            </button>
          );
        })}
      </div>
    </section>
  );
};
