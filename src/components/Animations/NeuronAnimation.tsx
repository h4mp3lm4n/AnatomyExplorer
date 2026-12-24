import React, { useEffect, useMemo, useState } from 'react';
import { Zap } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

/** Realistic Action Potential curve (mV) from resting -70 mV -> +30 mV -> -85 mV -> -70 mV */
function actionPotentialMv(p: number): number {
  if (p < 0.14) return -70;
  if (p < 0.22) return -70 + ((p - 0.14) / 0.08) * 15; // slow depolarization to threshold -55 mV
  if (p < 0.30) return -55 + ((p - 0.22) / 0.08) * 85; // rapid Na+ influx overshoot to +30 mV
  if (p < 0.46) return 30 - ((p - 0.30) / 0.16) * 115; // K+ efflux repolarization to -85 mV
  if (p < 0.72) return -85 + ((p - 0.46) / 0.26) * 15; // after-hyperpolarization recovery
  return -70;
}

export const NeuronAnimation: React.FC<Props> = ({ level }) => {
  const [firing, setFiring] = useState(false);
  const [progress, setProgress] = useState(0);

  const trigger = () => {
    setProgress(0);
    setFiring(true);
  };

  useEffect(() => {
    if (!firing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      setProgress((p) => {
        const next = p + dt * 0.48;
        if (next >= 1) {
          setFiring(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [firing]);

  const apPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160;
      const x = 32 + t * 316;
      const mv = actionPotentialMv(t);
      const y = 76 - ((mv + 90) / 130) * 62;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const impulseX = progress < 0.72 ? 52 + (progress / 0.72) * 204 : 256;
  const neurotransmitterPhase = progress >= 0.72;
  const ntOffset = Math.max(0, Math.min(1, (progress - 0.72) / 0.28));
  const apX = 32 + progress * 316;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{level === 'grundschule' ? 'Nerven-Blitz & Botenstoffe' : 'Saltatorische Leitung & Aktionspotential'}</h4>
          <span>
            {firing
              ? neurotransmitterPhase
                ? 'Synaptische Übertragung (Exozytose)'
                : `Membranpotential: ${Math.round(actionPotentialMv(progress))} mV`
              : 'Ruhepotential (−70 mV) · Bereit'}
          </span>
        </div>
        <button className="sim-btn primary" type="button" onClick={trigger}>
          <Zap size={14} /> Reiz auslösen
        </button>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 156" aria-label="Nervenzelle und Synapse Animation">
          <g stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" fill="none">
            <path d="M18 52 L44 76" />
            <path d="M14 78 L42 78" />
            <path d="M20 106 L44 86" />
          </g>
          <circle cx="52" cy="78" r="22" fill="#eab308" fillOpacity="0.28" stroke="#facc15" strokeWidth="2.4" />
          <line x1="74" y1="78" x2="256" y2="78" stroke="#facc15" strokeWidth="5.5" />
          {[94, 148, 202].map((mx, i) => (
            <rect key={i} x={mx} y="65" width="38" height="26" rx="11" fill="#38bdf8" fillOpacity="0.34" stroke="#7dd3fc" strokeWidth="2" />
          ))}
          {firing && progress < 0.72 && (
            <g>
              <circle cx={impulseX} cy="78" r="13" fill="#facc15" opacity="0.45" />
              <circle cx={impulseX} cy="78" r="6.5" fill="#fef08a" />
            </g>
          )}
          <path d="M250 78 Q258 50 274 52 Q284 78 274 104 Q258 106 250 78 Z" fill="#eab308" fillOpacity="0.35" stroke="#facc15" strokeWidth="2.2" />
          <rect x="282" y="38" width="24" height="80" fill="var(--accent-primary-soft)" opacity="0.5" rx="4" />
          {[58, 72, 84, 96].map((ny, i) => (
            <circle key={i} cx={neurotransmitterPhase ? 270 + ntOffset * 40 : 268} cy={ny} r="3.8" fill={neurotransmitterPhase ? '#34d399' : '#a78bfa'} />
          ))}
          <path d="M308 42 Q320 78 308 114 L342 114 L342 42 Z" fill={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#475569'} fillOpacity="0.38" stroke={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#94a3b8'} strokeWidth="2" />
          <text x="326" y="81" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">
            {neurotransmitterPhase && ntOffset > 0.7 ? 'EPSP!' : 'Ziel'}
          </text>
          <text x="166" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="8.2">Myelinscheide & Ranvier-Schnürringe</text>
        </svg>
      </div>

      {/* Live Action Potential Voltage Graph */}
      <div className="sim-stage" style={{ padding: '4px 6px' }}>
        <svg viewBox="0 0 360 88" aria-label="Aktionspotential Spannungskurve in Millivolt">
          <line x1="32" y1="60" x2="348" y2="60" stroke="var(--border-subtle)" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="32" y1="20" x2="348" y2="20" stroke="var(--border-subtle)" strokeWidth="0.9" strokeDasharray="3 3" />
          <path d={apPath} fill="none" stroke="#facc15" strokeWidth="2.2" />
          <line x1={apX} y1="8" x2={apX} y2="78" stroke="#38bdf8" strokeWidth="1.8" opacity={firing ? 0.9 : 0.35} />
          <text x="28" y="22" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">+30</text>
          <text x="28" y="54" textAnchor="end" fill="#fb923c" fontSize="7.2">−55</text>
          <text x="28" y="69" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">−70</text>
          <text x="135" y="14" fill="#facc15" fontSize="7.4" fontWeight="700">Na⁺-Einstrom</text>
          <text x="188" y="34" fill="#38bdf8" fontSize="7.4" fontWeight="700">K⁺-Ausstrom</text>
          <text x="235" y="82" fill="var(--text-muted)" fontSize="7">Hyperpolarisation (−85 mV)</text>
        </svg>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Klicke auf „Reiz auslösen“: Das Signal schießt durch das Kabel und die Kurve zeigt, wie stark die elektrische Welle kurz ansteigt!'}
        {level === 'matura' &&
          'Alles-oder-Nichts-Gesetz: Wird die Schwelle (−55 mV) erreicht, öffnen spannungsgesteuerte Na⁺-Kanäle → Depolarisation bis +30 mV → Repolarisation durch K⁺-Ausstrom.'}
        {level === 'uni' &&
          'Nach dem Overshoot inaktivieren Naᵥ-Kanäle (absolute Refraktärzeit); verzögerte Kᵥ-Öffnung bewirkt die Nachhyperpolarisation bis nahe E_K ≈ −85 mV.'}
      </div>
    </div>
  );
};
