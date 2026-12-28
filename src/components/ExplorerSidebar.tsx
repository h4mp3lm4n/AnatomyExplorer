import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, X } from 'lucide-react';
import { BODY_SYSTEMS, REGION_META } from '../data/systemsMeta';
import type { BiologicalSex, BodyRegion, KnowledgeLevel, OrganData, ThemeMode } from '../types/anatomy';

interface ExplorerSidebarProps {
  organs: OrganData[];
  selectedOrganId: string;
  onSelectOrgan: (id: string) => void;
  level: KnowledgeLevel;
  sex: BiologicalSex;
  theme: ThemeMode;
  discoveredIds: string[];
  drawerOpen?: boolean;
  onClose?: () => void;
}

const REGION_ORDER: Exclude<BodyRegion, 'ganzkoerper'>[] = [
  'kopf-hals',
  'brustkorb',
  'bauch-becken',
  'arme-haende',
  'beine-fuesse'
];

export const ExplorerSidebar: React.FC<ExplorerSidebarProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan,
  level,
  sex,
  theme,
  discoveredIds,
  drawerOpen = false,
  onClose
}) => {
  const [groupMode, setGroupMode] = useState<'system' | 'region'>('system');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    nervensystem: true,
    'herz-kreislauf': true,
    atmung: true,
    'immun-lymph': true,
    'kopf-hals': true,
    brustkorb: true
  });

  const groups = useMemo(() => {
    if (groupMode === 'system') {
      return BODY_SYSTEMS.map((sys) => ({
        id: sys.id,
        label: sys.name,
        color: theme === 'dark' ? sys.color : sys.colorLight,
        items: organs.filter((o) => o.systemId === sys.id)
      })).filter((g) => g.items.length > 0);
    }
    return REGION_ORDER.map((rk) => ({
      id: rk,
      label: REGION_META[rk].name,
      color: theme === 'dark' ? '#38bdf8' : '#0284c7',
      items: organs.filter((o) => o.region === rk)
    }));
  }, [groupMode, organs, theme]);

  const toggleGroup = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      className={`sidebar ${drawerOpen ? 'drawer-open' : ''}`}
      aria-label="Anatomie-Verzeichnis"
    >
      <div className="sidebar-top">
        <div className="sidebar-top-row">
          <div className="mode-toggle" role="tablist" style={{ flex: 1 }}>
            <button
              type="button"
              className={groupMode === 'system' ? 'active' : ''}
              onClick={() => setGroupMode('system')}
            >
              Nach System
            </button>
            <button
              type="button"
              className={groupMode === 'region' ? 'active' : ''}
              onClick={() => setGroupMode('region')}
            >
              Kopf bis Fuß
            </button>
          </div>
          {onClose && (
            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Verzeichnis schließen"
            >
              <X size={15} />
            </button>
          )}
        </div>
        <div className="sidebar-summary">
          <span>{organs.length} Strukturen</span>
          <span aria-hidden="true">·</span>
          <span>{BODY_SYSTEMS.length} Körpersysteme</span>
        </div>
      </div>

      <div className="sidebar-scroll">
        {groups.map((group) => {
          const containsSelected = group.items.some((i) => i.id === selectedOrganId);
          const isOpen = expanded[group.id] ?? containsSelected;
          const discoveredInGroup = group.items.filter((i) => discoveredIds.includes(i.id)).length;

          return (
            <div key={group.id} className="group-block">
              <button
                type="button"
                className="group-header"
                onClick={() => toggleGroup(group.id)}
              >
                <span className="group-header-left">
                  {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  <span className="color-dot" style={{ background: group.color }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {group.label}
                  </span>
                </span>
                <span className="group-count">
                  {discoveredInGroup}/{group.items.length}
                </span>
              </button>

              {isOpen && (
                <div className="group-items">
                  {group.items.map((organ) => {
                    const isSelected = organ.id === selectedOrganId;
                    const isDiscovered = discoveredIds.includes(organ.id);
                    return (
                      <button
                        key={organ.id}
                        type="button"
                        className={`organ-list-item ${isSelected ? 'selected' : ''}`}
                        onClick={() => onSelectOrgan(organ.id)}
                      >
                        <span className="organ-item-left">
                          <span className="organ-item-name">
                            {organ.name}
                            {organ.sexSpecific && (
                              <span
                                className={`sex-tag ${organ.sexSpecific === sex ? 'active-sex' : ''}`}
                                title={organ.sexSpecific === 'female' ? 'Weibliches Modell' : 'Männliches Modell'}
                              >
                                {organ.sexSpecific === 'female' ? '♀' : '♂'}
                              </span>
                            )}
                          </span>
                          {level !== 'grundschule' && (
                            <span className="latin">{organ.latinName}</span>
                          )}
                        </span>
                        {isDiscovered && <CheckCircle2 size={14} className="discovered-dot" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <footer className="sidebar-attribution" aria-label="Quellen und Lizenzen">
        <span>3D-Daten: BodyParts3D (© DBCLS, CC BY 4.0 / CC BY-SA 2.1 JP) · Z-Anatomy (CC BY-SA 4.0) · OrganUI · open-anatomy-3d (CC BY 4.0)</span>
      </footer>
    </aside>
  );
};
