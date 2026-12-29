import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Camera, Eye, EyeOff, Layers, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';
import { useExactImageFit } from '../AnatomyPlates/InteractiveAtlasPlate';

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

export type Atlas2DLayer =
  | 'skin'
  | 'musclesOuter'
  | 'musclesDeep'
  | 'skeleton'
  | 'organs'
  | 'vessels'
  | 'nerves'
  | 'lymph';

const ATLAS_2D_LAYERS: { key: Atlas2DLayer; label: string }[] = [
  { key: 'organs', label: 'Innere Organe' },
  { key: 'skin', label: 'Oberfläche (Haut)' },
  { key: 'musclesOuter', label: 'Äußere Muskulatur' },
  { key: 'musclesDeep', label: 'Tiefe Muskulatur' },
  { key: 'skeleton', label: 'Skelett' },
  { key: 'vessels', label: 'Blutkreislauf' },
  { key: 'nerves', label: 'Nervensystem' },
  { key: 'lymph', label: 'Lymph & Hormone' }
];

const REGION_KEYS: BodyRegion[] = [
  'ganzkoerper',
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

/** Smooth zoom & anchor per region in % of exact image rectangle */
const REGION_CAMERA: Record<BodyRegion, { scale: number; tx: number; ty: number }> = {
  ganzkoerper: { scale: 1, tx: 0, ty: 0 },
  'kopf-hals': { scale: 3.1, tx: 0, ty: 38 },
  brustkorb: { scale: 2.35, tx: 0, ty: 19 },
  'bauch-becken': { scale: 2.25, tx: 0, ty: 2 },
  'arme-haende': { scale: 1.85, tx: 0, ty: 6 },
  'beine-fuesse': { scale: 1.9, tx: 0, ty: -24 }
};

function layerForOrgan(organ: OrganData): Atlas2DLayer {
  if (organ.id === 'haut' || organ.id === 'ohr') return 'skin';
  if (organ.systemId === 'bewegungsapparat') {
    return organ.id === 'skelettmuskulatur' ? 'musclesOuter' : 'skeleton';
  }
  if (organ.id === 'zwerchfell') return 'musclesDeep';
  if (organ.systemId === 'herz-kreislauf') {
    return organ.id === 'herz' ? 'organs' : 'vessels';
  }
  if (organ.systemId === 'nervensystem') {
    return organ.id === 'grosshirn' || organ.id === 'kleinhirn' || organ.id === 'hirnstamm' ? 'organs' : 'nerves';
  }
  if (organ.systemId === 'immun-lymph' || organ.systemId === 'endokrin') {
    return 'lymph';
  }
  return 'organs';
}

function getPlateFilename(layer: Atlas2DLayer, sex: BiologicalSex): string {
  switch (layer) {
    case 'skin':
      return sex === 'female' ? 'body-skin-female.jpg' : 'body-skin-male.jpg';
    case 'musclesOuter':
      return 'body-muscles-outer.jpg';
    case 'musclesDeep':
      return 'body-muscles-deep.jpg';
    case 'skeleton':
      return 'skeleton.jpg';
    case 'organs':
      return 'body-organs.jpg';
    case 'vessels':
      return 'body-vessels.jpg';
    case 'nerves':
      return 'body-nerves.jpg';
    case 'lymph':
      return 'body-lymph.jpg';
  }
}

/**
 * Fallback/default natural image coordinates (0..100%) on portrait 3:4 plates.
 * Overridden per-plate below once Thieme/Sobotta plates are visually verified!
 */
const BODY_HOTSPOTS_DEFAULT: Record<string, [number, number]> = {
  // Head & Neck
  grosshirn: [50, 10.5],
  kleinhirn: [52, 13.0],
  hirnstamm: [50, 14.5],
  'hypothalamus-hypophyse': [50, 12.0],
  auge: [47.2, 13.5],
  ohr: [55.2, 14.2],
  nase: [50, 14.8],
  zunge: [50, 16.5],
  mundhoehle: [48.5, 16.8],
  rachen: [50, 18.0],
  kehlkopf: [50, 19.6],
  schilddruese: [50, 20.6],
  // Thorax
  luftroehre: [50, 22.8],
  thymus: [50, 24.4],
  'immunsystem-abwehr': [53.2, 24.8],
  lymphknoten: [45.2, 23.6],
  speiseroehre: [50, 25.8],
  lunge: [44.8, 28.2],
  herz: [51.8, 29.8],
  zwerchfell: [50, 34.0],
  rueckenmark: [50, 31.5],
  // Abdomen & Pelvis
  leber: [46.0, 36.6],
  magen: [53.4, 37.8],
  milz: [56.0, 37.5],
  gallenblase: [46.8, 39.2],
  bauchspeicheldruese: [51.0, 40.0],
  nebennieren: [46.4, 40.6],
  nieren: [54.4, 41.4],
  duenndarm: [50, 44.5],
  dickdarm: [45.0, 45.0],
  harnleiter: [47.8, 47.0],
  harnblase: [50, 51.0],
  'fortpflanzung-w': [50, 51.8],
  'fortpflanzung-m': [50, 53.5],
  // Musculoskeletal & Vessels / Nerves / Skin
  schaedel: [50, 11.8],
  wirbelsaeule: [50, 33.8],
  brustkorb: [54.2, 26.8],
  becken: [50, 48.2],
  'arme-haende': [32.2, 35.8],
  'beine-fuesse': [55.2, 69.0],
  gelenke: [44.8, 72.5],
  knochenmark: [44.5, 62.5],
  skelettmuskulatur: [37.0, 31.0],
  arterien: [47.6, 37.8],
  venen: [45.6, 65.5],
  kapillaren: [27.5, 51.8],
  'periphere-nerven': [33.0, 41.2],
  haut: [61.5, 39.5]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/skeleton.jpg` */
const SKELETON_HOTSPOTS: Record<string, [number, number]> = {
  schaedel: [50, 11.8],
  wirbelsaeule: [50, 34.0],
  brustkorb: [46.5, 25.5],
  'arme-haende': [32.5, 34.0],
  becken: [50, 47.8],
  'beine-fuesse': [44.2, 63.0],
  gelenke: [45.0, 73.0],
  knochenmark: [55.8, 62.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-skin-male.jpg` */
const SKIN_MALE_HOTSPOTS: Record<string, [number, number]> = {
  haut: [58.0, 37.0],
  auge: [47.8, 13.5],
  ohr: [55.6, 14.3],
  nase: [50.0, 14.8],
  mundhoehle: [50.0, 16.9],
  'arme-haende': [27.5, 48.0],
  'beine-fuesse': [43.5, 66.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-skin-female.jpg` */
const SKIN_FEMALE_HOTSPOTS: Record<string, [number, number]> = {
  haut: [58.0, 37.5],
  auge: [47.5, 11.8],
  ohr: [55.2, 13.0],
  nase: [50.0, 13.4],
  mundhoehle: [50.0, 15.8],
  'arme-haende': [27.5, 49.0],
  'beine-fuesse': [43.2, 67.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-muscles-outer.jpg` */
const MUSCLES_OUTER_HOTSPOTS: Record<string, [number, number]> = {
  skelettmuskulatur: [43.0, 29.0],
  zunge: [50.0, 16.2],
  zwerchfell: [50.0, 33.8],
  'arme-haende': [32.0, 36.0],
  'beine-fuesse': [44.2, 62.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-muscles-deep.jpg` */
const MUSCLES_DEEP_HOTSPOTS: Record<string, [number, number]> = {
  zwerchfell: [50.0, 33.5],
  brustkorb: [43.0, 27.0],
  becken: [46.2, 41.5],
  skelettmuskulatur: [37.5, 29.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-organs.jpg` */
const ORGANS_HOTSPOTS: Record<string, [number, number]> = {
  grosshirn: [50.0, 10.6],
  kleinhirn: [51.5, 13.5],
  hirnstamm: [50.0, 14.5],
  auge: [47.4, 13.2],
  ohr: [55.2, 13.6],
  nase: [50.0, 14.6],
  mundhoehle: [50.0, 16.5],
  zunge: [49.5, 16.0],
  rachen: [50.0, 18.0],
  kehlkopf: [50.0, 19.6],
  luftroehre: [50.0, 22.0],
  speiseroehre: [50.0, 24.4],
  lunge: [44.2, 28.0],
  herz: [51.6, 28.8],
  zwerchfell: [45.0, 32.8],
  leber: [44.6, 35.6],
  gallenblase: [45.0, 38.4],
  magen: [53.4, 36.8],
  milz: [58.0, 36.4],
  bauchspeicheldruese: [52.2, 39.6],
  nieren: [43.8, 39.8],
  dickdarm: [44.0, 44.2],
  duenndarm: [50.0, 46.8],
  harnleiter: [53.5, 48.0],
  harnblase: [50.0, 52.6],
  'fortpflanzung-w': [50.0, 53.5],
  'fortpflanzung-m': [50.0, 55.2]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-vessels.jpg` */
const VESSELS_HOTSPOTS: Record<string, [number, number]> = {
  herz: [51.0, 26.8],
  arterien: [49.5, 39.0],
  venen: [45.6, 35.8],
  kapillaren: [27.2, 51.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-nerves.jpg` */
const NERVES_HOTSPOTS: Record<string, [number, number]> = {
  grosshirn: [50.0, 10.5],
  rueckenmark: [50.0, 31.0],
  'periphere-nerven': [33.2, 39.5],
  auge: [47.8, 12.6],
  ohr: [55.4, 13.0]
};

/** Exact verified pins for Thieme/Sobotta `public/plates/body-lymph.jpg` */
const LYMPH_HOTSPOTS: Record<string, [number, number]> = {
  'hypothalamus-hypophyse': [50.0, 11.5],
  schilddruese: [50.0, 20.6],
  thymus: [50.0, 26.6],
  'immunsystem-abwehr': [44.2, 24.5],
  lymphknoten: [39.2, 27.0],
  milz: [58.0, 34.8],
  nebennieren: [45.5, 37.5]
};

export const BodyMap: React.FC<BodyMapProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan,
  level,
  theme,
  sex,
  activeRegion,
  onRegionChange,
  discoveredIds
}) => {
  const [plateLayer, setPlateLayer] = useState<Atlas2DLayer>('organs');
  const [userZoom, setUserZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showPins, setShowPins] = useState<boolean>(true);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);
  const [openMenu, setOpenMenu] = useState<'none' | 'camera' | 'layers'>('none');
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [fallbackSrc, setFallbackSrc] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0
  });
  const lastAutoOrganRef = useRef<string>(selectedOrganId);

  const selectedOrgan = useMemo(
    () => organs.find((o) => o.id === selectedOrganId) ?? organs[0],
    [organs, selectedOrganId]
  );

  useEffect(() => {
    if (selectedOrganId === lastAutoOrganRef.current) return;
    lastAutoOrganRef.current = selectedOrganId;
    setPlateLayer(layerForOrgan(selectedOrgan));
  }, [selectedOrganId, selectedOrgan]);

  useEffect(() => {
    setPan({ x: 0, y: 0 });
    setUserZoom(1);
  }, [activeRegion]);

  // Reset fallback whenever layer or sex changes
  const plateFile = getPlateFilename(plateLayer, sex);
  useEffect(() => {
    setFallbackSrc(null);
  }, [plateFile]);

  const plateSrc = fallbackSrc ?? `${import.meta.env.BASE_URL}plates/${plateFile}`;
  const fit = useExactImageFit(stageRef, naturalSize);

  const baseCam = REGION_CAMERA[activeRegion];
  const effectiveScale = Math.min(4.5, Math.max(1, baseCam.scale * userZoom));

  const visibleOrgans = useMemo(() => {
    return organs.filter((organ) => {
      if (organ.sexSpecific && organ.sexSpecific !== sex && organ.id !== selectedOrganId) return false;
      if (organ.id === selectedOrganId) return true;
      if (activeRegion !== 'ganzkoerper' && organ.region !== activeRegion) return false;
      const preferred = layerForOrgan(organ);
      if (plateLayer === 'organs') return preferred === 'organs';
      if (plateLayer === 'skin') return organ.id === 'haut' || organ.id === 'ohr' || organ.id === 'auge' || organ.id === 'nase' || organ.id === 'mundhoehle';
      if (plateLayer === 'musclesOuter') return organ.id === 'skelettmuskulatur' || organ.id === 'zunge' || organ.id === 'arme-haende' || organ.id === 'beine-fuesse';
      if (plateLayer === 'musclesDeep') return organ.id === 'zwerchfell' || organ.id === 'skelettmuskulatur' || organ.id === 'becken' || organ.id === 'brustkorb';
      if (plateLayer === 'skeleton') return preferred === 'skeleton' || organ.id === 'knochenmark';
      if (plateLayer === 'vessels') return organ.systemId === 'herz-kreislauf';
      if (plateLayer === 'nerves') return organ.systemId === 'nervensystem' || organ.id === 'auge' || organ.id === 'ohr';
      if (plateLayer === 'lymph') return organ.systemId === 'immun-lymph' || organ.systemId === 'endokrin';
      return preferred === plateLayer;
    });
  }, [organs, plateLayer, activeRegion, selectedOrganId, sex]);

  const getPinPos = (organ: OrganData): [number, number] => {
    if (plateLayer === 'organs' && ORGANS_HOTSPOTS[organ.id]) return ORGANS_HOTSPOTS[organ.id];
    if (plateLayer === 'skeleton' && SKELETON_HOTSPOTS[organ.id]) return SKELETON_HOTSPOTS[organ.id];
    if (plateLayer === 'skin') {
      if (sex === 'female' && SKIN_FEMALE_HOTSPOTS[organ.id]) return SKIN_FEMALE_HOTSPOTS[organ.id];
      if (sex === 'male' && SKIN_MALE_HOTSPOTS[organ.id]) return SKIN_MALE_HOTSPOTS[organ.id];
    }
    if (plateLayer === 'musclesOuter' && MUSCLES_OUTER_HOTSPOTS[organ.id]) return MUSCLES_OUTER_HOTSPOTS[organ.id];
    if (plateLayer === 'musclesDeep' && MUSCLES_DEEP_HOTSPOTS[organ.id]) return MUSCLES_DEEP_HOTSPOTS[organ.id];
    if (plateLayer === 'vessels' && VESSELS_HOTSPOTS[organ.id]) return VESSELS_HOTSPOTS[organ.id];
    if (plateLayer === 'nerves' && NERVES_HOTSPOTS[organ.id]) return NERVES_HOTSPOTS[organ.id];
    if (plateLayer === 'lymph' && LYMPH_HOTSPOTS[organ.id]) return LYMPH_HOTSPOTS[organ.id];
    return BODY_HOTSPOTS_DEFAULT[organ.id] ?? [50, 50];
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setOpenMenu('none');
    if (effectiveScale <= 1.01) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const limit = 260 * (effectiveScale - 1);
    setPan({
      x: Math.max(-limit, Math.min(limit, dragRef.current.origX + dx)),
      y: Math.max(-limit, Math.min(limit, dragRef.current.origY + dy))
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section className="map-stage" aria-label="Interaktive 2D-Ganzkörper-Tafel" style={{ position: 'relative' }}>
      {/* Floating Glass Overlay Controls directly inside 2D viewport */}
      <div className="canvas-overlay-top">
        <div className="canvas-overlay-cluster">
          <button
            type="button"
            className={`canvas-icon-btn ${openMenu === 'camera' ? 'active' : ''}`}
            onClick={() => setOpenMenu((m) => (m === 'camera' ? 'none' : 'camera'))}
            title="Region & Zoom"
            aria-label="Region & Zoom"
          >
            <Camera size={15} />
            <span>{REGION_META[activeRegion].name}</span>
          </button>
          <button
            type="button"
            className={`canvas-icon-btn icon-square ${showPins ? 'active' : ''}`}
            onClick={() => setShowPins((s) => !s)}
            title={showPins ? 'Markierungen ausblenden' : 'Markierungen einblenden'}
            aria-label="Pins umschalten"
          >
            {showPins ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
        </div>

        <div className="canvas-overlay-cluster">
          <button
            type="button"
            className={`canvas-icon-btn ${openMenu === 'layers' ? 'active' : ''}`}
            onClick={() => setOpenMenu((m) => (m === 'layers' ? 'none' : 'layers'))}
            title="2D-Schicht wählen"
            aria-label="2D-Schicht wählen"
          >
            <Layers size={15} />
            <span>{ATLAS_2D_LAYERS.find((l) => l.key === plateLayer)?.label ?? 'Schicht'}</span>
          </button>
        </div>
      </div>

      {/* Camera / Region Popover */}
      {openMenu === 'camera' && (
        <div className="canvas-popover left" role="dialog" aria-label="2D-Ansicht & Zoom">
          <div className="stage-popover-section">
            <div className="stage-popover-title">Region</div>
            <div className="stage-popover-grid">
              {REGION_KEYS.map((rk) => (
                <button
                  key={rk}
                  type="button"
                  className={`layer-chip ${activeRegion === rk ? 'on' : ''}`}
                  onClick={() => {
                    onRegionChange(rk);
                    setOpenMenu('none');
                  }}
                >
                  {REGION_META[rk].name}
                </button>
              ))}
            </div>
          </div>
          <div className="stage-popover-section">
            <div className="stage-popover-title">Zoom ({Math.round(effectiveScale * 100)}%)</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="sim-btn"
                type="button"
                onClick={() => {
                  const next = Math.max(1, Number((userZoom - 0.35).toFixed(2)));
                  setUserZoom(next);
                  if (next === 1) setPan({ x: 0, y: 0 });
                }}
              >
                <ZoomOut size={14} /> −
              </button>
              <button
                className="sim-btn"
                type="button"
                onClick={() => setUserZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
              >
                <ZoomIn size={14} /> +
              </button>
              <button
                className="sim-btn"
                type="button"
                onClick={() => {
                  onRegionChange('ganzkoerper');
                  setUserZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2D Layer Selector Popover */}
      {openMenu === 'layers' && (
        <div className="canvas-popover" role="dialog" aria-label="2D-Tafelschichten">
          <div className="stage-popover-section">
            <div className="stage-popover-title">2D-Ansicht wählen ({sex === 'female' ? 'Frau' : 'Mann'})</div>
            <div className="stage-popover-grid">
              {ATLAS_2D_LAYERS.map((l) => (
                <button
                  key={l.key}
                  type="button"
                  className={`layer-chip ${plateLayer === l.key ? 'on' : ''}`}
                  onClick={() => {
                    setPlateLayer(l.key);
                    setOpenMenu('none');
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Exact Natural-Aspect-Ratio 2D Whole-Body Viewport (0.0px Pin Drift on ALL Devices!) */}
      <div
        ref={stageRef}
        className="body2d-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ cursor: effectiveScale > 1.01 ? 'grab' : 'default' }}
      >
        <div
          className="plate-stage-exact"
          style={{
            position: 'relative',
            width: fit ? `${fit.w}px` : '100%',
            height: fit ? `${fit.h}px` : '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            background: '#f7f5f0',
            borderRadius: '10px',
            boxShadow: 'var(--shadow-md)',
            overflow: 'hidden',
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${effectiveScale}) translate(${baseCam.tx}%, ${baseCam.ty}%)`,
            transformOrigin: 'center center',
            transition: dragRef.current.active ? 'none' : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            flexShrink: 0
          }}
        >
          <img
            src={plateSrc}
            alt={`Anatomische 2D-Tafel: ${ATLAS_2D_LAYERS.find((l) => l.key === plateLayer)?.label ?? ''} (${sex === 'female' ? 'Frau' : 'Mann'})`}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
              }
            }}
            onError={() => {
              // No legacy fallback needed — all 9 Thieme/Sobotta plates live in public/plates/
            }}
            style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
          />

          {/* Interactive Device-Independent Organ Pins */}
          {showPins &&
            naturalSize &&
            visibleOrgans.map((organ) => {
              const sys = SYSTEM_MAP[organ.systemId];
              const color = theme === 'dark' ? sys.color : sys.colorLight;
              const isSelected = organ.id === selectedOrganId;
              const isDiscovered = discoveredIds.includes(organ.id);
              const [px, py] = getPinPos(organ);
              const invScale = 1 / Math.sqrt(effectiveScale);

              return (
                <button
                  key={organ.id}
                  type="button"
                  className={`body2d-hotspot ${isSelected ? 'active' : ''}`}
                  style={{
                    left: `${px}%`,
                    top: `${py}%`,
                    borderColor: isSelected ? '#ffffff' : color,
                    background: isSelected ? color : isDiscovered ? 'rgba(15, 23, 42, 0.9)' : 'rgba(15, 23, 42, 0.72)',
                    transform: `translate(-50%, -50%) scale(${isSelected ? 1.25 * invScale : invScale})`
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectOrgan(organ.id);
                  }}
                  onMouseEnter={() => setHoveredOrgan(organ)}
                  onMouseLeave={() => setHoveredOrgan(null)}
                  aria-label={`${organ.name} (${organ.latinName}) auswählen`}
                  title={`${organ.name} (${organ.latinName})`}
                />
              );
            })}
        </div>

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
    </section>
  );
};
