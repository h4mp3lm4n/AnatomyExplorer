import React, { useMemo, useState } from 'react';
import {
  Activity,
  FlaskConical,
  GraduationCap,
  Microscope,
  Moon,
  Search,
  Sparkles,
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
  solvedQuizCount: number;
  labOpen: boolean;
  onToggleLab: () => void;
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
  solvedQuizCount,
  labOpen,
  onToggleLab
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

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

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">
          <Activity size={20} />
        </div>
        <div className="brand-text">
          <h1>KörperAtlas</h1>
          <span>Interaktive Anatomie · Kopf bis Fuß</span>
        </div>
      </div>

      {/* 3-Level Switcher */}
      <div className="level-switch" role="group" aria-label="Wissenslevel wählen">
        {LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            data-level={lv}
            className={`level-btn ${level === lv ? 'active' : ''}`}
            onClick={() => onLevelChange(lv)}
            title={LEVEL_LABELS[lv].description}
          >
            {lv === 'grundschule' && <Sparkles size={13} />}
            {lv === 'matura' && <GraduationCap size={13} />}
            {lv === 'uni' && <Microscope size={13} />}
            <span>{LEVEL_LABELS[lv].short}</span>
          </button>
        ))}
      </div>

      {/* Biological Sex Switcher */}
      <div className="sex-switch" role="group" aria-label="Anatomisches Modell wählen">
        <button
          type="button"
          className={`sex-btn ${sex === 'male' ? 'active' : ''}`}
          onClick={() => onSexChange('male')}
          title="Männliches Anatomiemodell"
        >
          ♂ Mann
        </button>
        <button
          type="button"
          className={`sex-btn ${sex === 'female' ? 'active' : ''}`}
          onClick={() => onSexChange('female')}
          title="Weibliches Anatomiemodell"
        >
          ♀ Frau
        </button>
      </div>

      {/* Search */}
      <div className="search-wrapper">
        <div className="search-input-box">
          <Search size={15} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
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
              <X size={14} />
            </button>
          )}
        </div>

        {focused && query.trim().length > 0 && (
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
                      onSelectOrgan(o.id);
                      setQuery('');
                      setFocused(false);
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
        )}
      </div>

      {/* Actions */}
      <div className="header-actions">
        <div
          className="progress-pill"
          title={`${discoveredCount} von ${organs.length} Organen entdeckt · ${solvedQuizCount} Quizfragen richtig gelöst`}
        >
          <span>
            {discoveredCount}/{organs.length} entdeckt
          </span>
          <div className="progress-bar-mini">
            <div style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <button
          type="button"
          className={`icon-action-btn ${labOpen ? 'active-accent' : ''}`}
          onClick={onToggleLab}
        >
          <FlaskConical size={15} />
          <span>{labOpen ? 'Zurück zum Atlas' : 'Labor (10 Sims)'}</span>
        </button>

        <button
          type="button"
          className="icon-action-btn icon-only-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren'}
          aria-label={theme === 'dark' ? 'Helles Design aktivieren' : 'Dunkles Design aktivieren'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
};
