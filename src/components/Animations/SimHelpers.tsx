import React, { useEffect, useRef, useState } from 'react';
import { Info, Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

export const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5] as const;
export type SimSpeed = (typeof SPEED_OPTIONS)[number];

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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 8, fontSize: '0.77rem', lineHeight: 1.48 }}>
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
