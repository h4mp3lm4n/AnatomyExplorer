import React, { useEffect, useRef, useState } from 'react';
import { Activity, Apple } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
}

export const EndocrineAnimation: React.FC<Props> = ({ level }) => {
  const [glucose, setGlucose] = useState(90); // mg/dL (normal 70–100)
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(1);
  const lastRef = useRef<number | null>(null);

  // Smooth 60 FPS exponential negative-feedback homeostasis toward 90 mg/dL
  useEffect(() => {
    if (!playing) {
      lastRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = Math.min(0.05, Math.max(0, (now - lastRef.current) / 1000));
      lastRef.current = now;
      setGlucose((g) => {
        const diff = g - 90;
        if (Math.abs(diff) < 0.4) return 90;
        return g - diff * Math.min(1, dt * 0.42 * speed);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const hormone: 'balanced' | 'insulin' | 'glucagon' =
    glucose > 96 ? 'insulin' : glucose < 84 ? 'glucagon' : 'balanced';

  const barPct = Math.max(5, Math.min(100, ((glucose - 40) / 140) * 100));
  const statusColor =
    glucose > 115 ? '#f59e0b' : glucose < 70 ? '#38bdf8' : '#34d399';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Blutzucker-Hormonregelkreis (Insulin & Glukagon)</h4>
          <span>
            Aktives Hormon:{' '}
            <strong style={{ color: hormone === 'insulin' ? '#c084fc' : hormone === 'glucagon' ? '#fb923c' : '#34d399' }}>
              {hormone === 'insulin' ? 'Insulin (senkt Blutzucker)' : hormone === 'glucagon' ? 'Glukagon (hebt Blutzucker)' : 'Gleichgewicht'}
            </strong>
          </span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: statusColor }}>{Math.round(glucose)} mg/dL</strong>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 400 176" aria-label="Insulin und Glukagon Regelkreis">
          <defs>
            <linearGradient id="pancreasBoxGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6b21a8" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="liverBoxGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#9a3412" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Blood glucose bar */}
          <rect x="30" y="20" width="340" height="24" rx="12" fill="var(--bg-panel)" stroke="var(--border-strong)" />
          <rect x="103" y="20" width="74" height="24" fill="#34d399" opacity="0.24" />
          <rect x="32" y="22" width={(barPct / 100) * 336} height="20" rx="10" fill={statusColor} />
          <text x="140" y="57" textAnchor="middle" fill="#34d399" fontSize="8.2" fontWeight="700">Normalbereich (70–100 mg/dL)</text>

          {/* Pancreas box */}
          <rect x="28" y="84" width="134" height="62" rx="12" fill="url(#pancreasBoxGrad)" stroke="#c084fc" strokeWidth="2.2" />
          <text x="95" y="109" textAnchor="middle" fill="var(--text-primary)" fontSize="10.2" fontWeight="700">Bauchspeicheldrüse</text>
          <text x="95" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
            {hormone === 'insulin' ? 'β-Zellen → Insulin!' : hormone === 'glucagon' ? 'α-Zellen → Glukagon!' : 'misst laufend Blutzucker'}
          </text>

          {/* Signal arrow */}
          <line
            x1="166"
            y1="115"
            x2="234"
            y2="115"
            stroke={hormone === 'insulin' ? '#c084fc' : hormone === 'glucagon' ? '#fb923c' : 'var(--border-strong)'}
            strokeWidth="5"
            strokeDasharray="6 6"
            className={hormone !== 'balanced' ? 'flow-line' : ''}
          />

          {/* Liver & Muscle */}
          <rect x="238" y="84" width="134" height="62" rx="12" fill="url(#liverBoxGrad)" stroke="#fb923c" strokeWidth="2.2" />
          <text x="305" y="109" textAnchor="middle" fill="var(--text-primary)" fontSize="10.2" fontWeight="700">Leber & Muskeln</text>
          <text x="305" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
            {hormone === 'insulin' ? 'Zucker als Glykogen speichern' : hormone === 'glucagon' ? 'Glykogen zu Glukose abbauen' : 'ruhiger Energiespeicher'}
          </text>
        </svg>
      </div>

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((p) => !p)} speed={speed} onSpeedChange={setSpeed}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button className="sim-btn primary" type="button" onClick={() => setGlucose((g) => Math.min(178, g + 58))}>
            <Apple size={13} /> Mahlzeit (+Glukose)
          </button>
          <button className="sim-btn" type="button" onClick={() => setGlucose((g) => Math.max(46, g - 38))}>
            <Activity size={13} /> Sport (−Glukose)
          </button>
        </div>
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#c084fc"
        content={{
          what: {
            grundschule: 'Nach dem Essen schickt die Bauchspeicheldrüse Insulin los, das Zucker in Leber und Muskeln speichert. Beim Sport holt Glukagon ihn wieder heraus!',
            matura: 'Negative Rückkopplung hält den Blutzucker eng zwischen 70 und 100 mg/dL: Insulin wirkt anabol (senkt), Glukagon wirkt katabol (erhöht).',
            uni: 'GLUT2/ATP/K_ATP-vermittelte Insulinsekretion triggert GLUT4-Translokation (PI3K/Akt). Glukagon steigert über G_s/cAMP/PKA Glykogenolyse und Gluconeogenese.'
          },
          why: {
            grundschule: 'Dein Gehirn braucht immer gleichmäßig viel Energie — weder zu viel Zucker noch zu wenig ist gesund.',
            matura: 'Versagt die Insulinbildung (Typ-1-Diabetes) oder die Rezeptorwirkung (Typ-2-Diabetes), bleibt der Blutzucker dauerhaft erhöht.',
            uni: 'Chronische Hyperglykämie führt über Glykierung (HbA1c) zu Mikro- und Makroangiopathie; schwere Hypoglykämie gefährdet akut das ZNS.'
          },
          controls: {
            grundschule: 'Klicke auf „Mahlzeit“ oder „Sport“ und schau zu, wie der Balken automatisch zurück in den grünen Bereich wandert!',
            matura: 'Teste beide Extreme und beobachte, welches Hormon in den Langerhans-Inseln jeweils die Gegenregulation startet.',
            uni: 'Variiere das Tempo, um die Dämpfungskurve der hormonellen Homöostase nach Störgrößen (Nahrungsaufnahme / Belastung) zu beobachten.'
          }
        }}
      />
    </div>
  );
};
