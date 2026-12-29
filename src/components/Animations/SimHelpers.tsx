import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

export const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5] as const;
export type SimSpeed = (typeof SPEED_OPTIONS)[number];

/** Generous reading dwell time (in seconds at 1x speed) for stepped educational phases. */
export const DEFAULT_STEP_DWELL_SECONDS = 8;

/** Smooth 60 FPS animation clock with dt clamping (prevents jumps after tab switches). */
export function useSimClock(playing: boolean, speed: number, baseFreq = 1) {
  const [time, setTime] = useState(0);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current == null) {
        lastRef.current = now;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastRef.current) / 1000));
      lastRef.current = now;
      setTime((prev) => prev + dt * speed * baseFreq);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, baseFreq]);

  return { time, setTime };
}

/**
 * Unified 60 FPS step controller with generous reading dwell (>= 7.5 s at 1x),
 * progress ratio 0..1 inside the current step, and auto-pause whenever the user
 * picks a step manually so they can read calmly without getting rushed.
 */
export function useSteppedAutoPlay(
  stepCount: number,
  initialStep = 0,
  initialAuto = true,
  dwellSeconds = DEFAULT_STEP_DWELL_SECONDS,
  speed: number = 1,
) {
  const [step, setStep] = useState(initialStep);
  const [auto, setAuto] = useState(initialAuto);
  const [progress, setProgress] = useState(0); // 0..1 within current step
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!auto || stepCount <= 1) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = Math.min(0.05, Math.max(0, (now - lastRef.current) / 1000));
      lastRef.current = now;
      setProgress((prev) => {
        const next = prev + (dt * speed) / dwellSeconds;
        if (next >= 1) {
          setStep((s) => (s + 1) % stepCount);
          return 0;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, stepCount, dwellSeconds, speed]);

  const selectStep = (idx: number) => {
    const safe = ((idx % stepCount) + stepCount) % stepCount;
    setAuto(false); // auto-pause so reader can inspect calmly
    setStep(safe);
    setProgress(0);
  };

  const prevStep = () => selectStep(step - 1);
  const nextStep = () => selectStep(step + 1);
  const toggleAuto = () => {
    setAuto((a) => !a);
    lastRef.current = null;
  };

  return { step, setStep, auto, setAuto, progress, setProgress, selectStep, prevStep, nextStep, toggleAuto };
}

interface SimStepBarProps {
  labels: string[];
  activeIndex: number;
  progress?: number; // 0..1 shown inside active pill when auto-playing
  auto: boolean;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleAuto: () => void;
  dwellHint?: string;
}

export const SimStepBar: React.FC<SimStepBarProps> = ({
  labels,
  activeIndex,
  progress = 0,
  auto,
  onSelect,
  onPrev,
  onNext,
  onToggleAuto,
  dwellHint,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      background: 'var(--bg-panel)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-sm)',
      padding: '8px 10px',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
      <button
        type="button"
        className="sim-btn"
        style={{ padding: '4px 8px', fontSize: '0.73rem' }}
        onClick={onPrev}
        aria-label="Vorheriger Schritt"
      >
        <ChevronLeft size={13} /> Zurück
      </button>
      <button
        type="button"
        className={`sim-btn ${auto ? 'primary' : ''}`}
        style={{ padding: '4px 9px', fontSize: '0.73rem' }}
        onClick={onToggleAuto}
        aria-label={auto ? 'Auto-Ablauf pausieren' : 'Auto-Ablauf starten'}
      >
        {auto ? <Pause size={12} /> : <Play size={12} />}
        {auto ? 'Pause' : 'Auto-Ablauf'}
      </button>
      <button
        type="button"
        className="sim-btn"
        style={{ padding: '4px 8px', fontSize: '0.73rem' }}
        onClick={onNext}
        aria-label="Nächster Schritt"
      >
        Weiter <ChevronRight size={13} />
      </button>
      <span style={{ marginLeft: 'auto', fontSize: '0.71rem', color: 'var(--text-muted)' }}>
        {auto
          ? dwellHint ?? 'Läuft ruhig weiter (Klick auf Phase pausiert)'
          : 'Pausiert · Klicke frei durch alle Schritte'}
      </span>
    </div>

    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
      {labels.map((label, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={label}
            type="button"
            className={`sim-btn ${isActive ? 'primary' : ''}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              fontSize: '0.72rem',
              padding: '4px 9px',
            }}
            onClick={() => onSelect(idx)}
          >
            {isActive && auto && (
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  height: 3,
                  width: `${Math.min(100, Math.max(0, progress * 100)).toFixed(1)}%`,
                  background: 'rgba(255, 255, 255, 0.85)',
                  transition: 'width 0.08s linear',
                }}
              />
            )}
            {label}
          </button>
        );
      })}
    </div>
  </div>
);

interface PlaybackControlsProps {
  playing: boolean;
  onTogglePlay: () => void;
  speed: SimSpeed;
  onSpeedChange: (speed: SimSpeed) => void;
  speeds?: readonly SimSpeed[];
  children?: React.ReactNode;
}

export const SimPlaybackBar: React.FC<PlaybackControlsProps> = ({
  playing,
  onTogglePlay,
  speed,
  onSpeedChange,
  speeds = SPEED_OPTIONS,
  children,
}) => (
  <div className="sim-controls" style={{ justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
      <button
        className="sim-btn primary"
        type="button"
        onClick={onTogglePlay}
        aria-label={playing ? 'Animation pausieren' : 'Animation starten'}
      >
        {playing ? <Pause size={13} /> : <Play size={13} />}
        {playing ? 'Pause' : 'Start'}
      </button>
      <div
        role="group"
        aria-label="Wiedergabegeschwindigkeit"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
      >
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginRight: 2 }}>Tempo:</span>
        {speeds.map((sp) => (
          <button
            key={sp}
            type="button"
            className={`sim-btn ${speed === sp ? 'primary' : ''}`}
            style={{ padding: '4px 7px', fontSize: '0.71rem', fontFamily: 'var(--font-mono)' }}
            onClick={() => onSpeedChange(sp)}
          >
            {sp}×
          </button>
        ))}
      </div>
    </div>
    {children}
  </div>
);

export interface SimContextContent {
  what: Record<KnowledgeLevel, string>;
  why: Record<KnowledgeLevel, string>;
  controls: Record<KnowledgeLevel, string>;
}

interface SimContextBoxProps {
  level: KnowledgeLevel;
  accent?: string;
  content: SimContextContent;
}

export const SimContextBox: React.FC<SimContextBoxProps> = ({ level, accent = 'var(--accent-primary)', content }) => (
  <div
    className="sim-note"
    style={{
      borderLeft: `3px solid ${accent}`,
      display: 'grid',
      gap: 7,
      padding: '10px 12px',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-primary)' }}>
      <Info size={13} style={{ color: accent, flexShrink: 0 }} />
      <span>Kontext & Verständnis</span>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 9, fontSize: '0.78rem', lineHeight: 1.54 }}>
      <div>
        <strong style={{ color: 'var(--text-primary)' }}>Was passiert? </strong>
        <span>{content.what[level]}</span>
      </div>
      <div>
        <strong style={{ color: 'var(--text-primary)' }}>Warum wichtig? </strong>
        <span>{content.why[level]}</span>
      </div>
      <div>
        <strong style={{ color: 'var(--text-primary)' }}>Steuerung: </strong>
        <span>{content.controls[level]}</span>
      </div>
    </div>
  </div>
);
