import React, { useMemo, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { SimContextBox, SimPlaybackBar, type SimSpeed, useSimClock } from './SimHelpers';

interface Props {
  level: KnowledgeLevel;
  organId?: string;
}

type ReproMode = 'female' | 'male';

// Physiological hormone approximations across day 1..28 (normalized 0..1)
const gauss = (x: number, mu: number, sigma: number) => Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
const estrogenAt = (d: number) => 0.16 + 0.72 * gauss(d, 12.2, 2.2) + 0.42 * gauss(d, 21.5, 3.6);
const progesteroneAt = (d: number) => 0.06 + 0.85 * gauss(d, 21.2, 3.3);
const lhAt = (d: number) => 0.14 + 0.86 * gauss(d, 13.7, 0.95);
const fshAt = (d: number) => 0.25 + 0.22 * gauss(d, 5, 2.5) + 0.45 * gauss(d, 13.8, 1.15) - 0.12 * gauss(d, 22, 3.5);
const endometriumAt = (d: number) => {
  if (d <= 5) return Math.max(0.18, 0.65 - (d - 1) * 0.11);
  if (d <= 14) return 0.2 + ((d - 5) / 9) * 0.45;
  if (d <= 24) return 0.65 + ((d - 14) / 10) * 0.35;
  return 1 - ((d - 24) / 4) * 0.2;
};

export const ReproductiveCycleAnimation: React.FC<Props> = ({ level, organId }) => {
  const [mode, setMode] = useState<ReproMode>(organId === 'fortpflanzung-m' ? 'male' : 'female');
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<SimSpeed>(0.5);
  const [manualDay, setManualDay] = useState(14);
  const { time } = useSimClock(playing, speed, 0.09);

  const day = playing ? 1 + ((((time % 1) + 1) % 1) * 27) : manualDay;
  const dayRound = Math.round(day);
  const phaseLabel =
    day < 5.5
      ? 'Menstruationsphase (Tag 1–5)'
      : day < 13.5
      ? 'Follikelphase (Proliferation)'
      : day < 15.2
      ? 'Eisprung (Ovulation · LH-Peak!)'
      : 'Lutealphase (Gelbkörper)';

  const curvePath = (fn: (d: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 112; i++) {
      const d = 1 + (i / 112) * 27;
      const x = 30 + ((d - 1) / 27) * 364;
      const y = 96 - fn(d) * 76;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const estPath = useMemo(() => curvePath(estrogenAt), []);
  const progPath = useMemo(() => curvePath(progesteroneAt), []);
  const lhPath = useMemo(() => curvePath(lhAt), []);
  const fshPath = useMemo(() => curvePath(fshAt), []);
  const cursorX = 30 + ((day - 1) / 27) * 364;
  const endoH = endometriumAt(day) * 44;

  const malePhase = ((time * 2.2) % 1 + 1) % 1;

  return (
    <div className="sim-card">
      <div className="sim-header">
        <div>
          <h4>
            {mode === 'female'
              ? `Weiblicher Zyklus — Tag ${dayRound} / 28`
              : 'Männliche HPG-Achse & Spermatogenese'}
          </h4>
          <span>
            {mode === 'female' ? phaseLabel : 'Hypothalamus (GnRH) → Hypophyse (LH/FSH) → Leydig- & Sertoli-Zellen'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button type="button" className={`sim-btn ${mode === 'female' ? 'primary' : ''}`} onClick={() => setMode('female')}>
            Weibl. Zyklus
          </button>
          <button type="button" className={`sim-btn ${mode === 'male' ? 'primary' : ''}`} onClick={() => setMode('male')}>
            Spermatogenese
          </button>
        </div>
      </div>

      {mode === 'female' ? (
        <>
          <div className="sim-stage" style={{ flexDirection: 'column', gap: 8 }}>
            {/* Synchronized hormone curves */}
            <svg viewBox="0 0 420 112" aria-label="Hormonkurven FSH LH Östrogen Progesteron">
              {/* Phase shading */}
              <rect x="30" y="12" width="54" height="84" fill="#f43f5e" fillOpacity="0.08" />
              <rect x="200" y="12" width="16" height="84" fill="#facc15" fillOpacity="0.16" />
              <line x1="30" y1="96" x2="394" y2="96" stroke="var(--border-subtle)" strokeWidth="1" />

              <path d={fshPath} fill="none" stroke="#38bdf8" strokeWidth="1.9" />
              <path d={lhPath} fill="none" stroke="#facc15" strokeWidth="2.2" />
              <path d={estPath} fill="none" stroke="#f472b6" strokeWidth="2.2" />
              <path d={progPath} fill="none" stroke="#34d399" strokeWidth="2.2" />

              {/* Playhead */}
              <line x1={cursorX} y1="10" x2={cursorX} y2="98" stroke="#fff" strokeWidth="1.6" strokeDasharray="3 2" />

              {/* Labels */}
              <text x="34" y="108" fill="var(--text-muted)" fontSize="7.2">Tag 1</text>
              <text x="208" y="108" textAnchor="middle" fill="#fde047" fontSize="7.4" fontWeight="700">14 (Ovulation)</text>
              <text x="394" y="108" textAnchor="end" fill="var(--text-muted)" fontSize="7.2">Tag 28</text>

              <g transform="translate(34, 8)" fontSize="7.2" fontWeight="700">
                <text x="0" y="0" fill="#38bdf8">● FSH</text>
                <text x="42" y="0" fill="#facc15">● LH</text>
                <text x="78" y="0" fill="#f472b6">● Östrogen</text>
                <text x="136" y="0" fill="#34d399">● Progesteron</text>
              </g>
            </svg>

            {/* Ovarian follicle + Endometrium synchronized visual */}
            <svg viewBox="0 0 420 96" aria-label="Eibläschen Entwicklung und Gebärmutterschleimhaut">
              {/* Ovary circle showing stage */}
              <rect x="20" y="10" width="166" height="76" rx="12" fill="rgba(244, 114, 182, 0.1)" stroke="#f472b6" strokeWidth="1.4" />
              <text x="103" y="24" textAnchor="middle" fill="#f9a8d4" fontSize="8.2" fontWeight="700">Eierstock (Ovar)</text>
              {day < 13.5 ? (
                <g transform="translate(103, 55)">
                  <circle r={9 + (day / 14) * 14} fill="#fbcfe8" fillOpacity="0.45" stroke="#f472b6" strokeWidth="2" />
                  <circle r="4.5" fill="#fef08a" />
                  <text x="38" y="4" fill="var(--text-secondary)" fontSize="7.6">Follikel reift</text>
                </g>
              ) : day < 15.6 ? (
                <g transform="translate(103, 55)">
                  <circle r="19" fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="18" cy="-8" r="5.5" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="36" y="10" fill="#fde047" fontSize="7.8" fontWeight="700">Eisprung!</text>
                </g>
              ) : (
                <g transform="translate(103, 55)">
                  <circle r={Math.max(7, 17 - (day - 16) * 0.7)} fill="#facc15" fillOpacity="0.58" stroke="#ca8a04" strokeWidth="2" />
                  <text x="34" y="4" fill="#fde68a" fontSize="7.6">Gelbkörper</text>
                </g>
              )}

              {/* Endometrium thickness bar */}
              <rect x="208" y="10" width="192" height="76" rx="12" fill="rgba(52, 211, 153, 0.08)" stroke="#34d399" strokeWidth="1.4" />
              <text x="304" y="24" textAnchor="middle" fill="#6ee7b7" fontSize="8.2" fontWeight="700">Gebärmutterschleimhaut (Endometrium)</text>
              <rect x="226" y={78 - endoH} width="156" height={endoH} rx="5" fill="#e11d48" fillOpacity={day < 5 ? 0.52 : 0.78} />
              <text x="304" y="74" textAnchor="middle" fill="#fff" fontSize="7.6" fontWeight="700">
                {day < 5.5 ? 'Abbau (Blutung)' : day < 14 ? 'Aufbau (Östrogen)' : 'Vorbereitet (Progesteron)'}
              </text>
            </svg>
          </div>

          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {[
              { label: 'Menstruation (Tag 2)', d: 2 },
              { label: 'Follikelphase (Tag 9)', d: 9 },
              { label: 'Eisprung (Tag 14)', d: 14 },
              { label: 'Lutealphase (Tag 21)', d: 21 },
            ].map((b) => (
              <button
                key={b.d}
                type="button"
                className={`sim-btn ${Math.abs(dayRound - b.d) <= 1 ? 'primary' : ''}`}
                style={{ fontSize: '0.73rem', padding: '4px 9px' }}
                onClick={() => {
                  setPlaying(false);
                  setManualDay(b.d);
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="sim-stage">
          <svg viewBox="0 0 420 220" aria-label="Männliche HPG-Achse und Spermatogenese">
            {/* Hypothalamus -> Pituitary -> Testis */}
            <rect x="24" y="18" width="118" height="46" rx="10" fill="rgba(167, 139, 250, 0.2)" stroke="#a78bfa" strokeWidth="1.8" />
            <text x="83" y="38" textAnchor="middle" fill="#ddd6fe" fontSize="9" fontWeight="700">Hypothalamus</text>
            <text x="83" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8">GnRH (pulsatil)</text>

            <rect x="164" y="18" width="114" height="46" rx="10" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="221" y="38" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="700">Hypophyse</text>
            <text x="221" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8">LH & FSH</text>

            <rect x="300" y="18" width="98" height="46" rx="10" fill="rgba(52, 211, 153, 0.2)" stroke="#34d399" strokeWidth="1.8" />
            <text x="349" y="38" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="700">Hoden</text>
            <text x="349" y="52" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8">Leydig / Sertoli</text>

            <line x1="142" y1="41" x2="162" y2="41" stroke="#c4b5fd" strokeWidth="2.5" />
            <line x1="278" y1="41" x2="298" y2="41" stroke="#7dd3fc" strokeWidth="2.5" />

            {/* Spermatogenesis maturation timeline */}
            <rect x="24" y="88" width="374" height="114" rx="12" fill="rgba(15, 23, 42, 0.28)" stroke="var(--border-subtle)" />
            <text x="210" y="106" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="700">Reifung im Samenkanälchen (~74 Tage · Meiose I + II → Spermiogenese)</text>

            {[
              { x: 66, label: 'Spermatogonie', sub: '2n (Mitose)', r: 16, col: '#818cf8' },
              { x: 158, label: 'Spermatozyt', sub: 'Meiose I/II', r: 13, col: '#38bdf8' },
              { x: 254, label: 'Spermatide', sub: '1n (haploid)', r: 10, col: '#2dd4bf' },
              { x: 348, label: 'Spermium', sub: '1n + Geißel', r: 7, col: '#34d399' },
            ].map((st, idx) => (
              <g key={st.label} transform={`translate(${st.x}, 148)`}>
                <circle r={st.r} fill={st.col} fillOpacity="0.65" stroke="#fff" strokeWidth="1.4" />
                {idx === 3 && (
                  <path d={`M7 0 Q${18 + Math.sin(malePhase * Math.PI * 2) * 5} ${Math.cos(malePhase * Math.PI * 2) * 6} 28 0`} fill="none" stroke="#6ee7b7" strokeWidth="2.2" />
                )}
                <text x="0" y="30" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontWeight="700">{st.label}</text>
                <text x="0" y="42" textAnchor="middle" fill="var(--text-muted)" fontSize="7">{st.sub}</text>
              </g>
            ))}

            {/* Animated progression dot */}
            <circle cx={66 + malePhase * 282} cy="148" r="4.5" fill="#facc15" opacity="0.85" />
          </svg>
        </div>
      )}

      <SimPlaybackBar playing={playing} onTogglePlay={() => setPlaying((pl) => !pl)} speed={speed} onSpeedChange={setSpeed}>
        {mode === 'female' && (
          <div className="sim-control-group" style={{ minWidth: 185 }}>
            <span>Zyklustag:</span>
            <input
              type="range"
              min={1}
              max={28}
              step={0.5}
              value={day}
              onChange={(e) => {
                setPlaying(false);
                setManualDay(Number(e.target.value));
              }}
            />
            <span style={{ fontFamily: 'var(--font-mono)', minWidth: 44 }}>Tag {dayRound}</span>
          </div>
        )}
      </SimPlaybackBar>

      <SimContextBox
        level={level}
        accent="#ec4899"
        content={{
          what: {
            grundschule:
              mode === 'female'
                ? 'In etwa 28 Tagen bereitet sich die Gebärmutter auf ein mögliches Baby vor. In der Mitte (Tag 14) springt ein reifes Ei heraus.'
                : 'Gehirn und Hoden arbeiten als Team zusammen und lassen rund um die Uhr neue, winzige Samenzellen heranreifen.',
            matura:
              mode === 'female'
                ? 'FSH lässt den Follikel reifen (Östrogen steigt). Ein steiler LH-Peak löst um Tag 14 den Eisprung aus; danach bildet der Gelbkörper Progesteron.'
                : 'LH steuert die Testosteronbildung in Leydig-Zellen, FSH unterstützt Sertoli-Zellen bei der Spermatogenese (Dauer ~74 Tage).',
            uni:
              mode === 'female'
                ? 'Biphasische Östrogen-Rückkopplung: Hohe anhaltende Estradiolspiegel schalten in der späten Follikelphase auf positive Rückkopplung um → LH-Surge → Ovulation.'
                : 'Pulsatile GnRH-Ausschüttung steuert Gonadotropine; Inhibin B aus Sertoli-Zellen hemmt selektiv FSH, Testosteron hemmt GnRH/LH negativ.'
          },
          why: {
            grundschule: 'Hormone geben genau den richtigen Takt vor, damit Eizelle und Gebärmutter perfekt aufeinander abgestimmt sind.',
            matura: 'Nur das Zusammenspiel von Hypothalamus, Hypophyse und Keimdrüsen ermöglicht Fruchtbarkeit und hormonelle Balance.',
            uni: 'Störungen der HPG-Achse zeigen sich klinisch als Zyklusunregelmäßigkeiten, Anovulation, Hypogonadismus oder Infertilität.'
          },
          controls: {
            grundschule: 'Schiebe den Tages-Regler langsam von Tag 1 bis 28 oder tippe auf „Eisprung“, um zu sehen, was genau passiert!',
            matura: 'Vergleiche den zeitlichen Zusammenhang zwischen LH-Gipfel, Eibläschen-Sprung und Dicke der Gebärmutterschleimhaut.',
            uni: 'Wechsle zwischen weiblichem Zyklus und männlicher Spermatogenese, um Rückkopplungsschleifen der HPG-Achse direkt gegenüberzustellen.'
          }
        }}
      />
    </div>
  );
};
