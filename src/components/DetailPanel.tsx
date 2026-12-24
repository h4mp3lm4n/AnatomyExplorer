import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Layers,
  Lightbulb,
  Network,
  PlayCircle,
  XCircle
} from 'lucide-react';
import { ORGAN_MAP } from '../data/anatomyData';
import { LEVEL_LABELS, REGION_META, SYSTEM_MAP } from '../data/systemsMeta';
import type { BiologicalSex, KnowledgeLevel, OrganData, ThemeMode } from '../types/anatomy';
import { PlateRenderer } from './AnatomyPlates/PlateRegistry';
import { AnimationRenderer } from './Animations/AnimationRegistry';
import { Exploded3DViewer } from './Plates3D/Exploded3DViewer';

interface DetailPanelProps {
  organ: OrganData;
  level: KnowledgeLevel;
  sex: BiologicalSex;
  theme: ThemeMode;
  onSelectOrgan: (id: string) => void;
  solvedQuizKeys: string[];
  onQuizSolved: (key: string) => void;
}

type TabKey = 'explain' | 'plate' | 'animation' | 'processes' | 'quiz';

export const DetailPanel: React.FC<DetailPanelProps> = ({
  organ,
  level,
  sex,
  theme,
  onSelectOrgan,
  solvedQuizKeys,
  onQuizSolved
}) => {
  const [tab, setTab] = useState<TabKey>('explain');
  const [plateMode, setPlateMode] = useState<'3d' | '2d'>('3d');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const system = SYSTEM_MAP[organ.systemId];
  const systemColor = theme === 'dark' ? system.color : system.colorLight;
  const content = organ.levels[level];
  const animId = organ.animationId ?? system.defaultAnimationId;
  const plateId = organ.plateId ?? system.defaultPlateId;
  const quizKey = `${organ.id}:${level}`;
  const isQuizSolved = solvedQuizKeys.includes(quizKey);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [organ.id, level]);

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === content.quiz.correctIndex) {
      onQuizSolved(quizKey);
    }
  };

  return (
    <aside className="detail-panel" aria-label="Detailansicht">
      <div className="detail-header">
        <div className="detail-badges">
          <span className="badge" style={{ borderColor: systemColor, color: systemColor }}>
            <span className="color-dot" style={{ background: systemColor }} />
            {system.name}
          </span>
          <span className="badge">{REGION_META[organ.region].name}</span>
          <span className="badge">{LEVEL_LABELS[level].name}</span>
        </div>

        <div className="detail-title-row">
          <div>
            <h2>{organ.name}</h2>
            <p className="detail-subtitle">
              {level === 'grundschule' ? organ.everydayName : organ.latinName}
            </p>
          </div>
          {isQuizSolved && (
            <span className="badge" style={{ borderColor: 'var(--accent-success)', color: 'var(--accent-success)' }}>
              <CheckCircle2 size={13} /> Gemeistert
            </span>
          )}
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

      {/* 5 Tabs */}
      <nav className="detail-tabs detail-tabs-5" role="tablist">
        <button type="button" className={`tab-btn ${tab === 'explain' ? 'active' : ''}`} onClick={() => setTab('explain')}>
          <BookOpen size={13} /> Text
        </button>
        <button type="button" className={`tab-btn ${tab === 'plate' ? 'active' : ''}`} onClick={() => setTab('plate')}>
          <Layers size={13} /> Schnitt
        </button>
        <button type="button" className={`tab-btn ${tab === 'animation' ? 'active' : ''}`} onClick={() => setTab('animation')}>
          <PlayCircle size={13} /> Funktion
        </button>
        <button type="button" className={`tab-btn ${tab === 'processes' ? 'active' : ''}`} onClick={() => setTab('processes')}>
          <Network size={13} /> Ablauf
        </button>
        <button type="button" className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`} onClick={() => setTab('quiz')}>
          <HelpCircle size={13} /> Quiz
        </button>
      </nav>

      <div className="detail-body">
        {tab === 'explain' && (
          <>
            <div className="content-card">
              <h3>Überblick</h3>
              <p>{content.summary}</p>
            </div>

            <div className="content-card">
              <h3>{level === 'grundschule' ? 'Wie es funktioniert' : 'Physiologie & Funktion'}</h3>
              <p>{content.howItWorks}</p>
            </div>

            <div className="content-card highlight-card" data-level={level}>
              <h3>
                <Lightbulb size={15} /> {content.highlightLabel}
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                className="sim-btn primary"
                style={{ justifyContent: 'center', padding: '10px 10px' }}
                onClick={() => setTab('plate')}
              >
                <Layers size={15} /> Schnitt & Explosion
              </button>
              <button
                type="button"
                className="sim-btn"
                style={{ justifyContent: 'center', padding: '10px 10px' }}
                onClick={() => setTab('animation')}
              >
                <PlayCircle size={15} /> Funktions-Simulation
              </button>
            </div>
          </>
        )}

        {tab === 'plate' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" className={`sim-btn ${plateMode === '3d' ? 'primary' : ''}`} onClick={() => setPlateMode('3d')}>
                3D-Explosion (CAD)
              </button>
              <button type="button" className={`sim-btn ${plateMode === '2d' ? 'primary' : ''}`} onClick={() => setPlateMode('2d')}>
                2D-Schnitt-Tafel
              </button>
            </div>
            {plateMode === '3d' ? (
              <Exploded3DViewer plateId={plateId} level={level} organId={organ.id} sex={sex} />
            ) : (
              <PlateRenderer plateId={plateId} level={level} organId={organ.id} />
            )}
          </div>
        )}

        {tab === 'animation' && (
          <AnimationRenderer animationId={animId} level={level} />
        )}

        {tab === 'processes' && (
          <>
            <div>
              <h3 style={{ margin: '0 0 10px', fontSize: '0.9rem' }}>Wichtige Abläufe</h3>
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
              <h3>Begriffe auf Level „{LEVEL_LABELS[level].name}“</h3>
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
              <h3>Vernetzte Organe & Strukturen</h3>
              <div className="related-pills">
                {organ.relatedIds
                  .filter((id) => Boolean(ORGAN_MAP[id]))
                  .map((rid) => {
                    const rel = ORGAN_MAP[rid];
                    const rColor =
                      theme === 'dark' ? SYSTEM_MAP[rel.systemId].color : SYSTEM_MAP[rel.systemId].colorLight;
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

        {tab === 'quiz' && (
          <div className="content-card">
            <h3>Kurz-Quiz · {LEVEL_LABELS[level].name}</h3>
            <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{content.quiz.question}</p>

            <div className="quiz-options">
              {content.quiz.options.map((opt, idx) => {
                const isCorrect = idx === content.quiz.correctIndex;
                const isChosen = selectedAnswer === idx;
                let cls = 'quiz-option';
                if (selectedAnswer !== null) {
                  if (isCorrect) cls += ' correct';
                  else if (isChosen) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(idx)}
                  >
                    {selectedAnswer !== null && isCorrect && (
                      <CheckCircle2 size={16} style={{ color: 'var(--accent-success)', flexShrink: 0 }} />
                    )}
                    {selectedAnswer !== null && isChosen && !isCorrect && (
                      <XCircle size={16} style={{ color: 'var(--accent-danger)', flexShrink: 0 }} />
                    )}
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div
                className={`quiz-feedback ${
                  selectedAnswer === content.quiz.correctIndex ? 'correct' : 'wrong'
                }`}
              >
                <strong>
                  {selectedAnswer === content.quiz.correctIndex ? 'Richtig beantwortet! ' : 'Fast! '}
                </strong>
                {content.quiz.explanation}
                <div style={{ marginTop: 10 }}>
                  <button type="button" className="sim-btn" onClick={() => setSelectedAnswer(null)}>
                    Nochmal versuchen
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
