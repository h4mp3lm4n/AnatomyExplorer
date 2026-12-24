import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { KnowledgeLevel } from '../../types/anatomy';

interface Props {
  level: KnowledgeLevel;
}

/** Smooth asymmetric Gaussian helper for realistic Lead-II ECG synthesis */
function ecgVoltage(p: number): number {
  const g = (c: number, w: number, a: number) => a * Math.exp(-Math.pow((p - c) / w, 2));
  // P-wave (atrial depolarization, ~0.09 s, rounded)
  const P = g(0.16, 0.036, 0.14);
  // Flat isoelectric PR-segment (AV-node delay ~0.16 s)
  // Sharp QRS complex (~0.09 s total)
  const Q = g(0.285, 0.009, -0.11);
  const R = g(0.305, 0.011, 1.0);
  const S = g(0.326, 0.011, -0.25);
  // Flat ST-segment (ventricular plateau)
  // Asymmetric T-wave (slower upslope, steeper downslope)
  const dt = p - 0.54;
  const tWidth = dt < 0 ? 0.068 : 0.044;
  const T = 0.30 * Math.exp(-Math.pow(dt / tWidth, 2));
  return P + Q + R + S + T;
}

/** Realistic Left Ventricular pressure (0–120 mmHg) synced to ECG phase 0..1 */
function lvPressure(p: number): number {
  if (p < 0.14) return 6; // passive filling
  if (p < 0.24) return 6 + 6 * Math.sin(((p - 0.14) / 0.10) * Math.PI); // atrial kick
  if (p < 0.30) return 6;
  if (p < 0.35) return 6 + ((p - 0.30) / 0.05) * 76; // isovolumetric contraction (S1!)
  if (p < 0.57) return 82 + 38 * Math.sin(((p - 0.35) / 0.22) * Math.PI); // systolic ejection
  if (p < 0.64) return 88 * Math.pow(1 - (p - 0.57) / 0.07, 1.6); // isovolumetric relaxation (S2!)
  return 6;
}

/** Realistic Aortic pressure (80–120 mmHg) with authentic dicrotic notch at S2 */
function aorticPressure(p: number): number {
  if (p < 0.35) return 80 + (1 - p / 0.35) * 14; // diastolic runoff
  if (p < 0.57) return 80 + 40 * Math.sin(((p - 0.35) / 0.22) * Math.PI); // systolic rise
  if (p < 0.60) return 96 - ((p - 0.57) / 0.03) * 8; // drop to dicrotic notch
  if (p < 0.64) return 88 + Math.sin(((p - 0.60) / 0.04) * Math.PI) * 5.5; // dicrotic rebound (valve snap!)
  return 94 - ((p - 0.64) / 0.36) * 14; // exponential diastolic decay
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
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * (bpm / 60)) % 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bpm, playing]);

  // Precompute clinical Lead-II ECG (2 full beats across x=16..384)
  const ecgPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 260; i++) {
      const t = i / 260;
      const x = 16 + t * 368;
      const beatP = (t * 2) % 1;
      const y = 66 - ecgVoltage(beatP) * 44;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Precompute Wiggers LV + Aortic pressure curves (2 beats)
  const { lvPath, aoPath } = useMemo(() => {
    const lv: string[] = [];
    const ao: string[] = [];
    for (let i = 0; i <= 260; i++) {
      const t = i / 260;
      const x = 16 + t * 368;
      const beatP = (t * 2) % 1;
      const lvy = 84 - (lvPressure(beatP) / 130) * 68;
      const aoy = 84 - (aorticPressure(beatP) / 130) * 68;
      lv.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${lvy.toFixed(1)}`);
      ao.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${aoy.toFixed(1)}`);
    }
    return { lvPath: lv.join(' '), aoPath: ao.join(' ') };
  }, []);

  const cursorX = 16 + (phase * 0.5) * 368;
  const atriumContract = phase >= 0.14 && phase <= 0.25;
  const isoContract = phase >= 0.30 && phase < 0.35;
  const ejection = phase >= 0.35 && phase < 0.57;
  const isoRelax = phase >= 0.57 && phase < 0.64;
  const avValvesOpen = !isoContract && !ejection && !isoRelax;
  const semiValvesOpen = ejection;
  const s1Active = phase >= 0.29 && phase <= 0.35;
  const s2Active = phase >= 0.56 && phase <= 0.62;

  const vScale = isoContract || ejection ? 0.91 : 1.02;
  const aScale = atriumContract ? 0.92 : 1.02;

  // Conduction system spark progression
  const saFire = phase >= 0.08 && phase < 0.17;
  const avFire = phase >= 0.18 && phase < 0.28;
  const hisFire = phase >= 0.28 && phase < 0.32;
  const purkFire = phase >= 0.30 && phase < 0.38;

  const phaseLabel =
    level === 'grundschule'
      ? ejection
        ? 'Auspressen! (Blut fließt los)'
        : atriumContract
        ? 'Vorhöfe drücken nach'
        : s1Active
        ? 'BUM! (Segelklappen zu)'
        : s2Active
        ? 'TACK! (Taschenklappen zu)'
        : 'Entspannen & Füllen'
      : isoContract
      ? 'Anspannungsphase (isovolumetrisch · S1 „Lub“)'
      : ejection
      ? 'Austreibungsphase (Systole · Aortenklappe offen)'
      : isoRelax
      ? 'Entspannungsphase (isovolumetrisch · S2 „Dub“)'
      : atriumContract
      ? 'Vorhofsystole (P-Welle · Restfüllung)'
      : 'Füllungsphase (Diastole · AV-Klappen offen)';

  const flowDur = `${Math.max(0.45, 60 / bpm).toFixed(2)}s`;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {level === 'grundschule'
              ? 'Anatomisches Herz & Herzschlag'
              : level === 'matura'
              ? 'Herzzyklus, Ableitung II (EKG) & Klappen'
              : 'Hämodynamik: Erregungsleitung, EKG & Wiggers-Diagramm'}
          </h4>
          <span>{phaseLabel}</span>
        </div>
        <strong style={{ fontFamily: 'var(--font-mono)', color: '#f87171', fontSize: '0.96rem' }}>
          {bpm} BPM {s1Active ? '· S1!' : s2Active ? '· S2!' : ''}
        </strong>
      </div>

      {/* Anatomically Accurate Textbook Heart Cross-Section */}
      <div className="sim-stage" style={{ padding: '6px' }}>
        <svg viewBox="0 0 380 250" role="img" aria-label="Anatomischer Herz-Querschnitt mit Erregungsleitungssystem">
          <defs>
            <linearGradient id="myoWall" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c93b44" />
              <stop offset="100%" stopColor="#6b1118" />
            </linearGradient>
            <linearGradient id="rvWall" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8c232a" />
              <stop offset="100%" stopColor="#4f0d13" />
            </linearGradient>
            <linearGradient id="aortaG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
            <linearGradient id="vcG" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>

          {/* Superior & Inferior Vena Cava */}
          <rect x="86" y="16" width="28" height="72" rx="6" fill="url(#vcG)" />
          <rect x="88" y="164" width="26" height="62" rx="6" fill="url(#vcG)" />
          <text x="16" y="34" fill="#93c5fd" fontSize="8.5" fontWeight="700">V. cava sup.</text>
          <text x="16" y="218" fill="#93c5fd" fontSize="8.5" fontWeight="700">V. cava inf.</text>

          {/* Aortic Arch + 3 Supra-aortic branches */}
          <path d="M188 106 C188 30 246 22 252 64 L250 112" fill="none" stroke="url(#aortaG)" strokeWidth="24" strokeLinecap="round" />
          <line x1="204" y1="42" x2="196" y2="12" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="222" y1="36" x2="222" y2="10" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="240" y1="40" x2="248" y2="12" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <text x="278" y="32" fill="#fca5a5" fontSize="8.5" fontWeight="700">Arcus aortae</text>

          {/* Pulmonary Trunk bifurcating */}
          <path d="M172 114 C172 78 216 66 286 78" fill="none" stroke="#3b82f6" strokeWidth="16" strokeLinecap="round" />
          <path d="M172 80 L118 76" fill="none" stroke="#2563eb" strokeWidth="12" strokeLinecap="round" />

          {/* Pulmonary Veins (oxygenated entering Left Atrium) */}
          <path d="M274 96 L318 92 M276 112 L318 114" stroke="#ef4444" strokeWidth="9" strokeLinecap="round" />
          <text x="322" y="106" fill="#fca5a5" fontSize="8" fontWeight="700">Vv. pulm.</text>

          {/* Outer Myocardial Pear/Cone Silhouette */}
          <g transform={`translate(194 152) scale(${vScale}) translate(-194 -152)`} style={{ transition: 'transform 0.1s ease-out' }}>
            <path
              d="M114 96 C92 128 108 188 152 214 C196 238 256 234 272 198 C292 152 288 106 254 90 C220 74 148 76 114 96 Z"
              fill="url(#myoWall)"
              stroke="#450a0a"
              strokeWidth="2.5"
            />

            {/* Right Atrium cavity (viewer left) */}
            <g transform={`translate(134 114) scale(${aScale}) translate(-134 -114)`}>
              <path d="M114 102 C118 88 156 90 160 118 C160 132 134 138 116 128 Z" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.2" />
            </g>

            {/* Left Atrium cavity (viewer right) */}
            <g transform={`translate(244 112) scale(${aScale}) translate(-244 -112)`}>
              <path d="M216 106 C222 88 266 90 268 116 C266 130 232 136 216 124 Z" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1.2" />
            </g>

            {/* Right Ventricle cavity (thinner wall) */}
            <path d="M126 136 L180 138 C184 176 172 204 154 202 C132 198 120 166 126 136 Z" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.2" />

            {/* Left Ventricle cavity (surrounded by 3× thicker myocardium!) */}
            <path d="M212 138 L250 136 C256 168 248 202 232 204 C214 204 208 176 212 138 Z" fill="#991b1b" stroke="#fca5a5" strokeWidth="1.2" />

            {/* Muscular Interventricular Septum */}
            <path d="M180 134 L212 134 L208 214 Q196 220 184 212 Z" fill="url(#rvWall)" />

            {/* Animated Tricuspid & Mitral Valve Leaflets + Chordae Tendineae */}
            <g stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round">
              <line x1="128" y1="136" x2={avValvesOpen ? 140 : 152} y2={avValvesOpen ? 152 : 138} />
              <line x1="176" y1="136" x2={avValvesOpen ? 164 : 154} y2={avValvesOpen ? 152 : 138} />
              <line x1="212" y1="136" x2={avValvesOpen ? 222 : 231} y2={avValvesOpen ? 152 : 138} />
              <line x1="248" y1="136" x2={avValvesOpen ? 240 : 233} y2={avValvesOpen ? 152 : 138} />
            </g>
            {/* Chordae Tendineae */}
            <g stroke="#fef3c7" strokeWidth="0.9" opacity="0.72">
              <line x1={avValvesOpen ? 140 : 152} y1={avValvesOpen ? 152 : 138} x2="142" y2="188" />
              <line x1={avValvesOpen ? 240 : 233} y1={avValvesOpen ? 152 : 138} x2="244" y2="188" />
            </g>

            {/* Semilunar Valve indicators */}
            <rect x="164" y="106" width="16" height="5" rx="2.5" fill={semiValvesOpen ? '#facc15' : '#475569'} />
            <rect x="190" y="106" width="16" height="5" rx="2.5" fill={semiValvesOpen ? '#facc15' : '#475569'} />

            {/* Epicardial fat/blood flow dash in LV/RV */}
            {ejection && (
              <>
                <line x1="154" y1="176" x2="170" y2="108" stroke="#93c5fd" strokeWidth="3.5" strokeDasharray="5 6" className="flow-line" style={{ animationDuration: flowDur }} />
                <line x1="230" y1="176" x2="200" y2="108" stroke="#fecaca" strokeWidth="3.5" strokeDasharray="5 6" className="flow-line" style={{ animationDuration: flowDur }} />
              </>
            )}

            {/* === CONDUCTION SYSTEM (Erregungsleitungssystem) === */}
            <circle cx="122" cy="100" r={saFire ? 7 : 4.5} fill={saFire ? '#fef08a' : '#facc15'} opacity={saFire ? 1 : 0.65} />
            <circle cx="176" cy="130" r={avFire ? 6.5 : 4} fill={avFire ? '#fef08a' : '#f59e0b'} opacity={avFire ? 1 : 0.65} />
            <path d="M122 100 Q152 106 176 130" fill="none" stroke={saFire || avFire ? '#fef08a' : '#facc15'} strokeWidth="1.8" opacity="0.8" />
            <line x1="176" y1="130" x2="196" y2="146" stroke={hisFire ? '#fef08a' : '#facc15'} strokeWidth={hisFire ? 3 : 1.8} />
            <path d="M196 146 L186 202 Q156 212 134 176" fill="none" stroke={purkFire ? '#fef08a' : '#facc15'} strokeWidth={purkFire ? 2.6 : 1.4} opacity={purkFire ? 1 : 0.55} />
            <path d="M196 146 L206 202 Q238 214 256 170" fill="none" stroke={purkFire ? '#fef08a' : '#facc15'} strokeWidth={purkFire ? 2.6 : 1.4} opacity={purkFire ? 1 : 0.55} />

            {/* Labels */}
            <text x="136" y="118" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">RA</text>
            <text x="244" y="118" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">LA</text>
            <text x="150" y="176" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">RV</text>
            <text x="232" y="176" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">LV</text>
            <text x="196" y="232" textAnchor="middle" fill="#fecaca" fontSize="7.5" fontWeight="700">
              {level === 'uni' ? 'Linksventrikuläres Myokard (~3× dicker)' : 'Dicke linke Herzwand'}
            </text>
          </g>
        </svg>
      </div>

      {/* Authentic Lead-II ECG Oscilloscope on Millimeter Grid */}
      <div className="sim-stage" style={{ padding: '4px 6px', background: '#1c1012' }}>
        <svg viewBox="0 0 400 94" aria-label="Klinisch korrektes Ableitung-II-EKG auf Millimeterpapier">
          <defs>
            <pattern id="ecgSmall" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(244, 114, 182, 0.14)" strokeWidth="0.6" />
            </pattern>
            <pattern id="ecgBig" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="url(#ecgSmall)" />
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(244, 114, 182, 0.28)" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="400" height="94" fill="url(#ecgBig)" />
          <path d={ecgPath} fill="none" stroke="#34d399" strokeWidth="2.1" strokeLinejoin="round" />
          <line x1={cursorX} y1="4" x2={cursorX} y2="86" stroke="#facc15" strokeWidth="2" opacity="0.9" />
          <text x="46" y="88" fill="#cbd5e1" fontSize="7.5" fontWeight="700">P</text>
          <text x="68" y="88" fill="#cbd5e1" fontSize="7.5" fontWeight="700">QRS</text>
          <text x="114" y="88" fill="#cbd5e1" fontSize="7.5" fontWeight="700">T (asymmetrisch)</text>
          <text x="386" y="13" textAnchor="end" fill="#f9a8d4" fontSize="7.5" fontFamily="monospace">
            Ableitung II · 25 mm/s
          </text>
        </svg>
      </div>

      {/* Synchronized Wiggers Pressure Curves (Matura / Uni) */}
      {level !== 'grundschule' && (
        <div className="sim-stage" style={{ padding: '4px 6px' }}>
          <svg viewBox="0 0 400 96" aria-label="Wiggers Druckkurven Aorta und linker Ventrikel">
            <line x1="16" y1="84" x2="384" y2="84" stroke="var(--border-subtle)" strokeWidth="1" />
            <line x1="16" y1="42" x2="384" y2="42" stroke="var(--border-subtle)" strokeWidth="0.8" strokeDasharray="3 3" />
            <path d={lvPath} fill="none" stroke="#ef4444" strokeWidth="2" />
            <path d={aoPath} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 2" />
            <line x1={cursorX} y1="6" x2={cursorX} y2="86" stroke="#facc15" strokeWidth="1.6" opacity="0.8" />
            <text x="20" y="14" fill="#ef4444" fontSize="7.5" fontWeight="700">— LV-Druck (0–120 mmHg)</text>
            <text x="165" y="14" fill="#f59e0b" fontSize="7.5" fontWeight="700">-- Aorta (80–120 · Inzisur)</text>
            <text x="386" y="14" textAnchor="end" fill="var(--text-muted)" fontSize="7.2" fontFamily="monospace">Wiggers</text>
          </svg>
        </div>
      )}

      <div className="sim-controls" style={{ gap: 6 }}>
        <button className="sim-btn primary" type="button" onClick={() => setPlaying((p) => !p)} style={{ padding: '5px 9px' }}>
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'Pause' : 'Start'}
        </button>
        <div className="sim-control-group" style={{ minWidth: 120 }}>
          <input type="range" min={45} max={160} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)', minWidth: 44, fontSize: '0.72rem' }}>{bpm} bpm</span>
        </div>
        <button className="sim-btn" type="button" onClick={() => setBpm(65)} style={{ padding: '5px 8px', fontSize: '0.72rem' }}>Ruhe</button>
        <button className="sim-btn" type="button" onClick={() => setBpm(138)} style={{ padding: '5px 8px', fontSize: '0.72rem' }}>Sport</button>
      </div>

      <div className="sim-note">
        {level === 'grundschule' &&
          'Das gelbe Blitz-Netz startet ganz oben am Sinusknoten und lässt zuerst die kleinen Vorhöfe und dann die großen Kammern drücken!'}
        {level === 'matura' &&
          'Klinisches Ableitung-II-EKG: runde P-Welle → flache PR-Strecke (AV-Verzögerung) → spitzer QRS-Komplex → flache ST-Strecke → asymmetrische T-Welle. Im Wiggers-Diagramm zeigt der kleine Knick (Inzisur) den Schluss der Aortenklappe!'}
        {level === 'uni' &&
          'Synchronisation aus Erregungsleitung (SA→AV→His→Tawara→Purkinje), QRS (~90 ms), isovolumetrischer Kontraktion (S1) & Relaxation (S2) sowie dikroter Inzisur in der Aorten-Druckkurve bei ~90 mmHg.'}
      </div>
    </div>
  );
};
