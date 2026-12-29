import { useEffect, useState } from 'react';
import { BookOpen, Box, Layers } from 'lucide-react';
import { Body3DViewer } from './components/Body3D/Body3DViewer';
import { BodyMap } from './components/BodyMap/BodyMap';
import { DetailPanel } from './components/DetailPanel';
import { ExplorerSidebar } from './components/ExplorerSidebar';
import { Header } from './components/Header';
import { SimulationLab } from './components/SimulationLab';
import { ALL_ORGANS, ORGAN_MAP } from './data/anatomyData';
import { REGION_META, SYSTEM_MAP } from './data/systemsMeta';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, LayerKey, ThemeMode } from './types/anatomy';

const STORAGE_KEYS = {
  level: 'koerperatlas_level',
  sex: 'koerperatlas_sex',
  theme: 'koerperatlas_theme',
  discovered: 'koerperatlas_discovered'
};

const COMPACT_BREAKPOINT = 1120;

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [level, setLevel] = useState<KnowledgeLevel>(() =>
    loadJson<KnowledgeLevel>(STORAGE_KEYS.level, 'matura')
  );
  const [sex, setSex] = useState<BiologicalSex>(() =>
    loadJson<BiologicalSex>(STORAGE_KEYS.sex, 'male')
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    loadJson<ThemeMode>(STORAGE_KEYS.theme, 'dark')
  );
  const [selectedOrganId, setSelectedOrganId] = useState<string>('herz');
  const [activeRegion, setActiveRegion] = useState<BodyRegion>('ganzkoerper');
  const [cutawayDepth, setCutawayDepth] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [labOpen, setLabOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= COMPACT_BREAKPOINT : false
  );
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth > COMPACT_BREAKPOINT : true
  );
  const [atlasOpen, setAtlasOpen] = useState<boolean>(true);
  const [mobilePane, setMobilePane] = useState<'atlas' | 'details'>('details');
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.discovered, ['herz'])
  );
  const [activeLayers, setActiveLayers] = useState<Record<LayerKey, boolean>>({
    skin: true,
    fat: false,
    musclesOuter: true,
    musclesDeep: true,
    skeleton: true,
    organs: true,
    vessels: true,
    nerves: true,
    lymphEndocrine: true
  });

  useEffect(() => {
    const onResize = () => {
      const compact = window.innerWidth <= COMPACT_BREAKPOINT;
      setIsMobile((prev) => {
        if (prev !== compact) {
          setSidebarOpen(!compact);
        }
        return compact;
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.level, JSON.stringify(level));
  }, [level]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.sex, JSON.stringify(sex));
  }, [sex]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.discovered, JSON.stringify(discoveredIds));
  }, [discoveredIds]);

  const handleSelectOrgan = (id: string) => {
    const organ = ORGAN_MAP[id];
    if (!organ) return;
    setSelectedOrganId(id);
    setLabOpen(false);
    if (isMobile) {
      setSidebarOpen(false);
    }
    if (organ.sexSpecific && organ.sexSpecific !== sex) {
      setSex(organ.sexSpecific);
    }
    if (activeRegion !== organ.region) {
      setActiveRegion(organ.region);
    }
    setCutawayDepth(0);
    setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleLayer = (key: LayerKey) => {
    setActiveLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedOrgan = ORGAN_MAP[selectedOrganId] ?? ALL_ORGANS[0];
  const selectedSystem = SYSTEM_MAP[selectedOrgan.systemId];
  const selectedSystemColor = theme === 'dark' ? selectedSystem.color : selectedSystem.colorLight;

  const showDesktopSidebar = !isMobile && sidebarOpen;
  const showDesktopAtlas = !isMobile && atlasOpen;
  const gridClass = [
    'workspace-grid',
    !showDesktopSidebar ? 'sidebar-collapsed' : '',
    !showDesktopAtlas ? 'atlas-collapsed' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="app-shell">
      <Header
        level={level}
        onLevelChange={setLevel}
        sex={sex}
        onSexChange={setSex}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        organs={ALL_ORGANS}
        onSelectOrgan={handleSelectOrgan}
        discoveredCount={discoveredIds.length}
        labOpen={labOpen}
        onToggleLab={() => setLabOpen((v) => !v)}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        atlasOpen={atlasOpen}
        onToggleAtlas={() => setAtlasOpen((v) => !v)}
        isMobile={isMobile}
      />

      {labOpen ? (
        <SimulationLab level={level} theme={theme} onJumpToOrgan={handleSelectOrgan} />
      ) : (
        <main className={gridClass}>
          {/* Tablet Portrait (iPad Pro <= 1120px) & Mobile Pane Switcher */}
          <div className="mobile-pane-switch" role="tablist" aria-label="Ansicht wählen">
            <button
              type="button"
              role="tab"
              aria-selected={mobilePane === 'details'}
              className={`mobile-pane-btn ${mobilePane === 'details' ? 'active' : ''}`}
              onClick={() => setMobilePane('details')}
            >
              <BookOpen size={14} />
              <span>Details · {selectedOrgan.name}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobilePane === 'atlas'}
              className={`mobile-pane-btn ${mobilePane === 'atlas' ? 'active' : ''}`}
              onClick={() => setMobilePane('atlas')}
            >
              <Box size={14} />
              <span>Atlas ({viewMode.toUpperCase()})</span>
            </button>
          </div>

          {/* Mobile/Tablet Drawer Backdrop */}
          {isMobile && sidebarOpen && (
            <div
              className="sidebar-drawer-backdrop"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
          )}

          {/* Organ Sidebar (Desktop collapsible column / Tablet & Mobile slide-over drawer) */}
          {(isMobile || sidebarOpen) && (
            <ExplorerSidebar
              organs={ALL_ORGANS}
              selectedOrganId={selectedOrgan.id}
              onSelectOrgan={handleSelectOrgan}
              level={level}
              sex={sex}
              theme={theme}
              discoveredIds={discoveredIds}
              drawerOpen={isMobile && sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          )}

          {/* Primary Centerpiece: Medical Compendium Details */}
          <DetailPanel
            organ={selectedOrgan}
            level={level}
            sex={sex}
            theme={theme}
            onSelectOrgan={handleSelectOrgan}
            className={isMobile && mobilePane !== 'details' ? 'mobile-hidden' : ''}
            onBackToAtlas={isMobile ? () => setMobilePane('atlas') : undefined}
          />

          {/* Supporting Right Companion: Whole-Body 3D / 2D Atlas */}
          <div
            className={[
              'center-stage-col',
              !isMobile && !atlasOpen ? 'desktop-hidden' : '',
              isMobile && mobilePane !== 'atlas' ? 'mobile-hidden' : ''
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="stage-top-strip">
              <div className="stage-breadcrumb" aria-label="Aktuelle Auswahl">
                <span className="color-dot" style={{ background: selectedSystemColor }} />
                <span className="stage-crumb-muted stage-crumb-region">
                  {REGION_META[selectedOrgan.region].name}
                </span>
                <span className="stage-crumb-sep stage-crumb-region" aria-hidden="true">›</span>
                <strong>{selectedOrgan.name}</strong>
              </div>

              <div className="stage-compact-group" style={{ flexWrap: 'nowrap' }}>
                <div className="view-mode-switch" role="group" aria-label="Atlas-Darstellung wählen">
                  <button
                    type="button"
                    className={viewMode === '3d' ? 'active' : ''}
                    onClick={() => setViewMode('3d')}
                  >
                    <Box size={13} />
                    <span>3D-Atlas</span>
                  </button>
                  <button
                    type="button"
                    className={viewMode === '2d' ? 'active' : ''}
                    onClick={() => setViewMode('2d')}
                  >
                    <Layers size={13} />
                    <span>2D-Tafel</span>
                  </button>
                </div>

                {isMobile && (
                  <button
                    type="button"
                    className="mobile-details-jump-btn"
                    onClick={() => setMobilePane('details')}
                  >
                    <BookOpen size={12} /> Details
                  </button>
                )}
              </div>
            </div>

            {viewMode === '3d' ? (
              <Body3DViewer
                organs={ALL_ORGANS}
                selectedOrganId={selectedOrgan.id}
                onSelectOrgan={handleSelectOrgan}
                level={level}
                theme={theme}
                sex={sex}
                activeRegion={activeRegion}
                onRegionChange={setActiveRegion}
                discoveredIds={discoveredIds}
                activeLayers={activeLayers}
                onToggleLayer={handleToggleLayer}
              />
            ) : (
              <BodyMap
                organs={ALL_ORGANS}
                selectedOrganId={selectedOrgan.id}
                onSelectOrgan={handleSelectOrgan}
                level={level}
                theme={theme}
                sex={sex}
                activeRegion={activeRegion}
                onRegionChange={setActiveRegion}
                discoveredIds={discoveredIds}
                activeLayers={activeLayers}
                onToggleLayer={handleToggleLayer}
                cutawayDepth={cutawayDepth}
                onCutawayDepthChange={setCutawayDepth}
              />
            )}
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
