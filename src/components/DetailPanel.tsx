import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  Layers,
  Lightbulb,
  Microscope,
  Network,
  PlayCircle,
  Search,
  Stethoscope,
  X
} from 'lucide-react';
import { ALL_ORGANS, ORGAN_MAP } from '../data/anatomyData';
import { BONE_ATLAS, BONE_REGION_BY_ORGAN_ID } from '../data/bonesCatalog';
import { LEVEL_LABELS, REGION_META, SYSTEM_MAP } from '../data/systemsMeta';
import type { BiologicalSex, KnowledgeLevel, OrganData, ThemeMode } from '../types/anatomy';
import { PlateRenderer } from './AnatomyPlates/PlateRegistry';
import { AnimationRenderer } from './Animations/AnimationRegistry';
import {
  Exploded3DViewer,
  hasDistinctSystemScope,
  type ExplodedScope
} from './Plates3D/Exploded3DViewer';

interface DetailPanelProps {
  organ: OrganData;
  level: KnowledgeLevel;
  sex: BiologicalSex;
  theme: ThemeMode;
  onSelectOrgan: (id: string) => void;
  className?: string;
  onBackToAtlas?: () => void;
}

type TabKey = 'explain' | 'media' | 'animation' | 'processes';
type MediaMode = '3d' | '2d';

const BoneAtlasSection: React.FC<{
  organId: string;
  level: KnowledgeLevel;
  onSelectOrgan: (id: string) => void;
}> = ({ organId, level, onSelectOrgan }) => {
  const defaultRegion = BONE_REGION_BY_ORGAN_ID[organId]?.regionKey ?? 'alle';
  const [regionFilter, setRegionFilter] = useState<string>(defaultRegion);
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    setRegionFilter(BONE_REGION_BY_ORGAN_ID[organId]?.regionKey ?? 'alle');
  }, [organId]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BONE_ATLAS.filter((g) => regionFilter === 'alle' || g.regionKey === regionFilter)
      .map((g) => ({
        ...g,
        bones: q
          ? g.bones.filter(
              (b) =>
                b.german.toLowerCase().includes(q) ||
                b.latin.toLowerCase().includes(q) ||
                b.part.toLowerCase().includes(q) ||
                b.description[level].toLowerCase().includes(q)
            )
          : g.bones
      }))
      .filter((g) => g.bones.length > 0);
  }, [regionFilter, query, level]);

  const visibleBoneCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.bones.length, 0),
    [filteredGroups]
  );

  return (
    <section className="content-card bone-atlas-card" aria-label="Knochennamen-Lexikon">
      <div className="bone-atlas-header">
        <div>
          <h3>Knochennamen-Lexikon (DE / Latein)</h3>
          <p className="bone-atlas-sub">
            206 Knochen im Überblick · {visibleBoneCount} Einträge angezeigt
          </p>
        </div>
      </div>

      <div className="bone-search-box">
        <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Knochen suchen (z. B. Femur, Stirnbein, Atlas)…"
          aria-label="Knochen im Lexikon suchen"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setQuery('')}
            aria-label="Knochensuche leeren"
          >
            <X size={13} />
          </button>
        )}
      </div>

      <div className="bone-region-tabs" role="tablist" aria-label="Skelettregion filtern">
        <button
          type="button"
          className={`bone-region-chip ${regionFilter === 'alle' ? 'active' : ''}`}
          onClick={() => setRegionFilter('alle')}
        >
          Alle Regionen
        </button>
        {BONE_ATLAS.map((g) => (
          <button
            key={g.regionKey}
            type="button"
            className={`bone-region-chip ${regionFilter === g.regionKey ? 'active' : ''}`}
            onClick={() => setRegionFilter(g.regionKey)}
          >
            {g.title}
          </button>
        ))}
      </div>

      {filteredGroups.length === 0 ? (
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 8 }}>
          Kein Knochen gefunden für „{query}“.
        </p>
      ) : (
        <div className="bone-groups-wrap">
          {filteredGroups.map((group) => (
            <div key={group.regionKey} className="bone-group-block">
              <div className="bone-group-head">
                <div>
                  <strong>{group.title}</strong>
                  <span className="bone-group-latin">{group.latinTitle}</span>
                </div>
                <div className="bone-group-meta">
                  <span>{group.totalCount}</span>
                  {group.organId !== organId && ORGAN_MAP[group.organId] && (
                    <button
                      type="button"
                      className="bone-jump-btn"
                      onClick={() => onSelectOrgan(group.organId)}
                    >
                      Öffnen <ArrowRight size={11} />
                    </button>
                  )}
                </div>
              </div>
              <p className="bone-group-summary">{group.summary[level]}</p>

              <div className="bone-table-wrap">
                <table className="bone-table">
                  <thead>
                    <tr>
                      <th>Deutsch</th>
                      <th>Latein (TA)</th>
                      <th>Anz.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.bones.map((bone) => (
                      <React.Fragment key={bone.id}>
                        <tr>
                          <td>
                            <strong>{bone.german}</strong>
                            <span className="bone-part-tag">{bone.part}</span>
                          </td>
                          <td className="bone-latin-cell">{bone.latin}</td>
                          <td className="bone-count-cell">{bone.count}</td>
                        </tr>
                        <tr className="bone-desc-row">
                          <td colSpan={3}>{bone.description[level]}</td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export const DetailPanel: React.FC<DetailPanelProps> = ({
  organ,
  level,
  sex,
  theme,
  onSelectOrgan,
  className = '',
  onBackToAtlas
}) => {
  const [tab, setTab] = useState<TabKey>('explain');
  const [mediaMode, setMediaMode] = useState<MediaMode>('3d');
  const [explodeScope, setExplodeScope] = useState<ExplodedScope>('organ');

  const system = SYSTEM_MAP[organ.systemId];
  const systemColor = theme === 'dark' ? system.color : system.colorLight;
  const content = organ.levels[level];
  const animId = organ.animationId ?? system.defaultAnimationId;
  const plateId = organ.plateId ?? system.defaultPlateId;
  const canToggleScope = useMemo(
    () => hasDistinctSystemScope(plateId, organ.id),
    [plateId, organ.id]
  );

  const systemSiblings = useMemo(
    () => ALL_ORGANS.filter((o) => o.systemId === organ.systemId),
    [organ.systemId]
  );

  const isSkeletal = organ.systemId === 'bewegungsapparat' || organ.id === 'knochenmark';
  const highlightTitle =
    content.highlightLabel === 'Prüfungswissen'
      ? 'Vertiefender Zusammenhang'
      : content.highlightLabel;

  useEffect(() => {
    setExplodeScope('organ');
  }, [organ.id]);

  const openMedia = (mode: MediaMode) => {
    setMediaMode(mode);
    setTab('media');
  };

  return (
    <aside className={`detail-panel ${className}`.trim()} aria-label="Medizinisches Kompendium">
      <div className="detail-header">
        {onBackToAtlas && (
          <button
            type="button"
            className="mobile-back-atlas-btn"
            onClick={onBackToAtlas}
          >
            <ArrowLeft size={13} /> Zum Begleit-Atlas
          </button>
        )}
        <div className="detail-badges">
          <span className="badge" style={{ borderColor: systemColor, color: systemColor }}>
            <span className="color-dot" style={{ background: systemColor }} />
            {system.name}
          </span>
          <span className="badge">{REGION_META[organ.region].name}</span>
          <span className="badge">{LEVEL_LABELS[level].name}</span>
          {organ.sexSpecific && (
            <span className="badge">
              {organ.sexSpecific === 'female' ? '♀ Weibliche Anatomie' : '♂ Männliche Anatomie'}
            </span>
          )}
        </div>

        <div className="detail-title-row">
          <div>
            <h2>{organ.name}</h2>
            <p className="detail-subtitle">
              {level === 'grundschule' ? organ.everydayName : organ.latinName}
            </p>
          </div>
        </div>

        <p className="detail-tagline">{content.tagline}</p>

        <div className="metrics-row">
          {organ.metrics.map((m) => (
            <div key={m.label} className="metric-card">
              <span>{m.label}</span>
              <strong>{m.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Clean Compendium Tabs */}
      <nav className="detail-tabs detail-tabs-4" role="tablist" aria-label="Ansicht wechseln">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'explain'}
          className={`tab-btn ${tab === 'explain' ? 'active' : ''}`}
          onClick={() => setTab('explain')}
        >
          <BookOpen size={14} />
          <span>Überblick</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'media'}
          className={`tab-btn ${tab === 'media' ? 'active' : ''}`}
          onClick={() => setTab('media')}
        >
          <Box size={14} />
          <span>3D / 2D</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'animation'}
          className={`tab-btn ${tab === 'animation' ? 'active' : ''}`}
          onClick={() => setTab('animation')}
        >
          <PlayCircle size={14} />
          <span>Funktion</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'processes'}
          className={`tab-btn ${tab === 'processes' ? 'active' : ''}`}
          onClick={() => setTab('processes')}
        >
          <Network size={14} />
          <span>Abläufe</span>
        </button>
      </nav>

      <div className="detail-body">
        {tab === 'explain' && (
          <>
            <div className="detail-chapter-grid">
              <section className="detail-chapter-card">
                <h3>
                  <BookOpen size={15} style={{ color: systemColor }} />
                  Anatomie &amp; Lage
                </h3>
                <p>{content.summary}</p>
              </section>

              <section className="detail-chapter-card">
                <h3>
                  <Activity size={15} style={{ color: systemColor }} />
                  {level === 'grundschule' ? 'Wie es funktioniert' : 'Physiologie & Wirkungsweise'}
                </h3>
                <p>{content.howItWorks}</p>
              </section>
            </div>

            {(content.structureDetail || content.clinicalContext) && (
              <div className="detail-chapter-grid">
                {content.structureDetail && (
                  <section className="detail-chapter-card structure">
                    <h3>
                      <Microscope size={15} style={{ color: 'var(--accent-secondary)' }} />
                      Feinbau &amp; Struktur
                    </h3>
                    <p>{content.structureDetail}</p>
                  </section>
                )}

                {content.clinicalContext && (
                  <section className="detail-chapter-card clinical">
                    <h3>
                      <Stethoscope size={15} style={{ color: 'var(--accent-warning)' }} />
                      Klinischer &amp; Alltagsbezug
                    </h3>
                    <p>{content.clinicalContext}</p>
                  </section>
                )}
              </div>
            )}

            <div className="content-card highlight-card" data-level={level}>
              <h3>
                <Lightbulb size={15} /> {highlightTitle}
              </h3>
              <p>{content.highlightText}</p>
            </div>

            <div className="content-card">
              <h3>Wichtige Fakten</h3>
              <ul className="facts-list">
                {content.facts.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            <div
              className="content-card system-context-card"
              style={{ borderLeftColor: systemColor }}
            >
              <div className="system-context-head">
                <span className="scope-label">Einbettung im Gesamtsystem</span>
                <span className="system-context-latin">{system.latinName}</span>
              </div>
              <h3>
                <span className="color-dot" style={{ background: systemColor }} />
                {system.name}
              </h3>
              <p>{system.shortDescription[level]}</p>

              <div className="system-sibling-pills" aria-label={`Weitere Strukturen im ${system.name}`}>
                {systemSiblings.map((sib) => {
                  const isCurrent = sib.id === organ.id;
                  return (
                    <button
                      key={sib.id}
                      type="button"
                      className={`system-sibling-pill ${isCurrent ? 'current' : ''}`}
                      onClick={() => onSelectOrgan(sib.id)}
                    >
                      {sib.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="quick-nav-grid">
              <button type="button" className="sim-btn primary" onClick={() => openMedia('3d')}>
                <Box size={14} /> 3D-Modell
              </button>
              <button type="button" className="sim-btn" onClick={() => openMedia('2d')}>
                <Layers size={14} /> 2D-Tafel
              </button>
              <button type="button" className="sim-btn" onClick={() => setTab('animation')}>
                <PlayCircle size={14} /> Funktion
              </button>
            </div>
          </>
        )}

        {tab === 'media' && (
          <div className="tab-stack">
            <div className="scope-bar scope-bar-interactive">
              <div className="media-sub-switch" role="group" aria-label="Darstellung wechseln">
                <button
                  type="button"
                  className={mediaMode === '3d' ? 'active' : ''}
                  onClick={() => setMediaMode('3d')}
                >
                  <Box size={13} /> 3D-Modell
                </button>
                <button
                  type="button"
                  className={mediaMode === '2d' ? 'active' : ''}
                  onClick={() => setMediaMode('2d')}
                >
                  <Layers size={13} /> 2D-Tafel
                </button>
              </div>

              {mediaMode === '3d' && canToggleScope ? (
                <div className="scope-toggle" role="group" aria-label="Darstellungsumfang wählen">
                  <button
                    type="button"
                    className={explodeScope === 'organ' ? 'active' : ''}
                    onClick={() => setExplodeScope('organ')}
                  >
                    Einzelorgan
                  </button>
                  <button
                    type="button"
                    className={explodeScope === 'system' ? 'active' : ''}
                    onClick={() => setExplodeScope('system')}
                  >
                    Gesamtsystem
                  </button>
                </div>
              ) : (
                <span className="scope-system-tag">
                  <span className="color-dot" style={{ background: systemColor }} />
                  {mediaMode === '3d' ? organ.name : system.name}
                </span>
              )}
            </div>

            {mediaMode === '3d' ? (
              <Exploded3DViewer
                plateId={plateId}
                level={level}
                organId={organ.id}
                sex={sex}
                scope={explodeScope}
                onScopeChange={setExplodeScope}
              />
            ) : (
              <>
                <PlateRenderer plateId={plateId} level={level} organId={organ.id} />
                {isSkeletal && (
                  <BoneAtlasSection
                    organId={organ.id}
                    level={level}
                    onSelectOrgan={onSelectOrgan}
                  />
                )}
              </>
            )}
          </div>
        )}

        {tab === 'animation' && (
          <div className="tab-stack">
            <div className="scope-bar">
              <div className="scope-bar-meta">
                <span className="scope-label">Interaktive Physiologie</span>
                <strong>Fokus: {organ.name}</strong>
              </div>
              <span className="scope-system-tag">
                <span className="color-dot" style={{ background: systemColor }} />
                {system.name}
              </span>
            </div>

            <AnimationRenderer animationId={animId} level={level} organId={organ.id} />
          </div>
        )}

        {tab === 'processes' && (
          <>
            <div>
              <h3 style={{ margin: '0 0 10px', fontSize: '0.92rem' }}>
                Abläufe &amp; Zusammenspiel · {organ.name}
              </h3>
              <div className="process-timeline">
                {content.keyProcesses.map((proc, idx) => (
                  <div key={proc.title} className="process-step">
                    <span className="process-num">{idx + 1}</span>
                    <div>
                      <strong>{proc.title}</strong>
                      <p>{proc.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="content-card">
              <h3>Fachbegriffe · {LEVEL_LABELS[level].name}</h3>
              <div className="vocab-grid">
                {content.vocabulary.map((v) => (
                  <div key={v.term} className="vocab-item">
                    <strong>{v.term}</strong>
                    <span>{v.explanation}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="content-card">
              <h3>Vernetzte Organe &amp; Strukturen</h3>
              <div className="related-pills">
                {organ.relatedIds
                  .filter((id) => Boolean(ORGAN_MAP[id]))
                  .map((rid) => {
                    const rel = ORGAN_MAP[rid];
                    const rColor =
                      theme === 'dark'
                        ? SYSTEM_MAP[rel.systemId].color
                        : SYSTEM_MAP[rel.systemId].colorLight;
                    return (
                      <button
                        key={rid}
                        type="button"
                        className="related-pill"
                        onClick={() => onSelectOrgan(rid)}
                      >
                        <span className="color-dot" style={{ background: rColor }} />
                        {rel.name}
                        <ArrowRight size={12} />
                      </button>
                    );
                  })}
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
