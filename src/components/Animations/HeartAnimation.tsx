import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const HeartAnimation: React.FC<Props> = ({ level }) => {
  const [bpm, setBpm] = useState(72);
  const [playing, setPlaying] = useState(true);
  const [phase, setPhase] = useState(0); // 0..1

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => (p + dt * (bpm / 60)) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bpm, playing]);

  const atriumContract = phase > 0.05 && phase < 0.22;
  const ventricleContract = phase > 0.25 && phase < 0.55;
  const aScale = atriumContract ? 0.91 : 1.03;
  const vScale = ventricleContract ? 0.89 : 1.04;
  const avValvesOpen = !ventricleContract;
  const semiValvesOpen = ventricleContract;

  const beatPhaseName =
    level === 'grundschule'
      ? ventricleContract
        ? 'Auspressen! (Blut geht auf Reise)'
        : atriumContract
        ? 'Kammern füllen sich!'
        : 'Kurze Pause & Auftanken'
      : ventricleContract
      ? 'Systole (Austreibungsphase)'
      : atriumContract
      ? 'Vorhofsystole (Restfüllung)'
      : 'Diastole (Füllungsphase)';

  const flowDur = `${Math.max(0.5, 60 / bpm).toFixed(2)}s`;

  // Simple ECG path synced to phase
  const ecgX = 20 + phase * 320;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{level === 'grundschule' ? 'Die lebendige Herz-Pumpe' : level === 'matura' ? 'Herzzyklus, Klappen & EKG' : 'Hämodynamik & Erregungsleitung'}</h4>
          <span>{beatPhaseName}</span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: '#f87171', fontSize: '0.95rem' }}>{bpm} BPM</strong>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 230" role="img" aria-label="Interaktive Herz-Animation">
          {/* Blood flow pathways */}
          <path d="M56 176 L56 64 Q56 42 82 42 L134 42" fill="none" stroke="#3b82f6" strokeWidth="10" strokeLinecap="round" opacity="0.28" />
          <path
            d="M56 176 L56 64 Q56 42 82 42 L134 42"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="4"
            strokeDasharray="6 10"
            className={playing ? 'flow-line' : ''}
            style={{ animationDuration: flowDur }}
          />
          <path d="M134 42 L134 80" fill="none" stroke="#3b82f6" strokeWidth="6" />

          {/* To lungs (top center-left) */}
          <path d="M148 112 L148 24 L95 24" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
          {/* From lungs (oxygenated) */}
          <path d="M265 24 L216 24 L216 80" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
          <path
            d="M265 24 L216 24 L216 80"
            fill="none"
            stroke="#f87171"
            strokeWidth="4"
            strokeDasharray="6 10"
            className={playing ? 'flow-line' : ''}
            style={{ animationDuration: flowDur }}
          />

          {/* Aorta out to body */}
          <path d="M204 114 Q204 42 254 42 L306 42 Q320 42 320 64 L320 176" fill="none" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" opacity="0.28" />
          <path
            d="M204 114 Q204 42 254 42 L306 42 Q320 42 320 64 L320 176"
            fill="none"
            stroke="#fca5a5"
            strokeWidth="4"
            strokeDasharray="6 10"
            className={playing ? 'flow-line' : ''}
            style={{ animationDuration: flowDur }}
          />

          {/* Heart Outer Frame */}
          <g>
            {/* Right Atrium (viewer left) */}
            <g transform={`translate(136 92) scale(${aScale}) translate(-136 -92)`} style={{ transition: 'transform 0.12s ease' }}>
              <rect x="112" y="70" width="54" height="44" rx="18" fill="#2563eb" stroke="#93c5fd" strokeWidth="2.5" />
              <text x="139" y="96" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                {level === 'grundschule' ? 'Re. Vorhof' : 'RA'}
              </text>
            </g>

            {/* Left Atrium (viewer right) */}
            <g transform={`translate(224 92) scale(${aScale}) translate(-224 -92)`} style={{ transition: 'transform 0.12s ease' }}>
              <rect x="194" y="70" width="54" height="44" rx="18" fill="#dc2626" stroke="#fca5a5" strokeWidth="2.5" />
              <text x="221" y="96" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                {level === 'grundschule' ? 'Li. Vorhof' : 'LA'}
              </text>
            </g>

            {/* Right Ventricle */}
            <g transform={`translate(142 152) scale(${vScale}) translate(-142 -152)`} style={{ transition: 'transform 0.12s ease' }}>
              <path d="M110 120 L174 120 L174 182 Q142 198 118 176 Z" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2.5" />
              <text x="144" y="156" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                {level === 'grundschule' ? 'Re. Kammer' : 'RV'}
              </text>
            </g>

            {/* Left Ventricle (thicker wall) */}
            <g transform={`translate(216 152) scale(${vScale}) translate(-216 -152)`} style={{ transition: 'transform 0.12s ease' }}>
              <path d="M186 120 L252 120 L240 184 Q206 206 186 184 Z" fill="#b91c1c" stroke="#fca5a5" strokeWidth="4.2" />
              <text x="216" y="156" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                {level === 'grundschule' ? 'Li. Kammer' : 'LV'}
              </text>
            </g>

            {/* Septum */}
            <rect x="176" y="72" width="8" height="114" rx="4" fill="#9f1239" />

            {/* AV Valves */}
            <line x1="122" y1="118" x2={avValvesOpen ? 132 : 142} y2={avValvesOpen ? 128 : 118} stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="164" y1="118" x2={avValvesOpen ? 154 : 144} y2={avValvesOpen ? 128 : 118} stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="196" y1="118" x2={avValvesOpen ? 206 : 216} y2={avValvesOpen ? 128 : 118} stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="238" y1="118" x2={avValvesOpen ? 228 : 218} y2={avValvesOpen ? 128 : 118} stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />

            {/* Semilunar glow indicator */}
            <circle cx="148" cy="64" r="5" fill={semiValvesOpen ? '#fde047' : '#64748b'} />
            <circle cx="206" cy="64" r="5" fill={semiValvesOpen ? '#fde047' : '#64748b'} />
          </g>

          {/* Labels */}
          <text x="52" y="196" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="600">
            {level === 'grundschule' ? 'Vom Körper (O₂-arm)' : 'V. cava (O₂-arm)'}
          </text>
          <text x="316" y="196" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="600">
            {level === 'grundschule' ? 'Zum Körper (O₂-reich)' : 'Aorta (O₂-reich)'}
          </text>
          <text x="95" y="14" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">← Zur Lunge</text>
          <text x="265" y="14" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="600">Aus Lunge →</text>

          {/* SA Node spark */}
          {phase < 0.14 && <circle cx="122" cy="80" r="8" fill="#facc15" opacity="0.85" />}
        </svg>
      </div>

      {/* ECG strip for Matura / Uni */}
      {level !== 'grundschule' && (
        <div className="sim-stage" style={{ padding: '6px 10px' }}>
          <svg viewBox="0 0 360 58" aria-label="Live EKG-Kurve">
            <line x1="20" y1="36" x2="340" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
            <path
              d="M20 36 L65 36 Q74 24 83 36 L102 36 L110 42 L119 10 L128 48 L136 36 L168 36 Q186 18 204 36 L248 36 Q256 26 266 36 L286 36 L293 42 L302 10 L311 48 L319 36 L340 36"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1={ecgX} y1="6" x2={ecgX} y2="52" stroke="#facc15" strokeWidth="2" opacity="0.8" />
            <text x="74" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="8">P</text>
            <text x="119" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="8">QRS</text>
            <text x="186" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="8">T</text>
          </svg>
        </div>
      )}

      <div className="sim-controls">
        <button className="sim-btn primary" type="button" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? 'Pause' : 'Start'}
        </button>
        <div className="sim-control-group">
          <span>Puls:</span>
          <input type="range" min={45} max={160} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 52 }}>{bpm} bpm</span>
        </div>
        <button className="sim-btn" type="button" onClick={() => setBpm(65)}>Ruhe</button>
        <button className="sim-btn" type="button" onClick={() => setBpm(135)}>Sport</button>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Blaues Blut holt sich in der Lunge neuen Sauerstoff und kommt rot wieder zurück. Die gelben Striche sind die Herzklappen – sie klappen im Takt auf und zu!'}
        {level === 'matura' &&
          'Die linke Herzkammer (LV) hat eine deutlich dickere Muskelwand, um den hohen Widerstand des Körperkreislaufs zu überwinden. Im EKG entspricht P der Vorhof-, QRS der Kammererregung und T der Repolarisation.'}
        {level === 'uni' &&
          'Elektrische Erregung startet am Sinusknoten (gelber Impuls, If-Kanäle). Beachte die gegenläufige Klappenöffnung: AV-Klappen (Trikuspidal-/Mitralklappe) schließen zu Beginn der isovolumetrischen Kontraktion (1. Herzton), Taschenklappen bei Beginn der Entspannung (2. Herzton).'}
      </div>
    </div>
  );
};
