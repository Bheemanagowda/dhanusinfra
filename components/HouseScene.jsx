/**
 * Time-lapse construction scene (viewBox 800 × 600). The house never moves —
 * Hero.jsx only changes what is visible, stage by stage:
 *   00 Plan            data-blueprint
 *   01 Foundation      data-pit, data-footing, data-backfill, data-plinth, data-pile, data-worker, data-crane
 *   02 Pillars & slabs data-col, data-rebar, data-slab
 *   03 Walls           data-scaffold, data-brick, data-parapet, data-rail
 *   04 Windows & doors data-window
 *   05 Paint & finish  data-paint, data-shadow, data-landscape, data-sunset
 *   06 Interiors       data-facade (fades = cutaway), data-rooms, data-dusk, data-light
 * Without JavaScript / with reduced motion it renders as the finished house.
 */

const cols = [170, 300, 430, 560, 670];
const bays = [
  [178, 292],
  [308, 422],
  [438, 552],
  [568, 662],
];
const levels = { g: [320, 486], f: [160, 306] };
const paint = [
  ['#F2EEE6', '#F2EEE6'],
  ['#F2EEE6', '#3A3833'],
  ['#9C6B47', '#F2EEE6'],
  ['#F2EEE6', '#F2EEE6'],
];
const windows = [
  { x: 200, y: 360, w: 70, h: 80 },
  { x: 335, y: 390, w: 60, h: 96, door: true },
  { x: 448, y: 346, w: 96, h: 124 },
  { x: 585, y: 360, w: 60, h: 80 },
  { x: 200, y: 195, w: 70, h: 72 },
  { x: 330, y: 195, w: 70, h: 72 },
  { x: 448, y: 180, w: 96, h: 110 },
  { x: 585, y: 180, w: 60, h: 126 },
];
// room light positions [x, y]
const lights = [
  [235, 352], [365, 352], [495, 352], [615, 352],
  [235, 192], [365, 192], [495, 192], [615, 192],
];

const mast = Array.from({ length: 20 }, (_, i) => `${i % 2 ? 90 : 72},${500 - i * 22.6}`).join(' ');
const jib = Array.from({ length: 26 }, (_, i) => `${90 + i * 22},${i % 2 ? 72 : 58}`).join(' ');

function Worker({ x, y, flip = false }) {
  return (
    <g data-worker opacity="0" transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <line x1="-2" y1="0" x2="-3" y2="-11" stroke="#2B2A26" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="2" y1="0" x2="3" y2="-11" stroke="#2B2A26" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="-5" y="-24" width="10" height="14" rx="2" fill="#FF5A1F" />
      <line x1="4" y1="-21" x2="10" y2="-14" stroke="#8B5A3C" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="0" cy="-28" r="4" fill="#8B5A3C" />
      <path d="M-5 -29a5 5 0 0 1 10 0z" fill="#FFB000" />
    </g>
  );
}

export default function HouseScene({ className = '' }) {
  const L = { className: 'bp', pathLength: 1 };

  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="Time-lapse illustration of a two-storey home being built, from plan to finished interiors"
    >
      <defs>
        <pattern id="brick" width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#B8623C" />
          <path d="M0 .5H24M0 6.5H24M12 0V6M6 6V12M18 6V12" stroke="#E3D3BF" strokeWidth="1" />
        </pattern>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B7D3E1" />
          <stop offset="1" stopColor="#EEF1EC" />
        </linearGradient>
        <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E99A6C" />
          <stop offset="1" stopColor="#F7DEC2" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9DB6C2" />
          <stop offset="0.55" stopColor="#DCE7EB" />
          <stop offset="1" stopColor="#AFC3CC" />
        </linearGradient>
        <linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.12" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <mask id="duskMask">
          <rect width="800" height="600" fill="#fff" />
          <rect x="160" y="146" width="520" height="340" fill="#000" />
        </mask>
        <radialGradient id="warm">
          <stop offset="0" stopColor="#FFD79A" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFD79A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── sky ── */}
      <rect width="800" height="500" fill="url(#sky)" />
      <rect data-sunset opacity="0" width="800" height="500" fill="url(#sunset)" />
      <circle data-sun cx="140" cy="130" r="34" fill="#FFD27A" />
      <g data-cloud fill="#FFFFFF" opacity="0.85">
        <ellipse cx="190" cy="92" rx="46" ry="14" />
        <ellipse cx="220" cy="82" rx="30" ry="14" />
        <ellipse cx="560" cy="58" rx="54" ry="13" />
        <ellipse cx="590" cy="49" rx="30" ry="12" />
      </g>

      {/* ── ground + foundation ── */}
      <rect y="500" width="800" height="100" fill="#CFC2AD" />
      <rect data-pit opacity="0" x="140" y="500" width="560" height="44" fill="#6E5A45" />
      {cols.map((c) => (
        <g key={`ft${c}`} data-footing>
          <rect x={c - 25} y="510" width="50" height="30" fill="#8D877C" />
          <rect x={c - 10} y="500" width="20" height="12" fill="#9A9488" />
        </g>
      ))}
      <rect data-backfill x="140" y="500" width="560" height="44" fill="#CFC2AD" />
      <g data-landscape>
        <rect y="500" width="800" height="100" fill="#9DAB7B" />
        <path d="M335 500H395L440 600H290Z" fill="#DCD2C1" />
        <ellipse cx="420" cy="503" rx="300" ry="8" fill="#000" opacity="0.12" />
      </g>
      <rect data-plinth x="160" y="486" width="520" height="14" fill="#6F6A62" />

      {/* ── interior rooms (behind the facade; revealed in the cutaway) ── */}
      <g data-rooms>
        {/* back walls + floors */}
        {[
          ['#E9E0D0', 178, 320], ['#E4D8C6', 308, 320], ['#EFE6D8', 438, 320], ['#E9E0D0', 568, 320],
          ['#DCE3E0', 178, 160], ['#EFE6D8', 308, 160], ['#E4D8C6', 438, 160], ['#EFE6D8', 568, 160],
        ].map(([fill, x, y], i) => {
          const w = i % 4 === 3 ? 94 : 114;
          const h = y === 320 ? 166 : 146;
          return (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill={fill} />
              <rect x={x} y={y + h - 7} width={w} height="7" fill="#A8794F" />
              <rect x={x} y={y} width={w} height={h} fill="url(#wallShade)" />
            </g>
          );
        })}

        {/* G1 kitchen */}
        <g data-int-item>
          <rect x="214" y="334" width="72" height="24" rx="2" fill="#5F6D4C" />
          <rect x="184" y="384" width="24" height="95" rx="3" fill="#CFD3D4" />
          <rect x="212" y="424" width="76" height="6" fill="#3A3833" />
          <rect x="214" y="430" width="72" height="49" fill="#F2EEE6" />
          <path d="M238 430V479M262 430V479" stroke="#D9D1C3" />
          <rect x="226" y="412" width="16" height="12" rx="2" fill="#24231F" />
        </g>
        {/* G2 staircase */}
        <g data-int-item>
          <path d="M312 479H325V461H338V443H351V425H364V407H377V389H390V371H403V353H418V479Z" fill="#CDBFA9" />
          <path d="M312 479H325V461H338V443H351V425H364V407H377V389H390V371H403V353H418" fill="none" stroke="#24231F" strokeWidth="2" />
          <path d="M318 452L410 330" stroke="#24231F" strokeWidth="2" />
        </g>
        {/* G3 living */}
        <g data-int-item>
          <rect x="470" y="352" width="52" height="36" fill="#24231F" />
          <rect x="474" y="356" width="44" height="28" fill="#F2EEE6" />
          <circle cx="490" cy="370" r="9" fill="#FF5A1F" />
          <rect x="450" y="420" width="90" height="28" rx="7" fill="#3F4B45" />
          <rect x="446" y="442" width="98" height="28" rx="7" fill="#4A5850" />
          <rect x="458" y="425" width="22" height="16" rx="4" fill="#FF5A1F" />
          <rect x="510" y="425" width="22" height="16" rx="4" fill="#E9DFCF" />
          <ellipse cx="495" cy="480" rx="52" ry="4" fill="#DCD0BE" />
        </g>
        {/* G4 dining */}
        <g data-int-item>
          <rect x="584" y="446" width="64" height="5" fill="#24231F" />
          <path d="M590 451V479M642 451V479" stroke="#24231F" strokeWidth="3" />
          <path d="M576 430V479M576 452H590M656 430V479M656 452H642" stroke="#7A5235" strokeWidth="4" />
          <rect x="610" y="434" width="10" height="12" rx="3" fill="#F2EEE6" />
          <line x1="615" y1="320" x2="615" y2="392" stroke="#24231F" />
          <path d="M603 404L609 392H621L627 404Z" fill="#24231F" />
        </g>
        {/* F1 bedroom */}
        <g data-int-item>
          <rect x="208" y="190" width="44" height="28" fill="#F2EEE6" stroke="#24231F" strokeWidth="2" />
          <rect x="190" y="244" width="12" height="55" rx="3" fill="#7A5235" />
          <rect x="196" y="266" width="86" height="22" rx="4" fill="#F2EEE6" />
          <rect x="222" y="266" width="60" height="22" rx="4" fill="#FF5A1F" opacity="0.88" />
          <rect x="202" y="258" width="20" height="10" rx="4" fill="#FFFFFF" />
          <path d="M200 288V299M278 288V299" stroke="#24231F" strokeWidth="3" />
        </g>
        {/* F2 study */}
        <g data-int-item>
          <path d="M318 186H412M318 212H412" stroke="#7A5235" strokeWidth="4" />
          {[322, 330, 338, 346, 380, 388].map((x, i) => (
            <rect key={x} x={x} y={i < 4 ? 168 : 194} width="6" height={i % 2 ? 16 : 18} fill={['#FF5A1F', '#3F4B45', '#C26A3E', '#24231F', '#5F6D4C', '#E9DFCF'][i]} />
          ))}
          <rect x="350" y="244" width="30" height="20" rx="2" fill="#24231F" />
          <rect x="362" y="264" width="6" height="6" fill="#24231F" />
          <rect x="330" y="270" width="72" height="5" fill="#7A5235" />
          <path d="M336 275V299M396 275V299" stroke="#7A5235" strokeWidth="3" />
          <rect x="400" y="262" width="16" height="22" rx="4" fill="#3F4B45" />
        </g>
        {/* F3 lounge */}
        <g data-int-item>
          <rect x="466" y="184" width="58" height="42" fill="#24231F" />
          <rect x="470" y="188" width="50" height="34" fill="#E9DFCF" />
          <path d="M474 216L490 198L502 210L510 202L518 216Z" fill="#5F6D4C" />
          <rect x="452" y="262" width="44" height="34" rx="9" fill="#C26A3E" />
          <rect x="456" y="250" width="36" height="20" rx="8" fill="#B25E35" />
          <line x1="534" y1="214" x2="534" y2="299" stroke="#24231F" strokeWidth="2" />
          <path d="M524 226L528 212H540L544 226Z" fill="#E9DFCF" />
        </g>
        {/* F4 reading corner */}
        <g data-int-item>
          <rect x="578" y="266" width="38" height="30" rx="8" fill="#3F4B45" />
          <rect x="628" y="276" width="20" height="23" rx="3" fill="#C26A3E" />
          <ellipse cx="634" cy="258" rx="7" ry="20" fill="#5F6D4C" transform="rotate(-16 634 258)" />
          <ellipse cx="644" cy="254" rx="6" ry="22" fill="#6F7D5A" transform="rotate(14 644 254)" />
        </g>
      </g>

      {/* ── facade: brick → paint → windows (fades for the cutaway) ── */}
      <g data-facade>
        {bays.map(([a, b]) =>
          Object.entries(levels).map(([lv, [t, btm]]) => (
            <rect key={`br${a}${lv}`} data-brick={lv} x={a} y={t} width={b - a} height={btm - t} fill="url(#brick)" />
          ))
        )}
        {bays.map(([a, b], i) =>
          Object.entries(levels).map(([lv, [t, btm]], k) => (
            <g key={`pt${a}${lv}`} data-paint>
              <rect x={a} y={t} width={b - a} height={btm - t} fill={paint[i][k]} />
              <rect x={a} y={t} width={b - a} height={btm - t} fill="url(#wallShade)" />
            </g>
          ))
        )}
        {windows.map((w, i) =>
          w.door ? (
            <g key={i} data-window>
              <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="2" fill="#7A5235" />
              <path d={`M${w.x + 10} ${w.y + 12}H${w.x + w.w - 10}M${w.x + 10} ${w.y + 40}H${w.x + w.w - 10}`} stroke="#5E3F28" strokeWidth="2" />
              <circle cx={w.x + w.w - 12} cy={w.y + w.h / 2 + 8} r="3" fill="#E8C27A" />
            </g>
          ) : (
            <g key={i} data-window>
              <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="2" fill="#24231F" />
              <rect x={w.x + 4} y={w.y + 4} width={w.w - 8} height={w.h - 8} fill="url(#glass)" />
              <path
                d={`M${w.x + 10} ${w.y + w.h - 10}L${w.x + w.w * 0.45} ${w.y + 10}M${w.x + 22} ${w.y + w.h - 10}L${w.x + w.w * 0.45 + 12} ${w.y + 10}`}
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="3"
              />
              <line x1={w.x + w.w / 2} y1={w.y + 4} x2={w.x + w.w / 2} y2={w.y + w.h - 4} stroke="#24231F" strokeWidth="3" />
              <rect x={w.x - 3} y={w.y + w.h} width={w.w + 6} height="4" fill="#D6D0C4" />
            </g>
          )
        )}
      </g>

      {/* ── structure: columns, rebar, slabs, parapet ── */}
      {cols.map((c) => (
        <rect key={`cg${c}`} data-col="g" x={c - 8} y="320" width="16" height="166" fill="#D6D0C4" />
      ))}
      {cols.map((c) => (
        <rect key={`cf${c}`} data-col="f" x={c - 8} y="160" width="16" height="146" fill="#D6D0C4" />
      ))}
      <g data-rebar="1" opacity="0" stroke="#6B4A36" strokeWidth="1.5">
        {cols.map((c) => (
          <path key={c} d={`M${c - 4} 320V296M${c + 4} 320V296`} />
        ))}
      </g>
      <g data-rebar="2" opacity="0" stroke="#6B4A36" strokeWidth="1.5">
        {cols.map((c) => (
          <path key={c} d={`M${c - 4} 160V136M${c + 4} 160V136`} />
        ))}
      </g>
      <g data-shadow>
        <rect x="160" y="320" width="520" height="12" fill="#000" opacity="0.12" />
        <rect x="160" y="160" width="520" height="10" fill="#000" opacity="0.12" />
      </g>
      <rect data-slab="1" x="150" y="306" width="590" height="14" fill="#2B2A26" />
      <rect data-slab="2" x="150" y="146" width="540" height="14" fill="#2B2A26" />
      <g data-parapet>
        <rect x="150" y="124" width="540" height="22" fill="url(#brick)" />
        <rect data-paint x="150" y="124" width="540" height="22" fill="#F2EEE6" />
      </g>
      <g data-rail>
        <rect x="682" y="268" width="56" height="38" fill="url(#glass)" opacity="0.6" />
        <path d="M682 268H738M682 268V306M696 268V306M710 268V306M724 268V306M738 268V306" stroke="#2B2A26" strokeWidth="2" />
      </g>

      {/* ── landscape ── */}
      <g data-landscape>
        <rect x="92" y="420" width="8" height="80" fill="#5A4632" />
        <circle cx="96" cy="398" r="34" fill="#6F7D5A" />
        <circle cx="72" cy="420" r="24" fill="#5F6D4C" />
        <circle cx="122" cy="424" r="26" fill="#5F6D4C" />
      </g>
      <g data-landscape fill="#6F7D5A">
        <ellipse cx="232" cy="496" rx="42" ry="14" />
        <ellipse cx="612" cy="496" rx="46" ry="15" />
        <rect x="738" y="420" width="4" height="80" fill="#24231F" />
        <rect x="732" y="412" width="16" height="10" rx="2" fill="#24231F" />
      </g>

      {/* ── site activity ── */}
      <g data-pile opacity="0">
        <path d="M14 500Q55 456 104 500Z" fill="#D9B77E" />
        <rect x="712" y="472" width="64" height="28" fill="url(#brick)" />
      </g>
      <g data-scaffold opacity="0" stroke="#A9844F" strokeWidth="2.5" strokeLinecap="round">
        {[146, 236, 326, 416, 506, 596, 694].map((x) => (
          <line key={x} x1={x} y1="500" x2={x} y2="118" />
        ))}
        {[460, 390, 320, 250, 180].map((y) => (
          <line key={y} x1="140" y1={y} x2="700" y2={y} />
        ))}
        <path d="M146 460L236 390M326 460L416 390M506 460L596 390M236 320L326 250M416 320L506 250M596 320L694 250" strokeOpacity="0.7" />
        <path d="M140 322H700M140 180H700" stroke="#7A5235" strokeWidth="5" />
      </g>
      <Worker x={128} y={500} />
      <Worker x={560} y={500} flip />
      <Worker x={380} y={320} />
      <Worker x={250} y={180} flip />

      {/* ── tower crane ── */}
      <g data-crane opacity="0" stroke="#14130F" strokeWidth="1.6" fill="none" strokeLinejoin="round">
        <line x1="72" y1="500" x2="72" y2="70" />
        <line x1="90" y1="500" x2="90" y2="70" />
        <polyline points={mast} strokeOpacity="0.6" />
        <line x1="30" y1="58" x2="640" y2="58" />
        <line x1="90" y1="72" x2="640" y2="72" />
        <polyline points={jib} strokeOpacity="0.6" />
        <polyline points="72,58 81,20 90,58" />
        <line x1="81" y1="20" x2="420" y2="58" />
        <line x1="81" y1="20" x2="34" y2="58" />
        <rect x="30" y="62" width="34" height="22" fill="#14130F" />
        <g data-hook>
          <line x1="400" y1="72" x2="400" y2="132" />
          <rect x="370" y="132" width="60" height="14" fill="#FF5A1F" stroke="none" />
        </g>
      </g>

      {/* ── evening + lights ── */}
      <rect data-dusk opacity="0" width="800" height="600" fill="#16204A" mask="url(#duskMask)" />
      <g data-lights opacity="0">
        {lights.map(([x, y]) => (
          <g key={`${x}${y}`} data-light>
            <circle cx={x} cy={y + 34} r="70" fill="url(#warm)" />
            <line x1={x} y1={y - 32} x2={x} y2={y - 8} stroke="#24231F" />
            <circle cx={x} cy={y - 6} r="4" fill="#FFE7B8" />
          </g>
        ))}
      </g>

      {/* ── blueprint (start) ── */}
      <g data-blueprint opacity="0" stroke="#1F4E79" strokeWidth="1.3" fill="none">
        <line {...L} x1="30" y1="500" x2="770" y2="500" />
        <rect {...L} x="160" y="146" width="520" height="354" />
        <rect {...L} x="150" y="124" width="540" height="22" />
        {[160, 306, 320, 486].map((y) => (
          <line key={y} {...L} x1="150" y1={y} x2={y === 306 || y === 320 ? 740 : 690} y2={y} />
        ))}
        {cols.map((c) => (
          <line key={c} {...L} x1={c} y1="110" x2={c} y2="500" strokeOpacity="0.4" />
        ))}
        {windows.map((w, i) => (
          <rect key={i} {...L} x={w.x} y={w.y} width={w.w} height={w.h} />
        ))}
        <rect {...L} x="680" y="268" width="60" height="52" />
        <g stroke="#FF5A1F">
          <line {...L} x1="160" y1="100" x2="680" y2="100" />
          <line {...L} x1="160" y1="94" x2="160" y2="106" />
          <line {...L} x1="680" y1="94" x2="680" y2="106" />
          <line {...L} x1="760" y1="146" x2="760" y2="500" />
          <line {...L} x1="754" y1="146" x2="766" y2="146" />
          <line {...L} x1="754" y1="500" x2="766" y2="500" />
        </g>
        <g data-bp-text stroke="none" fill="#FF5A1F" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.5">
          <text x="420" y="92" textAnchor="middle">16.00 M</text>
          <text x="778" y="323" textAnchor="middle" transform="rotate(90 778 323)">10.40 M</text>
        </g>
        <g data-bp-text stroke="none" fill="#1F4E79" fontFamily="var(--font-mono)" fontSize="11">
          {cols.map((c, i) => (
            <g key={c}>
              <circle cx={c} cy="562" r="12" fill="#EEF1EC" stroke="#1F4E79" />
              <text x={c} y="566" textAnchor="middle">{'ABCDE'[i]}</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
