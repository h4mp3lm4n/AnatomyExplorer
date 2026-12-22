import React, { useEffect, useState } from 'react';
import { Activity, Apple } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const EndocrineAnimation: React.FC<Props> = ({ level }) => {
  const [glucose, setGlucose] = useState(90); // mg/dL (normal 70–100)
  const [hormone, setHormone] = useState<'balanced' | 'insulin' | 'glucagon'>('balanced');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGlucose((g) => {
        if (Math.abs(g - 90) <= 2) {
          setHormone('balanced');
          return 90;
        }
        if (g > 90) {
          setHormone('insulin');
          return g - 2.5;
        }
        setHormone('glucagon');
        return g + 2.5;
      });
    }, 280);
    return () => window.clearInterval(timer);
  }, []);

  const barPct = Math.max(5, Math.min(100, ((glucose - 40) / 140) * 100));
  const statusColor =
    glucose > 115 ? '#f59e0b' : glucose < 70 ? '#38bdf8' : '#34d399';

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>Blutzucker-Hormonregelkreis</h4>
          <span>
            Aktives Hormon:{' '}
            <strong style={{ color: hormone === 'insulin' ? '#c084fc' : hormone === 'glucagon' ? '#fb923c' : '#34d399' }}>
              {hormone === 'insulin' ? 'Insulin (senkt)' : hormone === 'glucagon' ? 'Glukagon (erhöht)' : 'Gleichgewicht'}
            </strong>
          </span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: statusColor }}>{Math.round(glucose)} mg/dL</strong>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 170" aria-label="Insulin und Glukagon Regelkreis">
          {/* Blood glucose bar */}
          <rect x="30" y="20" width="300" height="22" rx="11" fill="var(--bg-panel)" stroke="var(--border-strong)" />
          <rect x="94" y="20" width="66" height="22" fill="#34d399" opacity="0.25" />
          <rect x="32" y="22" width={(barPct / 100) * 296} height="18" rx="9" fill={statusColor} style={{ transition: 'width 0.25s ease' }} />
          <text x="128" y="54" textAnchor="middle" fill="#34d399" fontSize="8">Normal (70–100)</text>

          {/* Pancreas box */}
          <rect x="28" y="82" width="118" height="58" rx="12" fill="#c084fc" fillOpacity="0.16" stroke="#c084fc" strokeWidth="2" />
          <text x="87" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Bauchspeicheldrüse</text>
          <text x="87" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
            {hormone === 'insulin' ? 'β-Zellen → Insulin!' : hormone === 'glucagon' ? 'α-Zellen → Glukagon!' : 'misst Blutzucker'}
          </text>

          {/* Arrow */}
          <line x1="150" y1="111" x2="210" y2="111" stroke={hormone === 'insulin' ? '#c084fc' : hormone === 'glucagon' ? '#fb923c' : 'var(--border-strong)'} strokeWidth="5" strokeDasharray="6 6" className={hormone !== 'balanced' ? 'flow-line' : ''} />

          {/* Liver & Muscle */}
          <rect x="214" y="82" width="118" height="58" rx="12" fill="#fb923c" fillOpacity="0.14" stroke="#fb923c" strokeWidth="2" />
          <text x="273" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontWeight="700">Leber & Muskeln</text>
          <text x="273" y="122" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
            {hormone === 'insulin' ? 'Zucker speichern' : hormone === 'glucagon' ? 'Glykogen abgeben' : 'ruhiger Speicher'}
          </text>
        </svg>
      </div>

      <div className="sim-controls">
        <button className="sim-btn primary" type="button" onClick={() => setGlucose((g) => Math.min(175, g + 55))}>
          <Apple size={14} /> Mahlzeit essen (+Glukose)
        </button>
        <button className="sim-btn" type="button" onClick={() => setGlucose((g) => Math.max(48, g - 35))}>
          <Activity size={14} /> Sport treiben (−Glukose)
        </button>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Klicke auf „Mahlzeit essen“! Sofort schickt die Bauchspeicheldrüse Insulin los, das den Zucker wie mit einem Schlüssel in Leber und Muskeln sperrt.'}
        {level === 'matura' &&
          'Typisches Beispiel negativer Rückkopplung: Insulin wirkt anabol (Glykogenaufbau) und senkt Glukose; Glukagon wirkt katabol (Glykogenabbau) und hebt den Spiegel.'}
        {level === 'uni' &&
          'GLUT2/ATP/K_ATP-vermittelte Insulinsekretion triggert GLUT4-Translokation über PI3K/Akt. Glukagon steigert über G_s/cAMP/PKA die Glykogenphosphorylase und Gluconeogenese in Hepatozyten.'}
      </div>
    </div>
  );
};
