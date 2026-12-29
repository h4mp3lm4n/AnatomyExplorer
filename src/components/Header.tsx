import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Box,
  Compass,
  FlaskConical,
  Menu,
  Microscope,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  X
} from 'lucide-react';
import { LEVEL_LABELS, SYSTEM_MAP } from '../data/systemsMeta';
import type { BiologicalSex, KnowledgeLevel, OrganData, ThemeMode } from '../types/anatomy';

interface HeaderProps {
  level: KnowledgeLevel;
  onLevelChange: (level: KnowledgeLevel) => void;
  sex: BiologicalSex;
  onSexChange: (sex: BiologicalSex) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  organs: OrganData[];
  onSelectOrgan: (id: string) => void;
  discoveredCount: number;
  labOpen: boolean;
  onToggleLab: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  atlasOpen?: boolean;
  onToggleAtlas?: () => void;
  isMobile: boolean;
}

const LEVELS: KnowledgeLevel[] = ['grundschule', 'matura', 'uni'];

export const Header: React.FC<HeaderProps> = ({
  level,
  onLevelChange,
  sex,
  onSexChange,
  theme,
  onToggleTheme,
  organs,
  onSelectOrgan,
  discoveredCount,
  labOpen,
  onToggleLab,
  sidebarOpen,
  onToggleSidebar,
  atlasOpen = true,
  onToggleAtlas,
  isMobile
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return organs
      .filter((o) => {
        const sys = SYSTEM_MAP[o.systemId];
        return (
          o.name.toLowerCase().includes(q) ||
          o.latinName.toLowerCase().includes(q) ||
          o.everydayName.toLowerCase().includes(q) ||
          sys.name.toLowerCase().includes(q) ||
          sys.latinName.toLowerCase().includes(q)
        );
      })
      .slice(0, 12);
  }, [organs, query]);

  const progressPct = Math.round((discoveredCount / Math.max(1, organs.length)) * 100);

  const handlePickOrgan = (id: string) => {
    onSelectOrgan(id);
    setQuery('');
    setFocused(false);
    setMobileSearchOpen(false);
  };

  const renderSearchDropdown = () => (
    <div className="search-results" role="listbox">
      {searchResults.length === 0 ? (
        <div style={{ padding: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Keine Struktur gefunden für „{query}“.
        </div>
      ) : (
        searchResults.map((o) => {
          const sys = SYSTEM_MAP[o.systemId];
          const color = theme === 'dark' ? sys.color : sys.colorLight;
          return (
            <button
              key={o.id}
              type="button"
              className="search-item"
              onMouseDown={(e) => {
                e.preventDefault();
                handlePickOrgan(o.id);
              }}
            >
              <div className="search-item-meta">
                <strong>{o.name}</strong>
                <span>
                  {level === 'grundschule' ? o.everydayName : o.latinName} · {sys.name}
                </span>
              </div>
              <span className="color-dot" style={{ background: color }} />
            </button>
          );
        })
      )}
    </div>
  );

  return (
    <>
      <header className="app-header">
        {!labOpen && (
          <button
            type="button"
            className={`header-sidebar-btn ${sidebarOpen ? 'active' : ''}`}
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Organverzeichnis ausblenden' : 'Organverzeichnis einblenden'}
            aria-label={sidebarOpen ? 'Organverzeichnis schließen' : 'Organverzeichnis öffnen'}
            aria-expanded={sidebarOpen}
          >
            {isMobile ? (
              <Menu size={16} />
            ) : sidebarOpen ? (
              <PanelLeftClose size={16} />
            ) : (
              <PanelLeftOpen size={16} />
            )}
            <span className="header-sidebar-label">Organe</span>
          </button>
        )}

        <div className="brand" title="KörperAtlas — Medizinisches Kompendium">
          <div className="brand-icon" aria-label="KörperAtlas">
            <Activity size={18} />
          </div>
          <div className="brand-text">
            <h1>KörperAtlas</h1>
            <span>Medizinisches Kompendium</span>
          </div>
        </div>

        {/* Desktop Level Switcher */}
        <div className="level-switch" role="group" aria-label="Vertiefungsstufe wählen">
          {LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              data-level={lv}
              className={`level-btn ${level === lv ? 'active' : ''}`}
              onClick={() => onLevelChange(lv)}
              title={LEVEL_LABELS[lv].description}
            >
              {lv === 'grundschule' && <Compass size={13} />}
              {lv === 'matura' && <BookOpen size={13} />}
              {lv === 'uni' && <Microscope size={13} />}
              <span>{LEVEL_LABELS[lv].short}</span>
            </button>
          ))}
        </div>

        {/* Mobile Compact Level Dropdown */}
        <select
          className="level-select-mobile"
          value={level}
          onChange={(e) => onLevelChange(e.target.value as KnowledgeLevel)}
          aria-label="Vertiefungsstufe wählen"
        >
          {LEVELS.map((lv) => (
            <option key={lv} value={lv}>
              {LEVEL_LABELS[lv].short}
            </option>
          ))}
        </select>

        {/* Biological Sex Switcher */}
        <div className="sex-switch" role="group" aria-label="Anatomisches Modell wählen">
          <button
            type="button"
            className={`sex-btn ${sex === 'male' ? 'active' : ''}`}
            onClick={() => onSexChange('male')}
            title="Männliches Anatomiemodell"
            aria-label="Männliches Anatomiemodell"
          >
            <svg
              className="sex-glyph"
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="6.5" cy="9.5" r="4" />
              <path d="M9.4 6.6 13.5 2.5" />
              <path d="M10 2.5h3.5V6" />
            </svg>
            <span className="sex-btn-label">Mann</span>
          </button>
          <button
            type="button"
            className={`sex-btn ${sex === 'female' ? 'active' : ''}`}
            onClick={() => onSexChange('female')}
            title="Weibliches Anatomiemodell"
            aria-label="Weibliches Anatomiemodell"
          >
            <svg
              className="sex-glyph"
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8" cy="5.8" r="3.8" />
              <path d="M8 9.6V14" />
              <path d="M5.6 12h4.8" />
            </svg>
            <span className="sex-btn-label">Frau</span>
          </button>
        </div>

        {/* Desktop Search */}
        <div className="search-wrapper">
          <div className="search-input-box">
            <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 180)}
              placeholder="Suche Organ, Latein (z. B. Cor, Hepar)…"
              aria-label="Organ oder Fachbegriff suchen"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="Suche leeren"
              >
                <X size={13} />
              </button>
            )}
          </div>
          {focused && query.trim().length > 0 && renderSearchDropdown()}
        </div>

        {/* Actions */}
        <div className="header-actions">
          <button
            type="button"
            className={`icon-action-btn mobile-search-toggle ${mobileSearchOpen ? 'active-accent' : ''}`}
            onClick={() => setMobileSearchOpen((v) => !v)}
            title="Struktur suchen"
            aria-label="Struktur suchen"
          >
            {mobileSearchOpen ? <X size={15} /> : <Search size={15} />}
          </button>

          <div
            className="progress-pill"
            title={`${discoveredCount} von ${organs.length} Strukturen erkundet`}
          >
            <span>
              {discoveredCount}/{organs.length} erkundet
            </span>
            <div className="progress-bar-mini">
              <div style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {!labOpen && onToggleAtlas && (
            <button
              type="button"
              className={`icon-action-btn header-atlas-btn ${atlasOpen ? 'active-accent' : ''}`}
              onClick={onToggleAtlas}
              title={atlasOpen ? 'Begleit-Atlas ausblenden (Details im Vollbild)' : '3D/2D-Atlas einblenden'}
              aria-label={atlasOpen ? 'Atlas ausblenden' : 'Atlas einblenden'}
              aria-pressed={atlasOpen}
            >
              <Box size={15} />
              <span className="header-atlas-label">{atlasOpen ? 'Atlas an' : 'Atlas aus'}</span>
            </button>
          )}

          <button
            type="button"
            className={`icon-action-btn header-lab-btn ${labOpen ? 'active-accent' : ''}`}
            onClick={onToggleLab}
            title={labOpen ? 'Zurück zum Atlas' : 'Funktions-Labor öffnen'}
            aria-label={labOpen ? 'Zurück zum Atlas' : 'Funktions-Labor öffnen'}
          >
            <FlaskConical size={15} />
            <span className="header-lab-label">{labOpen ? 'Atlas' : 'Labor'}</span>
          </button>

          <button
            type="button"
            className="icon-action-btn icon-only-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren'}
            aria-label={theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="mobile-search-bar">
          <div className="search-input-box">
            <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 180)}
              placeholder="Suche Organ, Latein (z. B. Cor, Hepar)…"
              aria-label="Organ oder Fachbegriff suchen"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="Suche leeren"
              >
                <X size={13} />
              </button>
            )}
          </div>
          {query.trim().length > 0 && renderSearchDropdown()}
        </div>
      )}
    </>
  );
};
