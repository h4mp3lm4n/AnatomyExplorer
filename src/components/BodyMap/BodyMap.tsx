import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';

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
  | 'muscles'
  | 'skeleton'
  | 'organs'
  | 'vessels'
  | 'nerves'
  | 'lymph';

const ATLAS_2D_LAYERS: { key: Atlas2DLayer; label: string }[] = [
  { key: 'organs', label: 'Innere Organe' },
  { key: 'skin', label: 'Oberfläche (Haut)' },
  { key: 'muscles', label: 'Muskulatur' },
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

/** Smooth zoom & anchor per region in % of plate (3:4 portrait) */
const REGION_CAMERA: Record<BodyRegion, { scale: number; tx: number; ty: number }> = {
  ganzkoerper: { scale: 1, tx: 0, ty: 0 },
  'kopf-hals': { scale: 3.1, tx: 0, ty: 38 },
  brustkorb: { scale: 2.35, tx: 0, ty: 19 },
  'bauch-becken': { scale: 2.25, tx: 0, ty: 2 },
  'arme-haende': { scale: 1.85, tx: 0, ty: 6 },
  'beine-fuesse': { scale: 1.9, tx: 0, ty: -24 }
};

function layerForOrgan(organ: OrganData): Atlas2DLayer {
  if (organ.id === 'haut') return 'skin';
  if (organ.id === 'ohr') return 'skin';
  if (organ.systemId === 'bewegungsapparat') {
    return organ.id === 'skelettmuskulatur' ? 'muscles' : 'skeleton';
  }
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
    case 'muscles':
      return sex === 'female' ? 'body-muscles-female.jpg' : 'body-muscles-male.jpg';
    case 'skeleton':
      return 'skeleton.jpg';
    case 'organs':
      return sex === 'female' ? 'body-organs-female.jpg' : 'body-organs-male.jpg';
    case 'vessels':
      return 'body-vessels.jpg';
    case 'nerves':
      return 'body-nerves.jpg';
    case 'lymph':
      return 'body-lymph.jpg';
  }
}

/**
 * Pinpoint (x%, y%) organ coordinates calibrated on the 1200×1600 (3:4) warm-ivory whole-body plates.
 * (Skeleton plate uses our Thieme/Sobotta skeleton.jpg bounds.)
 */
const BODY_HOTSPOTS_DEFAULT: Record<string, [number, number]> = {
  // Head & Neck
  grosshirn: [50, 9.5],
  kleinhirn: [51.5, 12.2],
  hirnstamm: [50, 13.8],
  'hypothalamus-hypophyse': [50, 11.4],
  auge: [48.2, 11.2],
  ohr: [54.6, 11.7],
  nase: [50, 12.6],
  zunge: [50, 14.3],
  mundhoehle: [48.5, 14.7],
  rachen: [50, 16.0],
  kehlkopf: [50, 17.6],
  schilddruese: [50, 19.2],
  // Thorax
  luftroehre: [50, 21.8],
  thymus: [50, 23.4],
  'immunsystem-abwehr': [53.2, 23.8],
  lymphknoten: [45.2, 22.8],
  speiseroehre: [50, 25.0],
  lunge: [45.2, 27.6],
  herz: [51.6, 29.0],
  zwerchfell: [50, 33.8],
  rueckenmark: [50, 31.0],
  // Abdomen & Pelvis
  leber: [46.2, 36.2],
  magen: [53.2, 37.6],
  milz: [55.8, 37.2],
  gallenblase: [47.0, 38.8],
  bauchspeicheldruese: [51.0, 39.8],
  nebennieren: [46.4, 40.2],
  nieren: [54.2, 41.2],
  duenndarm: [50, 44.2],
  dickdarm: [45.4, 44.8],
  harnleiter: [47.8, 46.8],
  harnblase: [50, 51.2],
  'fortpflanzung-w': [50, 52.0],
  'fortpflanzung-m': [50, 54.4],
  // Musculoskeletal & Vessels / Nerves / Skin
  schaedel: [50, 9.8],
  wirbelsaeule: [50, 33.5],
  brustkorb: [54.0, 26.8],
  becken: [50, 49.2],
  'arme-haende': [32.6, 36.5],
  'beine-fuesse': [54.2, 71.0],
  gelenke: [45.5, 73.2],
  knochenmark: [45.4, 62.5],
  skelettmuskulatur: [37.0, 31.0],
  arterien: [47.6, 37.8],
  venen: [45.6, 65.5],
  kapillaren: [28.6, 51.8],
  'periphere-nerven': [33.0, 41.2],
  haut: [64.0, 40.5]
};

/** Exact pins adjusted for Thieme/Sobotta `public/plates/skeleton.jpg` */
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

  // Auto-switch 2D textbook layer when the user selects a new organ from another layer
  useEffect(() => {
    if (selectedOrganId === lastAutoOrganRef.current) return;
    lastAutoOrganRef.current = selectedOrganId;
    const nextLayer = layerForOrgan(selectedOrgan);
    setPlateLayer(nextLayer);
  }, [selectedOrganId, selectedOrgan]);

  // Reset manual pan when region changes
  useEffect(() => {
    setPan({ x: 0, y: 0 });
    setUserZoom(1);
  }, [activeRegion]);

  const baseCam = REGION_CAMERA[activeRegion];
  const effectiveScale = Math.min(4.5, Math.max(1, baseCam.scale * userZoom));
  const translateX = baseCam.tx;
  const translateY = baseCam.ty;

  const plateFile = getPlateFilename(plateLayer, sex);
  const plateSrc = `${import.meta.env.BASE_URL}plates/${plateFile}`;

  // Filter pins relevant to current 2D layer (always include selected organ!)
  const visibleOrgans = useMemo(() => {
    return organs.filter((organ) => {
      if (organ.sexSpecific && organ.sexSpecific !== sex && organ.id !== selectedOrganId) return false;
      if (organ.id === selectedOrganId) return true;
      if (activeRegion !== 'ganzkoerper' && organ.region !== activeRegion) return false;
      const preferred = layerForOrgan(organ);
      if (plateLayer === 'organs') return preferred === 'organs';
      if (plateLayer === 'skin') return organ.id === 'haut' || organ.id === 'ohr' || organ.id === 'auge' || organ.id === 'nase' || organ.id === 'mundhoehle';
      if (plateLayer === 'muscles') return organ.id === 'skelettmuskulatur' || organ.id === 'zwerchfell' || organ.id === 'zunge' || organ.id === 'arme-haende' || organ.id === 'beine-fuesse';
      if (plateLayer === 'skeleton') return preferred === 'skeleton' || organ.id === 'knochenmark';
      if (plateLayer === 'vessels') return organ.systemId === 'herz-kreislauf';
      if (plateLayer === 'nerves') return organ.systemId === 'nervensystem' || organ.id === 'auge' || organ.id === 'ohr';
      if (plateLayer === 'lymph') return organ.systemId === 'immun-lymph' || organ.systemId === 'endokrin';
      return preferred === plateLayer;
    });
  }, [organs, plateLayer, activeRegion, selectedOrganId, sex]);

  const getPinPos = (organ: OrganData): [number, number] => {
    if (plateLayer === 'skeleton' && SKELETON_HOTSPOTS[organ.id]) {
      return SKELETON_HOTSPOTS[organ.id];
    }
    return BODY_HOTSPOTS_DEFAULT[organ.id] ?? [50, 50];
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    <section className="map-stage" aria-label="Interaktive 2D-Ganzkörper-Tafel">
      {/* Compact Single-Row Toolbar */}
      <div className="stage-compact-bar">
        <div className="stage-compact-group">
          <select
            className="stage-select"
            value={plateLayer}
            onChange={(e) => setPlateLayer(e.target.value as Atlas2DLayer)}
            aria-label="2D-Ansicht wählen"
          >
            {ATLAS_2D_LAYERS.map((l) => (
              <option key={l.key} value={l.key}>
                {l.label}
              </option>
            ))}
          </select>

          <select
            className="stage-select"
            value={activeRegion}
            onChange={(e) => onRegionChange(e.target.value as BodyRegion)}
            aria-label="Körperregion wählen"
          >
            {REGION_KEYS.map((rk) => (
              <option key={rk} value={rk}>
                {REGION_META[rk].name}
              </option>
            ))}
          </select>
        </div>

        <div className="stage-compact-group">
          <button
            type="button"
            className={`pill-btn ${showPins ? 'active' : ''}`}
            onClick={() => setShowPins((s) => !s)}
            title={showPins ? 'Markierungen ausblenden' : 'Markierungen einblenden'}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            {showPins ? <Eye size={13} /> : <EyeOff size={13} />}
            Pins
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Herauszoomen"
            onClick={() => {
              const next = Math.max(1, Number((userZoom - 0.35).toFixed(2)));
              setUserZoom(next);
              if (next === 1) setPan({ x: 0, y: 0 });
            }}
          >
            <ZoomOut size={14} />
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Hineinzoomen"
            onClick={() => setUserZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
          >
            <ZoomIn size={14} />
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Ansicht zurücksetzen"
            onClick={() => {
              onRegionChange('ganzkoerper');
              setUserZoom(1);
              setPan({ x: 0, y: 0 });
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* High-Resolution Whole-Body 2D Textbook Plate Viewport */}
      <div
        className="body2d-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ cursor: effectiveScale > 1.01 ? 'grab' : 'default' }}
      >
        <div
          className="body2d-plate-wrap"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${effectiveScale}) translate(${translateX}%, ${translateY}%)`,
            transition: dragRef.current.active ? 'none' : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          <img
            src={plateSrc}
            alt={`Anatomische 2D-Tafel: ${ATLAS_2D_LAYERS.find((l) => l.key === plateLayer)?.label ?? ''} (${sex === 'female' ? 'Frau' : 'Mann'})`}
            draggable={false}
          />

          {/* Interactive Organ Hotspot Pins */}
          {showPins &&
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
