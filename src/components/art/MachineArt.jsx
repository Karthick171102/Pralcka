import { useId } from 'react'

const STEEL = '#6E797F'
const STEEL_SOFT = '#4A545A'
const STEEL_LIGHT = '#A7B1B6'
const AMBER = '#F2A11D'

const labels = {
  trackJaw: 'Track-mounted jaw crushing unit with grizzly feeder and discharge conveyor',
  trackCone: 'Track-mounted cone crushing unit with feed hopper and discharge conveyor',
  trackVsi: 'Track-mounted vertical shaft impactor with rotor and discharge conveyor',
  wheelJaw: 'Wheeled jaw crushing plant with landing legs and discharge conveyor',
  wheelCone: 'Wheeled cone crushing plant on a transportable chassis',
  wheelVsi: 'Wheeled vertical shaft impactor plant',
  jaw: 'Stationary jaw crusher with motor, flywheel and feed chute',
  cone: 'Stationary cone crusher with feed cone, motor and discharge chute',
  vsi: 'Stationary vertical shaft impactor with rotor and drive motor',
  finewash: 'Sand washing plant with cyclones, dewatering screen and water tank',
  sandrop: 'Compact sand classification and dewatering unit',
  screen: 'Inclined multi-deck vibrating screen with springs and discharge chutes',
  grizzly: 'Grizzly vibrating feeder with hopper, grizzly bars and discharge chute',
  vibro: 'Vibrating pan feeder with springs and drive motor',
}

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={id('body')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#303A40" />
        <stop offset="1" stopColor="#141A1D" />
      </linearGradient>
      <linearGradient id={id('metal')} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#46525A" />
        <stop offset="1" stopColor="#1C2327" />
      </linearGradient>
      <linearGradient id={id('belt')} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#242C31" />
        <stop offset="1" stopColor="#151B1E" />
      </linearGradient>
      <linearGradient id={id('pile')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#B0823A" />
        <stop offset="1" stopColor="#4A3820" />
      </linearGradient>
      <radialGradient id={id('glow')}>
        <stop offset="0" stopColor={AMBER} stopOpacity="0.32" />
        <stop offset="1" stopColor={AMBER} stopOpacity="0" />
      </radialGradient>
      <filter id={id('blur')} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <pattern id={id('hatch')} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.35" />
      </pattern>
    </defs>
  )
}

function Ground({ id, y = 392 }) {
  return (
    <g>
      <ellipse cx="420" cy={y - 8} rx="290" ry="34" fill={`url(#${id('glow')})`} />
      <path d={`M28 ${y} H732`} stroke={STEEL_SOFT} strokeWidth="1.2" />
      <path d={`M28 ${y + 14} H732`} stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="2 8" opacity="0.55" />
      <g stroke={STEEL_SOFT} strokeWidth="1" opacity="0.35">
        {[60, 96, 132, 168, 204].map((x) => (
          <path key={x} d={`M${x} ${y} l-8 10`} />
        ))}
      </g>
      <g stroke={STEEL_SOFT} strokeWidth="1" fill="none" opacity="0.28">
        <path d="M600 392 V356 H668 V320 H720 V292 H760" />
        <path d="M600 392 H760" />
      </g>
    </g>
  )
}

function Wheels({ xs, cy, r = 11 }) {
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x} cy={cy} r={r} fill="#11171A" stroke={STEEL} strokeWidth="1.3" />
          <circle cx={x} cy={cy} r={r - 4} fill="none" stroke={STEEL_SOFT} strokeWidth="1" />
        </g>
      ))}
    </g>
  )
}

function Tracks({ id }) {
  return (
    <g>
      <rect x="126" y="326" width="310" height="52" rx="26" fill="#0D1215" stroke={STEEL_SOFT} strokeWidth="1.4" />
      <rect x="134" y="332" width="294" height="40" rx="20" fill="none" stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="5 5" opacity="0.8" />
      <rect x="138" y="334" width="300" height="50" rx="25" fill="#121A1E" stroke={STEEL} strokeWidth="1.3" />
      <Wheels xs={[168, 206, 244, 282, 320, 358, 396]} cy={359} r={11} />
      <circle cx="154" cy="359" r="16" fill="#11171A" stroke={STEEL} strokeWidth="1.3" />
      <circle cx="424" cy="359" r="16" fill="#11171A" stroke={STEEL} strokeWidth="1.3" />
      <path d="M166 326 V378" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
      <path d="M396 326 V378" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
    </g>
  )
}

function Chassis({ id, x = 160, y = 302, w = 250 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="26" rx="2" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.2" />
      <path d={`M${x + 12} ${y + 8} H${x + w - 12}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.6" />
    </g>
  )
}

function Hopper({ id, x = 176, y = 168, topW = 186, bottomW = 112, height = 104 }) {
  const topLeft = x
  const topRight = x + topW
  const bottomRight = x + topW - (topW - bottomW) / 2
  const bottomLeft = x + (topW - bottomW) / 2
  return (
    <g>
      <path
        d={`M${topLeft} ${y} H${topRight} L${bottomRight} ${y + height} H${bottomLeft} Z`}
        fill={`url(#${id('body')})`}
        stroke={STEEL}
        strokeWidth="1.4"
      />
      <path d={`M${topLeft - 8} ${y} H${topRight + 8}`} stroke={STEEL_LIGHT} strokeWidth="2" opacity="0.7" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${topLeft + 16 + i * 2} ${y + 18 + i * 12} H${topRight - 12 - i * 2}`}
          stroke={STEEL_SOFT}
          strokeWidth="1"
          opacity="0.5"
        />
      ))}
      <g fill="#C39A52" opacity="0.85">
        <path d={`M${topLeft + 34} ${y + 14} l16 -2 -4 12 -13 2 z`} />
        <path d={`M${topLeft + 76} ${y + 10} l22 2 -6 13 -16 -2 z`} />
        <path d={`M${topLeft + 120} ${y + 16} l13 -3 2 11 -14 3 z`} />
      </g>
      <rect x={x + 62} y={y + height} width="96" height="12" rx="2" fill="#242C31" stroke={STEEL_SOFT} strokeWidth="1" />
    </g>
  )
}

function JawBody({ id, x = 322, y = 206 }) {
  return (
    <g>
      <rect x={x} y={y} width="118" height="88" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.4" />
      <path d={`M${x + 10} ${y + 12} V${y + 76}`} stroke={STEEL_SOFT} strokeWidth="1" />
      <path d={`M${x + 26} ${y + 8} V${y + 80}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.8" />
      <path d={`M${x + 84} ${y + 8} V${y + 80}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.8" />
      <rect x={x + 38} y={y + 20} width="30" height="52" rx="1" fill="#0E1417" stroke={STEEL_LIGHT} strokeWidth="1" opacity="0.9" />
      <path d={`M${x + 48} ${y + 28} l10 8 -10 10`} fill="none" stroke={AMBER} strokeWidth="1.4" />
      <circle cx={x + 128} cy={y + 44} r="30" fill="#151C20" stroke={STEEL_LIGHT} strokeWidth="1.5" />
      <circle cx={x + 128} cy={y + 44} r="21" fill="none" stroke={STEEL_SOFT} strokeWidth="1" />
      <circle cx={x + 128} cy={y + 44} r="7" fill={STEEL} />
      <path d={`M${x + 128} ${y + 14} V${y + 74} M${x + 98} ${y + 44} H${x + 158}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.6" />
      <path d={`M${x + 30} ${y + 88} V${y + 104} H${x + 58}`} stroke={STEEL} strokeWidth="1.2" fill="none" />
    </g>
  )
}

function ConeBody({ id, x = 326, y = 202 }) {
  return (
    <g>
      <path d={`M${x + 22} ${y - 22} H${x + 82} L${x + 92} ${y + 4} H${x + 12} Z`} fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.4" />
      <path d={`M${x + 12} ${y + 4} H${x + 92} L${x + 76} ${y + 84} H${x + 28} Z`} fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${x + 18 + i * 2} ${y + 18 + i * 16} H${x + 86 - i * 2}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.55" />
      ))}
      <circle cx={x + 110} cy={y + 34} r="26" fill="#151C20" stroke={STEEL_LIGHT} strokeWidth="1.4" />
      <circle cx={x + 110} cy={y + 34} r="6" fill={STEEL} />
      <path d={`M${x + 96} ${y + 34} H${x + 124}`} stroke={STEEL_SOFT} strokeWidth="1" />
      <path d={`M${x + 30} ${y + 84} L${x + 40} ${y + 100} H${x + 66} L${x + 76} ${y + 84}`} fill="none" stroke={STEEL} strokeWidth="1.2" />
    </g>
  )
}

function VsiBody({ id, x = 330, y = 202 }) {
  return (
    <g>
      <rect x={x} y={y} width="102" height="96" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.4" />
      <rect x={x + 36} y={y - 26} width="28" height="30" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.2" />
      <circle cx={x + 51} cy={y + 50} r="34" fill="#0E1417" stroke={STEEL_LIGHT} strokeWidth="1.4" />
      <circle cx={x + 51} cy={y + 50} r="22" fill="none" stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx={x + 51} cy={y + 50} r="8" fill={AMBER} opacity="0.9" />
      <path d={`M${x + 51} ${y + 16} V${y + 84}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
      <path d={`M${x + 17} ${y + 50} H${x + 85}`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
      <rect x={x + 104} y={y + 28} width="38" height="44" rx="2" fill="#20282D" stroke={STEEL} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${x + 112} ${y + 40 + i * 8} H${x + 134}`} stroke={STEEL_SOFT} strokeWidth="1.4" />
      ))}
    </g>
  )
}

function Conveyor({ id, x1 = 412, y1 = 296, x2 = 654, y2 = 200, belt = 22 }) {
  const rollers = [0.18, 0.38, 0.58, 0.78].map((t) => ({
    x: x1 + (x2 - x1) * t,
    y: y1 + (y2 - y1) * t,
  }))
  return (
    <g>
      <path
        d={`M${x1} ${y1} L${x2} ${y2} L${x2} ${y2 + belt} L${x1} ${y1 + belt} Z`}
        fill={`url(#${id('belt')})`}
        stroke={STEEL} strokeWidth="1.3"
      />
      <path d={`M${x1} ${y1 - 4} L${x2} ${y2 - 4}`} stroke={STEEL_LIGHT} strokeWidth="1.2" opacity="0.7" />
      {rollers.map((r) => (
        <circle key={`${r.x}-${r.y}`} cx={r.x} cy={r.y + 13} r="4" fill="none" stroke={STEEL} strokeWidth="1.2" />
      ))}
      <circle cx={x2} cy={y2 + 11} r="10" fill="#11171A" stroke={STEEL_LIGHT} strokeWidth="1.4" />
      <path d={`M520 ${y1 + (y2 - y1) * 0.55 + 10} V392`} stroke={STEEL} strokeWidth="1.6" />
      <path d={`M594 ${y1 + (y2 - y1) * 0.76 + 8} V392`} stroke={STEEL} strokeWidth="1.6" />
      <path d={`M520 360 L594 300`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.8" />
      <path d={`M520 392 H594`} stroke={STEEL_SOFT} strokeWidth="1" opacity="0.6" />
    </g>
  )
}

function Pile({ id, x = 596, base = 392, w = 118, h = 66, small = false }) {
  return (
    <g>
      <path d={`M${x} ${base} Q${x + w / 2} ${base - h} ${x + w} ${base} Z`} fill={`url(#${id('pile')})`} opacity="0.9" />
      <path d={`M${x} ${base} Q${x + w / 2} ${base - h} ${x + w} ${base}`} fill="none" stroke="#D5A45A" strokeWidth="1" opacity="0.4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={x + 18 + i * (w / 7)}
          cy={base - 8 - (i % 3) * 12}
          r={small ? 1.6 : 2.2}
          fill="#E0B36C"
          opacity="0.6"
        />
      ))}
    </g>
  )
}

function Flow({ d, slow = false, label }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={AMBER}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="7 11"
        className={slow ? 'animate-flow-slow' : 'animate-flow'}
        opacity="0.95"
      />
      <path d={d} fill="none" stroke={AMBER} strokeWidth="6" opacity="0.09" strokeLinecap="round" />
      {label ? (
        <text fontFamily="IBM Plex Mono, monospace" fontSize="7.5" letterSpacing="1.4" fill={STEEL_LIGHT} opacity="0.8">
          {label}
        </text>
      ) : null}
    </g>
  )
}

function Callout({ x, y, text, anchor = 'start' }) {
  return (
    <g>
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8"
        letterSpacing="1.6"
        fill={STEEL_LIGHT}
        opacity="0.85"
      >
        {text}
      </text>
      <path d={`M${x} ${y + 5} v8`} stroke={AMBER} strokeWidth="1" opacity="0.7" />
    </g>
  )
}

function StationaryBase({ id, x = 300, y = 300, w = 160, h = 92 }) {
  return (
    <g>
      <rect x="150" y="376" width="400" height="16" rx="1" fill="#1B2226" stroke={STEEL_SOFT} strokeWidth="1.2" />
      <path d="M150 384 H550" stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="3 6" opacity="0.5" />
      <path d={`M${x + 14} ${y + h} V376 M${x + w - 14} ${y + h} V376`} stroke={STEEL} strokeWidth="1.6" />
      <path d={`M${x + 14} ${y + h - 10} L${x + w - 14} ${y + h}`} stroke={STEEL_SOFT} strokeWidth="1" />
      <path d={`M${x + w - 14} ${y + h - 10} L${x + 14} ${y + h}`} stroke={STEEL_SOFT} strokeWidth="1" />
    </g>
  )
}

function TrackedUnit({ id, body = 'jaw', annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <Tracks id={id} />
      <Chassis id={id} />
      <Hopper id={id} />
      {body === 'jaw' ? <JawBody id={id} /> : null}
      {body === 'cone' ? <ConeBody id={id} /> : null}
      {body === 'vsi' ? <VsiBody id={id} /> : null}
      <Conveyor id={id} />
      <Pile id={id} />
      <Flow
        d={
          body === 'jaw'
            ? 'M246 196 L286 258 L376 262 L420 302 L512 272 L648 208'
            : body === 'cone'
              ? 'M246 196 L300 250 L352 262 L420 302 L512 272 L648 208'
              : 'M246 196 L300 250 L380 252 L420 302 L512 272 L648 208'
        }
      />
      {annotate ? (
        <>
          <Callout x={186} y={148} text="FEED" />
          <Callout x={372} y={178} text={body === 'vsi' ? 'SHAPE' : body === 'cone' ? 'REDUCE' : 'CRUSH'} />
          <Callout x={668} y={152} text="STOCKPILE" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function WheeledUnit({ id, body = 'jaw', annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <g>
        <circle cx="216" cy="352" r="34" fill="#0D1215" stroke={STEEL} strokeWidth="1.5" />
        <circle cx="216" cy="352" r="22" fill="none" stroke={STEEL_SOFT} strokeWidth="1.2" />
        <circle cx="216" cy="352" r="7" fill={STEEL} />
        <circle cx="432" cy="352" r="34" fill="#0D1215" stroke={STEEL} strokeWidth="1.5" />
        <circle cx="432" cy="352" r="22" fill="none" stroke={STEEL_SOFT} strokeWidth="1.2" />
        <circle cx="432" cy="352" r="7" fill={STEEL} />
        <path d="M216 352 H432" stroke={STEEL_SOFT} strokeWidth="1.4" strokeDasharray="4 6" />
      </g>
      <Chassis id={id} x={166} y={296} w={300} />
      <path d="M176 322 V384 H190 V322" fill="none" stroke={STEEL} strokeWidth="1.6" />
      <path d="M468 322 V384 H482 V322" fill="none" stroke={STEEL} strokeWidth="1.6" />
      <path d="M168 384 H196 M460 384 H488" stroke={STEEL} strokeWidth="2" />
      <Hopper id={id} x={186} y={162} topW={176} bottomW={108} height={100} />
      {body === 'jaw' ? <JawBody id={id} x={318} y={200} /> : null}
      {body === 'cone' ? <ConeBody id={id} x={322} y={196} /> : null}
      {body === 'vsi' ? <VsiBody id={id} x={326} y={196} /> : null}
      <Conveyor id={id} x1={404} y1={290} />
      <Pile id={id} />
      <Flow d="M252 190 L292 252 L372 258 L414 296 L512 268 L648 206" />
      {annotate ? (
        <>
          <Callout x={196} y={142} text="FEED" />
          <Callout x={386} y={172} text="CRUSH" />
          <Callout x={668} y={150} text="STOCKPILE" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function StationaryJaw({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <StationaryBase id={id} x={286} y={286} w={190} h={106} />
      <g>
        <rect x="196" y="312" width="84" height="46" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.3" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${210} ${324 + i * 10} H${266}`} stroke={STEEL_SOFT} strokeWidth="1.2" />
        ))}
        <circle cx="300" cy="335" r="14" fill="none" stroke={STEEL} strokeWidth="1.2" />
        <path d="M300 321 L386 268" stroke={STEEL} strokeWidth="2" opacity="0.7" />
        <path d="M300 349 L386 396" stroke={STEEL} strokeWidth="2" opacity="0.5" />
      </g>
      <path d="M348 168 H452 L442 206 H358 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.3" />
      <path d="M366 168 V206 M386 168 V206 M406 168 V206 M426 168 V206" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
      <JawBody id={id} x={316} y={214} />
      <path d="M440 302 L520 302 L520 324 L432 324" fill="#1B2226" stroke={STEEL} strokeWidth="1.2" />
      <Pile id={id} x={530} base={392} w={110} h={54} small />
      <Flow d="M400 182 L400 218 L440 260 L470 300 L540 330 L610 372" slow />
      {annotate ? (
        <>
          <Callout x={352} y={146} text="PRIMARY FEED" />
          <Callout x={480} y={196} text="JAW" />
          <Callout x={642} y={346} text="DISCHARGE" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function StationaryCone({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <StationaryBase id={id} x={296} y={276} w={190} h={116} />
      <path d="M356 170 H444 L436 204 H364 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.3" />
      <ConeBody id={id} x={330} y={214} />
      <g>
        <rect x="206" y="318" width="76" height="42" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.3" />
        <path d="M282 338 H330" stroke={STEEL} strokeWidth="1.4" />
        <circle cx="330" cy="338" r="10" fill="none" stroke={STEEL} strokeWidth="1.2" />
      </g>
      <path d="M420 300 L500 300 L500 322 L412 322" fill="#1B2226" stroke={STEEL} strokeWidth="1.2" />
      <Pile id={id} x={520} base={392} w={110} h={50} small />
      <Flow d="M400 184 L400 220 L420 268 L470 302 L540 338 L606 374" slow />
      {annotate ? (
        <>
          <Callout x={352} y={148} text="SECONDARY FEED" />
          <Callout x={462} y={192} text="CONE" />
          <Callout x={640} y={348} text="DISCHARGE" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function StationaryVsi({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <StationaryBase id={id} x={296} y={274} w={196} h={118} />
      <path d="M352 164 H448 L438 200 H362 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.3" />
      <rect x="378" y="196" width="34" height="28" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
      <VsiBody id={id} x={344} y={214} />
      <g>
        <rect x="214" y="318" width="78" height="42" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.3" />
        <path d="M292 338 H344" stroke={STEEL} strokeWidth="1.4" />
      </g>
      <path d="M446 300 L524 300 L524 322 L438 322" fill="#1B2226" stroke={STEEL} strokeWidth="1.2" />
      <Pile id={id} x={538} base={392} w={104} h={50} small />
      <Flow d="M394 180 L394 214 L420 260 L470 300 L544 338 L612 372" slow />
      {annotate ? (
        <>
          <Callout x={344} y={142} text="TERTIARY FEED" />
          <Callout x={476} y={196} text="ROTOR" />
          <Callout x={648} y={346} text="SAND / AGGREGATE" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function Finewash({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <path d="M150 168 H236 L220 224 H164 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.3" />
      <path d="M158 182 H228" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.6" />
      <path d="M192 224 V244" stroke={STEEL} strokeWidth="3" />
      <rect x="166" y="248" width="182" height="72" rx="3" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.4" />
      <path d="M180 264 H334" stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="4 5" opacity="0.7" />
      <path d="M180 296 H334" stroke={STEEL_SOFT} strokeWidth="1" strokeDasharray="4 5" opacity="0.5" />
      <g>
        <rect x="330" y="176" width="42" height="34" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.3" />
        <path d="M322 210 H382 L364 292 H340 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
        <path d="M346 292 V310" stroke={STEEL} strokeWidth="2" />
        <rect x="404" y="200" width="32" height="26" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
        <path d="M398 226 H444 L430 288 H412 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.3" />
        <path d="M418 288 V306" stroke={STEEL} strokeWidth="2" />
      </g>
      <path d="M348 254 H404" stroke={STEEL} strokeWidth="2" />
      <path d="M348 254 V224 H404" stroke={STEEL} strokeWidth="1.4" fill="none" opacity="0.8" />
      <path d="M346 312 L356 330 M420 306 L428 324" stroke={STEEL_LIGHT} strokeWidth="1.4" />
      <g>
        <path d="M438 320 L654 266 L662 292 L446 346 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
        <path d="M452 324 L650 276" stroke={STEEL_SOFT} strokeWidth="1" />
        <path d="M452 336 L650 288" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.7" />
        <path d="M470 346 V392 M624 300 V392" stroke={STEEL} strokeWidth="1.6" />
        <path d="M470 374 L624 320" stroke={STEEL_SOFT} strokeWidth="1" />
      </g>
      <Pile id={id} x={632} base={392} w={96} h={58} />
      <Flow d="M196 196 L240 240 L300 260 L352 250 L384 260 L452 292 L540 320 L626 366" />
      {annotate ? (
        <>
          <Callout x={150} y={146} text="SAND FEED" />
          <Callout x={392} y={158} text="CLASSIFY" />
          <Callout x={668} y={228} text="DEWATER" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function Sandrop({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <rect x="196" y="330" width="400" height="18" rx="2" fill="#161D21" stroke={STEEL} strokeWidth="1.2" />
      <rect x="196" y="292" width="110" height="40" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
      <path d="M212 304 H290 M212 316 H290" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.6" />
      <g>
        <rect x="338" y="184" width="40" height="34" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.3" />
        <path d="M330 218 H386 L368 302 H348 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
        <path d="M358 302 V330" stroke={STEEL} strokeWidth="2" />
      </g>
      <path d="M306 302 V246 H330" stroke={STEEL} strokeWidth="2" fill="none" />
      <path d="M310 254 H330" stroke={STEEL} strokeWidth="2" />
      <g>
        <path d="M408 300 L600 248 L612 280 L420 332 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
        <path d="M422 304 L596 258" stroke={STEEL_SOFT} strokeWidth="1" />
        <path d="M426 316 L600 270" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.7" />
        <path d="M440 332 V392 M586 286 V392" stroke={STEEL} strokeWidth="1.5" />
      </g>
      <Pile id={id} x={592} base={392} w={100} h={54} />
      <Flow d="M250 210 L300 260 L358 252 L390 292 L470 310 L560 342 L634 370" />
      {annotate ? (
        <>
          <Callout x={232} y={166} text="SLURRY FEED" />
          <Callout x={360} y={158} text="CYCLONE" />
          <Callout x={664} y={230} text="DEWATER" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function ScreenUnit({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <g>
        <path d="M192 258 L556 158 L590 210 L226 310 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.5" />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${212 + i * 6} ${250 - i * 26} L${572 - i * 4} ${160 - i * 26}`}
            stroke={STEEL_LIGHT}
            strokeWidth="1"
            opacity="0.55"
          />
        ))}
        <path d="M206 286 L570 186" stroke={STEEL_SOFT} strokeWidth="1" opacity="0.5" />
        <circle cx="392" cy="236" r="16" fill="#11171A" stroke={STEEL_LIGHT} strokeWidth="1.4" />
        <circle cx="392" cy="236" r="5" fill={STEEL} />
        <path d="M392 252 L392 292" stroke={STEEL} strokeWidth="1.4" />
        <rect x="372" y="292" width="40" height="26" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
      </g>
      <g stroke={STEEL_LIGHT} strokeWidth="1.5" fill="none">
        <path d="M244 300 l-10 12 20 10 -20 10 20 10 -10 12" />
        <path d="M520 240 l-10 12 20 10 -20 10 20 10 -10 12" />
      </g>
      <path d="M240 356 V392 M520 296 V392" stroke={STEEL} strokeWidth="1.6" />
      <path d="M256 322 L520 258" stroke={STEEL} strokeWidth="1.2" opacity="0.7" />
      <g>
        <path d="M300 320 L320 392 M372 306 L392 392 M444 290 L464 392" stroke={STEEL_SOFT} strokeWidth="1.2" opacity="0.7" />
        <Pile id={id} x={286} base={392} w={52} h={30} small />
        <Pile id={id} x={378} base={392} w={56} h={38} small />
        <Pile id={id} x={470} base={392} w={62} h={46} small />
      </g>
      <Flow d="M300 238 L390 220 L470 204 L548 186" slow />
      {annotate ? (
        <>
          <Callout x={188} y={226} text="FEED" />
          <Callout x={430} y={160} text="3-DECK SPLIT" />
          <Callout x={548} y={352} text="PRODUCTS" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function GrizzlyFeeder({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <path d="M154 168 H430 L398 276 H192 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.5" />
      <path d="M168 168 H416" stroke={STEEL_LIGHT} strokeWidth="2" opacity="0.6" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M${184 + i * 32} 176 L${204 + i * 24} 268`}
          stroke={STEEL_LIGHT}
          strokeWidth="1.3"
          opacity="0.7"
        />
      ))}
      <g fill="#C39A52" opacity="0.8">
        <path d="M216 188 l20 -4 -2 14 -20 3 z" />
        <path d="M290 182 l26 2 -6 16 -22 -2 z" />
        <path d="M348 188 l18 -2 2 12 -18 3 z" />
      </g>
      <g stroke={STEEL_LIGHT} strokeWidth="1.5" fill="none">
        <path d="M234 286 l-8 10 16 8 -16 8 16 8 -8 10" />
        <path d="M354 276 l-8 10 16 8 -16 8 16 8 -8 10" />
      </g>
      <path d="M228 330 V392 M352 320 V392" stroke={STEEL} strokeWidth="1.6" />
      <rect x="262" y="290" width="52" height="28" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
      <path d="M286 318 V336" stroke={STEEL} strokeWidth="1.4" />
      <path d="M398 276 L492 276 L492 306 L390 306" fill="#1B2226" stroke={STEEL} strokeWidth="1.3" />
      <path d="M492 290 V392" stroke={STEEL} strokeWidth="1.4" />
      <Pile id={id} x={506} base={392} w={126} h={62} />
      <Flow d="M232 198 L300 250 L390 288 L470 330 L560 370" />
      {annotate ? (
        <>
          <Callout x={168} y={144} text="ROM FEED" />
          <Callout x={330} y={158} text="GRIZZLY" />
          <Callout x={600} y={330} text="TO PRIMARY" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

function VibroFeeder({ id, annotate = false }) {
  return (
    <g>
      <Ground id={id} />
      <path d="M238 268 L520 238 L532 278 L250 308 Z" fill={`url(#${id('body')})`} stroke={STEEL} strokeWidth="1.4" />
      <path d="M246 276 L524 246" stroke={STEEL_LIGHT} strokeWidth="1" opacity="0.6" />
      <g fill="#C39A52" opacity="0.85">
        <path d="M282 268 l22 -3 -3 12 -21 2 z" />
        <path d="M338 262 l18 -2 2 10 -19 3 z" />
        <path d="M400 254 l24 -3 -2 12 -24 2 z" />
      </g>
      <g stroke={STEEL_LIGHT} strokeWidth="1.5" fill="none">
        <path d="M286 308 l-8 10 16 8 -16 8 16 8 -8 10" />
        <path d="M462 284 l-8 10 16 8 -16 8 16 8 -8 10" />
      </g>
      <path d="M280 352 V392 M456 328 V392" stroke={STEEL} strokeWidth="1.6" />
      <rect x="344" y="300" width="52" height="30" rx="2" fill={`url(#${id('metal')})`} stroke={STEEL} strokeWidth="1.2" />
      <path d="M370 330 V340" stroke={STEEL} strokeWidth="1.4" />
      <Pile id={id} x={542} base={392} w={100} h={40} small />
      <Flow d="M272 256 L360 244 L460 230 L540 330 L600 366" slow />
      {annotate ? (
        <>
          <Callout x={250} y={228} text="CONTROLLED FEED" />
          <Callout x={596} y={340} text="TO CRUSHER" anchor="end" />
        </>
      ) : null}
    </g>
  )
}

export default function MachineArt({
  variant = 'trackJaw',
  className,
  annotate = false,
  decorative = false,
}) {
  const rawId = useId()
  const id = (name) => `${rawId.replace(/[:]/g, '')}-${name}`

  const content = (() => {
    switch (variant) {
      case 'trackCone':
        return <TrackedUnit id={id} body="cone" annotate={annotate} />
      case 'trackVsi':
        return <TrackedUnit id={id} body="vsi" annotate={annotate} />
      case 'wheelJaw':
        return <WheeledUnit id={id} body="jaw" annotate={annotate} />
      case 'wheelCone':
        return <WheeledUnit id={id} body="cone" annotate={annotate} />
      case 'wheelVsi':
        return <WheeledUnit id={id} body="vsi" annotate={annotate} />
      case 'jaw':
        return <StationaryJaw id={id} annotate={annotate} />
      case 'cone':
        return <StationaryCone id={id} annotate={annotate} />
      case 'vsi':
        return <StationaryVsi id={id} annotate={annotate} />
      case 'finewash':
        return <Finewash id={id} annotate={annotate} />
      case 'sandrop':
        return <Sandrop id={id} annotate={annotate} />
      case 'screen':
        return <ScreenUnit id={id} annotate={annotate} />
      case 'grizzly':
        return <GrizzlyFeeder id={id} annotate={annotate} />
      case 'vibro':
        return <VibroFeeder id={id} annotate={annotate} />
      default:
        return <TrackedUnit id={id} body="jaw" annotate={annotate} />
    }
  })()

  return (
    <svg
      viewBox="0 0 760 430"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : labels[variant] || labels.trackJaw}
      preserveAspectRatio="xMidYMid meet"
    >
      <Defs id={id} />
      {content}
    </svg>
  )
}
