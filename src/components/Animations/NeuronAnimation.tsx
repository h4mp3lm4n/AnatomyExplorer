import React, { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

export const NeuronAnimation: React.FC<Props> = ({ level }) => {
  const [firing, setFiring] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1

  const trigger = () => {
    setProgress(0);
    setFiring(true);
  };

  useEffect(() => {
    if (!firing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((p) => {
        const next = p + dt * 0.55;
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

  // Saltatory jump position
  const impulseX =
    progress < 0.72
      ? 52 + (progress / 0.72) * 204
      : 256;
  const neurotransmitterPhase = progress >= 0.72;
  const ntOffset = Math.max(0, Math.min(1, (progress - 0.72) / 0.28));

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>{level === 'grundschule' ? 'Nerven-Blitz & Botenstoffe' : 'Saltatorische Leitung & Synapse'}</h4>
          <span>
            {firing
              ? neurotransmitterPhase
                ? level === 'grundschule'
                  ? 'Botenstoffe springen rüber!'
                  : 'Exozytose im synaptischen Spalt'
                : level === 'grundschule'
                ? 'Signal saust durch die Leitung!'
                : 'Aktionspotential springt von Schnürring zu Schnürring'
              : 'Bereit – löse einen Reiz aus'}
          </span>
        </div>
        <button className="sim-btn primary" type="button" onClick={trigger}>
          <Zap size={14} /> Reiz auslösen
        </button>
      </div>

      <div className="sim-stage">
        <svg viewBox="0 0 360 190" aria-label="Nervenzelle und Synapse Animation">
          {/* Dendrites & Soma */}
          <g stroke="#facc15" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M18 68 L44 90" />
            <path d="M14 96 L42 96" />
            <path d="M20 124 L44 104" />
          </g>
          <circle cx="52" cy="96" r="22" fill="#eab308" fillOpacity="0.28" stroke="#facc15" strokeWidth="2.5" />
          <circle cx="52" cy="96" r="8" fill="#fef08a" opacity="0.65" />

          {/* Axon */}
          <line x1="74" y1="96" x2="256" y2="96" stroke="#facc15" strokeWidth="6" />

          {/* Myelin sheaths */}
          {[94, 148, 202].map((mx, i) => (
            <g key={i}>
              <rect x={mx} y="82" width="38" height="28" rx="12" fill="#38bdf8" fillOpacity="0.32" stroke="#7dd3fc" strokeWidth="2" />
            </g>
          ))}

          {/* Action potential pulse */}
          {firing && progress < 0.72 && (
            <g>
              <circle cx={impulseX} cy="96" r="14" fill="#facc15" opacity="0.45" />
              <circle cx={impulseX} cy="96" r="7" fill="#fef08a" />
            </g>
          )}

          {/* Presynaptic terminal */}
          <path d="M250 96 Q258 68 274 70 Q284 96 274 122 Q258 124 250 96 Z" fill="#eab308" fillOpacity="0.35" stroke="#facc15" strokeWidth="2.2" />

          {/* Synaptic cleft */}
          <rect x="282" y="54" width="24" height="84" fill="var(--accent-primary-soft)" opacity="0.5" rx="4" />

          {/* Neurotransmitters */}
          {[76, 90, 102, 114].map((ny, i) => {
            const cx = neurotransmitterPhase ? 270 + ntOffset * 40 : 268;
            return (
              <circle
                key={i}
                cx={cx}
                cy={ny}
                r="4"
                fill={neurotransmitterPhase ? '#34d399' : '#a78bfa'}
                opacity={neurotransmitterPhase ? 1 : 0.75}
              />
            );
          })}

          {/* Postsynaptic membrane */}
          <path d="M308 58 Q320 96 308 134 L342 134 L342 58 Z" fill={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#475569'} fillOpacity="0.38" stroke={neurotransmitterPhase && ntOffset > 0.7 ? '#34d399' : '#94a3b8'} strokeWidth="2.2" />
          <text x="326" y="99" textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontWeight="700">
            {neurotransmitterPhase && ntOffset > 0.7 ? 'EPSP!' : 'Ziel'}
          </text>

          {/* Labels */}
          <text x="52" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">
            {level === 'grundschule' ? 'Zellkörper' : 'Soma'}
          </text>
          <text x="166" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">
            {level === 'grundschule' ? 'Isolierschicht' : 'Myelinscheide & Ranvier-Schnürringe'}
          </text>
          <text x="294" y="45" textAnchor="middle" fill="#34d399" fontSize="8">
            {level === 'grundschule' ? 'Spalt' : 'Synaptischer Spalt'}
          </text>
        </svg>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Klicke auf „Reiz auslösen“! Der Blitz hüpft rasend schnell über die blauen Schutzpolster. Am Ende schickt die Zelle grüne Boten-Kügelchen über die kleine Lücke zur nächsten Zelle.'}
        {level === 'matura' &&
          'Dank der Myelinscheide springt das Aktionspotential saltatorisch von Schnürring zu Schnürring (bis 120 m/s). An der Synapse wird das elektrische Signal chemisch über Neurotransmitter übertragen.'}
        {level === 'uni' &&
          'Spannungsabhängige Naᵥ-Kanäle konzentrieren sich an den Ranvier-Knoten. Im Terminal triggert Ca²⁺-Einstrom (P/Q-Typ) via SNARE-Komplex die Vesikelexozytose in den ~20–30 nm breiten synaptischen Spalt.'}
      </div>
    </div>
  );
};
