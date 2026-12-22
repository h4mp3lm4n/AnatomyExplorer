import React, { useMemo, useState } from 'react';
import { Check, Layers, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { LAYER_META, REGION_META, SYSTEM_MAP } from '../../data/systemsMeta';
import type { BodyRegion, KnowledgeLevel, LayerKey, OrganData, ThemeMode } from '../../types/anatomy';

interface BodyMapProps {
  organs: OrganData[];
  selectedOrganId: string;
  onSelectOrgan: (id: string) => void;
  level: KnowledgeLevel;
  theme: ThemeMode;
  activeRegion: BodyRegion;
  onRegionChange: (region: BodyRegion) => void;
  discoveredIds: string[];
  activeLayers: Record<LayerKey, boolean>;
  onToggleLayer: (key: LayerKey) => void;
}

const REGION_KEYS: BodyRegion[] = [
  'ganzkoerper',
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

function parseViewBox(vb: string): [number, number, number, number] {
  const parts = vb.split(' ').map(Number);
  return [parts[0], parts[1], parts[2], parts[3]];
}

export const BodyMap: React.FC<BodyMapProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan,
  level,
  theme,
  activeRegion,
  onRegionChange,
  discoveredIds,
  activeLayers,
  onToggleLayer
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganData | null>(null);

  const computedViewBox = useMemo(() => {
    const [bx, by, bw, bh] = parseViewBox(REGION_META[activeRegion].viewBox);
    const zw = bw / zoom;
    const zh = bh / zoom;
    const zx = bx + (bw - zw) / 2;
    const zy = by + (bh - zh) / 2;
    return `${zx.toFixed(1)} ${zy.toFixed(1)} ${zw.toFixed(1)} ${zh.toFixed(1)}`;
  }, [activeRegion, zoom]);

  const visibleOrgans = useMemo(() => {
    return organs.filter((organ) => {
      const sys = SYSTEM_MAP[organ.systemId];
      if (!activeLayers[sys.layerKey] && organ.id !== selectedOrganId) return false;
      if (activeRegion !== 'ganzkoerper' && organ.region !== activeRegion && organ.id !== selectedOrganId) {
        return false;
      }
      return true;
    });
  }, [organs, activeLayers, activeRegion, selectedOrganId]);

  const handleRegionClick = (r: BodyRegion) => {
    onRegionChange(r);
    setZoom(1);
  };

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
            className="zoom-btn"
            type="button"
            title="Hineinzoomen"
            onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.35).toFixed(2))))}
          >
            <ZoomIn size={15} />
          </button>
          <button
            className="zoom-btn"
            type="button"
            title="Herauszoomen"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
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
            }}
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="map-canvas-wrap">
        <svg
          className="body-svg"
          viewBox={computedViewBox}
          role="img"
          aria-label="Anatomisches Ganzkörpermodell von Kopf bis Fuß"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <radialGradient id="organGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={theme === 'dark' ? '#38bdf8' : '#0284c7'} stopOpacity="0.18" />
              <stop offset="100%" stopColor={theme === 'dark' ? '#38bdf8' : '#0284c7'} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="lungGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5eead4" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="liverGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#b45309" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f87171" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#b91c1c" stopOpacity="0.95" />
            </linearGradient>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle anatomical aura behind torso */}
          <ellipse cx="180" cy="310" rx="120" ry="260" fill="url(#organGlow)" />

          {/* LAYER 1: Body Silhouette & Skin */}
          {activeLayers.silhouette && (
            <g opacity="1">
              {/* Head & Neck */}
              <path
                d="M180 12 C152 12 138 34 139 60 C140 83 151 98 160 105 C163 114 162 128 159 138 L138 148 C113 158 95 170 86 196 L64 268 L48 342 L34 385 C31 395 38 403 44 397 L52 380 L47 410 C46 417 53 419 56 411 L61 389 L59 418 C59 425 66 426 68 418 L70 390 L71 414 C72 421 79 421 80 413 L79 384 L85 376 C90 368 85 352 79 343 L92 280 L114 226 L122 282 C125 316 122 355 117 390 C112 420 116 446 122 475 L128 548 L124 636 L126 694 L118 725 C115 735 123 744 138 744 C154 744 159 737 159 726 L158 692 L166 592 L173 488 C176 476 184 476 187 488 L194 592 L202 692 L201 726 C201 737 206 744 222 744 C237 744 245 735 242 725 L234 694 L236 636 L232 548 L238 475 C244 446 248 420 243 390 C238 355 235 316 238 282 L246 226 L268 280 L281 343 C275 352 270 368 275 376 L281 384 L280 413 C281 421 288 421 289 414 L290 390 L292 418 C294 426 301 425 301 418 L299 389 L304 411 C307 419 314 417 313 410 L308 380 L316 397 C322 403 329 395 326 385 L312 342 L296 268 L274 196 C265 170 247 158 222 148 L201 138 C198 128 197 114 200 105 C209 98 220 83 221 60 C222 34 208 12 180 12 Z"
                fill="var(--body-fill)"
                stroke="var(--body-stroke)"
                strokeWidth="1.6"
              />
              {/* Subtle Ears */}
              <ellipse cx="139" cy="63" rx="4.5" ry="11" fill="var(--body-fill)" stroke="var(--body-stroke)" strokeWidth="1.2" />
              <ellipse cx="221" cy="63" rx="4.5" ry="11" fill="var(--body-fill)" stroke="var(--body-stroke)" strokeWidth="1.2" />
            </g>
          )}

          {/* LAYER 2: Muscles */}
          {activeLayers.muscles && (
            <g fill="var(--muscle-fill)" stroke="var(--muscle-stroke)" strokeWidth="0.9">
              {/* Pectorals */}
              <path d="M132 178 Q158 172 178 186 Q178 214 146 218 Q128 212 132 178 Z" />
              <path d="M228 178 Q202 172 182 186 Q182 214 214 218 Q232 212 228 178 Z" />
              {/* Abs */}
              <rect x="160" y="232" width="18" height="24" rx="6" />
              <rect x="182" y="232" width="18" height="24" rx="6" />
              <rect x="160" y="260" width="18" height="24" rx="6" />
              <rect x="182" y="260" width="18" height="24" rx="6" />
              <rect x="161" y="288" width="17" height="24" rx="6" />
              <rect x="182" y="288" width="17" height="24" rx="6" />
              {/* Deltoids & Biceps */}
              <ellipse cx="107" cy="186" rx="16" ry="22" transform="rotate(14 107 186)" />
              <ellipse cx="253" cy="186" rx="16" ry="22" transform="rotate(-14 253 186)" />
              <ellipse cx="90" cy="248" rx="11" ry="30" transform="rotate(16 90 248)" />
              <ellipse cx="270" cy="248" rx="11" ry="30" transform="rotate(-16 270 248)" />
              {/* Forearms */}
              <ellipse cx="70" cy="316" rx="9" ry="28" transform="rotate(16 70 316)" />
              <ellipse cx="290" cy="316" rx="9" ry="28" transform="rotate(-16 290 316)" />
              {/* Quads */}
              <ellipse cx="148" cy="518" rx="19" ry="52" transform="rotate(3 148 518)" />
              <ellipse cx="212" cy="518" rx="19" ry="52" transform="rotate(-3 212 518)" />
              {/* Calves */}
              <ellipse cx="143" cy="638" rx="13" ry="38" />
              <ellipse cx="217" cy="638" rx="13" ry="38" />
            </g>
          )}

          {/* LAYER 3: Skeleton */}
          {activeLayers.skeleton && (
            <g fill="var(--bone-fill)" stroke="var(--bone-stroke)" strokeWidth="1" opacity="0.88">
              {/* Skull */}
              <ellipse cx="180" cy="56" rx="28" ry="34" />
              <path d="M161 76 Q180 99 199 76 L195 92 Q180 100 165 92 Z" />
              {/* Spine */}
              {[110, 124, 138, 152, 166, 180, 194, 208, 222, 236, 250, 266, 282, 298, 314, 330, 346, 362, 378].map(
                (yy, i) => (
                  <rect key={i} x="174" y={yy} width="12" height="9" rx="3" />
                )
              )}
              {/* Clavicles */}
              <path d="M174 157 Q142 149 114 162" fill="none" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M186 157 Q218 149 246 162" fill="none" strokeWidth="5.5" strokeLinecap="round" />
              {/* Sternum */}
              <path d="M174 162 L186 162 L184 226 L180 236 L176 226 Z" />
              {/* Ribcage */}
              {[176, 191, 206, 221, 236, 251, 266, 281].map((ry, idx) => {
                const spread = idx < 5 ? 42 + idx * 3 : 54 - (idx - 4) * 5;
                return (
                  <g key={idx} fill="none" strokeWidth="4.2" strokeLinecap="round">
                    <path d={`M174 ${ry} Q${180 - spread} ${ry - 2} ${180 - spread * 0.72} ${ry + 16}`} />
                    <path d={`M186 ${ry} Q${180 + spread} ${ry - 2} ${180 + spread * 0.72} ${ry + 16}`} />
                  </g>
                );
              })}
              {/* Pelvis */}
              <path d="M132 394 Q158 378 180 398 Q202 378 228 394 Q236 428 214 446 Q192 454 180 434 Q168 454 146 446 Q124 428 132 394 Z" />
              <ellipse cx="155" cy="422" rx="10" ry="12" fill="var(--bg-panel)" stroke="var(--bone-stroke)" />
              <ellipse cx="205" cy="422" rx="10" ry="12" fill="var(--bg-panel)" stroke="var(--bone-stroke)" />
              {/* Arms */}
              <line x1="108" y1="170" x2="86" y2="274" strokeWidth="7.5" strokeLinecap="round" />
              <line x1="84" y1="278" x2="62" y2="365" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="88" y1="280" x2="72" y2="366" strokeWidth="4" strokeLinecap="round" />
              <line x1="252" y1="170" x2="274" y2="274" strokeWidth="7.5" strokeLinecap="round" />
              <line x1="276" y1="278" x2="298" y2="365" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="272" y1="280" x2="288" y2="366" strokeWidth="4" strokeLinecap="round" />
              {/* Femurs */}
              <line x1="146" y1="436" x2="152" y2="556" strokeWidth="11" strokeLinecap="round" />
              <line x1="214" y1="436" x2="208" y2="556" strokeWidth="11" strokeLinecap="round" />
              {/* Patellas */}
              <circle cx="152" cy="564" r="7" />
              <circle cx="208" cy="564" r="7" />
              {/* Tibia & Fibula */}
              <line x1="150" y1="574" x2="144" y2="698" strokeWidth="8.5" strokeLinecap="round" />
              <line x1="140" y1="582" x2="136" y2="694" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="210" y1="574" x2="216" y2="698" strokeWidth="8.5" strokeLinecap="round" />
              <line x1="220" y1="582" x2="224" y2="694" strokeWidth="3.2" strokeLinecap="round" />
              {/* Feet */}
              <path d="M132 706 L156 706 L152 732 L124 732 Z" />
              <path d="M204 706 L228 706 L236 732 L208 732 Z" />
            </g>
          )}

          {/* LAYER 4: Circulatory Vessels */}
          {activeLayers.vessels && (
            <g fill="none" strokeLinecap="round" opacity="0.88">
              {/* Arteries (Red) */}
              <g stroke="#ef4444" strokeWidth="2.8">
                <path d="M180 202 Q180 180 173 178 Q166 184 173 206 L173 398" />
                <path d="M173 182 L166 72" strokeWidth="2" />
                <path d="M173 182 L114 190 L86 286 L64 388" strokeWidth="1.9" />
                <path d="M173 182 L246 190 L274 286 L296 388" strokeWidth="1.9" />
                <path d="M173 398 L152 448 L154 570 L146 710" strokeWidth="2.1" />
                <path d="M173 398 L206 448 L204 570 L214 710" strokeWidth="2.1" />
              </g>
              {/* Veins (Blue) */}
              <g stroke="#3b82f6" strokeWidth="2.5">
                <path d="M186 206 L186 402" />
                <path d="M186 182 L194 74" strokeWidth="1.8" />
                <path d="M186 182 L106 200 L80 294 L59 384" strokeWidth="1.6" />
                <path d="M186 182 L254 200 L280 294 L301 384" strokeWidth="1.6" />
                <path d="M186 402 L144 452 L146 572 L139 710" strokeWidth="1.9" />
                <path d="M186 402 L214 452 L212 572 L222 710" strokeWidth="1.9" />
              </g>
            </g>
          )}

          {/* LAYER 5: Internal Organs */}
          {activeLayers.organs && (
            <g>
              {/* Brain */}
              <path
                d="M153 48 C153 28 172 22 180 28 C188 22 207 28 207 48 C207 62 197 70 180 68 C163 70 153 62 153 48 Z"
                fill="#f472b6"
                fillOpacity="0.62"
                stroke="#ec4899"
                strokeWidth="1.2"
              />
              {/* Trachea */}
              <rect x="175" y="138" width="10" height="44" rx="4" fill="#99f6e4" fillOpacity="0.7" stroke="#0d9488" strokeWidth="1" />
              {/* Lungs */}
              <path
                d="M172 174 C150 176 136 202 136 236 C136 254 152 258 170 250 Z"
                fill="url(#lungGrad)"
                stroke="#14b8a6"
                strokeWidth="1.2"
              />
              <path
                d="M188 174 C210 176 224 202 224 236 C224 254 208 258 190 250 Z"
                fill="url(#lungGrad)"
                stroke="#14b8a6"
                strokeWidth="1.2"
              />
              {/* Heart */}
              <path
                d="M180 206 C173 196 164 205 170 219 C176 231 186 240 194 242 C202 238 206 222 199 209 C194 201 184 199 180 206 Z"
                fill="url(#heartGrad)"
                stroke="#fca5a5"
                strokeWidth="1.1"
              />
              {/* Diaphragm */}
              <path
                d="M135 262 Q158 248 180 260 Q202 248 225 262"
                fill="none"
                stroke="#fb7185"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Esophagus */}
              <line x1="180" y1="120" x2="184" y2="284" stroke="#fdba74" strokeWidth="4" strokeOpacity="0.7" />
              {/* Liver */}
              <path
                d="M138 272 Q165 266 184 276 Q180 296 146 310 Q135 294 138 272 Z"
                fill="url(#liverGrad)"
                stroke="#d97706"
                strokeWidth="1.1"
              />
              {/* Gallbladder */}
              <ellipse cx="161" cy="312" rx="5" ry="7.5" fill="#84cc16" fillOpacity="0.88" stroke="#4d7c0f" strokeWidth="0.9" />
              {/* Stomach */}
              <path
                d="M182 280 C206 276 218 294 210 314 C202 326 182 324 176 310 C188 308 190 292 182 280 Z"
                fill="#fb923c"
                fillOpacity="0.78"
                stroke="#ea580c"
                strokeWidth="1.2"
              />
              {/* Spleen */}
              <ellipse cx="216" cy="296" rx="7" ry="12" fill="#9333ea" fillOpacity="0.65" stroke="#c084fc" strokeWidth="1" />
              {/* Pancreas */}
              <path
                d="M168 320 Q188 313 206 319 Q204 328 186 327 Q168 329 168 320 Z"
                fill="#fde047"
                fillOpacity="0.72"
                stroke="#ca8a04"
                strokeWidth="0.9"
              />
              {/* Kidneys */}
              <ellipse cx="156" cy="332" rx="9" ry="14" fill="#3b82f6" fillOpacity="0.65" stroke="#60a5fa" strokeWidth="1" />
              <ellipse cx="204" cy="328" rx="9" ry="14" fill="#3b82f6" fillOpacity="0.65" stroke="#60a5fa" strokeWidth="1" />
              {/* Large Intestine Frame */}
              <path
                d="M148 394 L148 346 Q148 334 162 336 Q180 340 198 336 Q212 334 212 346 L212 386 Q212 396 196 398 L180 412"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.62"
              />
              {/* Small Intestine coils */}
              <path
                d="M159 350 Q180 345 201 350 Q180 360 159 364 Q180 374 201 372 Q180 384 159 384 Q180 394 198 389"
                fill="none"
                stroke="#fdba74"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeOpacity="0.78"
              />
              {/* Ureters & Bladder */}
              <path d="M156 346 Q162 390 172 418" fill="none" stroke="#93c5fd" strokeWidth="2" />
              <path d="M204 342 Q198 388 188 418" fill="none" stroke="#93c5fd" strokeWidth="2" />
              <ellipse cx="180" cy="422" rx="13" ry="10" fill="#60a5fa" fillOpacity="0.75" stroke="#2563eb" strokeWidth="1.2" />
            </g>
          )}

          {/* LAYER 6: Nervous System */}
          {activeLayers.nerves && (
            <g fill="none" stroke="#facc15" strokeLinecap="round" opacity="0.82">
              <line x1="180" y1="68" x2="180" y2="348" strokeWidth="3.4" />
              <path d="M180 162 L114 192 L82 288 L60 392" strokeWidth="1.6" />
              <path d="M180 162 L246 192 L278 288 L300 392" strokeWidth="1.6" />
              <path d="M180 346 L154 446 L146 575 L140 708" strokeWidth="1.8" />
              <path d="M180 346 L206 446 L214 575 L220 708" strokeWidth="1.8" />
              {[198, 224, 250, 276, 302, 328].map((ny, i) => (
                <g key={i} strokeWidth="1">
                  <path d={`M180 ${ny} L138 ${ny + 12}`} />
                  <path d={`M180 ${ny} L222 ${ny + 12}`} />
                </g>
              ))}
            </g>
          )}

          {/* LAYER 7: Lymphatic & Endocrine */}
          {activeLayers.lymphEndocrine && (
            <g>
              {/* Thyroid */}
              <path d="M170 144 Q180 152 190 144 Q193 153 185 154 Q180 149 175 154 Q167 153 170 144 Z" fill="#c084fc" stroke="#a855f7" strokeWidth="1" />
              {/* Thymus */}
              <ellipse cx="180" cy="179" rx="7" ry="10" fill="#34d399" fillOpacity="0.72" stroke="#059669" strokeWidth="1" />
              {/* Lymph Nodes Clusters */}
              {[
                [162, 140], [198, 140], [124, 196], [236, 196], [160, 412], [200, 412]
              ].map(([lx, ly], idx) => (
                <circle key={idx} cx={lx} cy={ly} r="3.8" fill="#34d399" stroke="#ecfdf5" strokeWidth="0.9" />
              ))}
              {/* Pituitary glow */}
              <circle cx="180" cy="63" r="3.8" fill="#c084fc" filter="url(#softGlow)" />
              {/* Adrenals */}
              <polygon points="148,318 164,318 156,308" fill="#c084fc" />
              <polygon points="196,314 212,314 204,304" fill="#c084fc" />
            </g>
          )}

          {/* Interactive Hotspots */}
          {visibleOrgans.map((organ) => {
            const sys = SYSTEM_MAP[organ.systemId];
            const color = theme === 'dark' ? sys.color : sys.colorLight;
            const isSelected = organ.id === selectedOrganId;
            const isDiscovered = discoveredIds.includes(organ.id);
            const r = isSelected ? 7.5 : activeRegion === 'ganzkoerper' ? 5.2 : 4.2;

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
                    r={r + 4}
                    fill="none"
                    stroke={color}
                    strokeWidth="2.2"
                    className="hotspot-pulse"
                  />
                )}
                <circle
                  cx={organ.hotspot.x}
                  cy={organ.hotspot.y}
                  r={r + 4}
                  fill="transparent"
                />
                <circle
                  cx={organ.hotspot.x}
                  cy={organ.hotspot.y}
                  r={r}
                  fill={isSelected ? color : theme === 'dark' ? '#0f172a' : '#ffffff'}
                  stroke={color}
                  strokeWidth={isSelected ? 2.5 : 2}
                />
                {isDiscovered && !isSelected && (
                  <circle cx={organ.hotspot.x} cy={organ.hotspot.y} r="1.9" fill={color} />
                )}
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
            <span>
              {level === 'grundschule' ? hoveredOrgan.everydayName : hoveredOrgan.latinName}
            </span>
          </div>
        )}
      </div>

      {/* Layer Bar */}
      <div className="layer-bar" role="group" aria-label="Anatomische Ebenen">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: 4 }}>
          <Layers size={14} /> Ebenen:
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
