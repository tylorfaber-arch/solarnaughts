import type { AbilityMeta, UpgradeNode } from '../game/types';

export function RelicCorners({ color = '#D9A441' }: { color?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l opacity-65"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r opacity-65"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l opacity-65"
        style={{ borderColor: color }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r opacity-65"
        style={{ borderColor: color }}
      />
    </>
  );
}

export function SolarnautsLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 470 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Solarnauts"
    >
      {/* Gothic Astrolabe & Consecrated Alien Reliquary Crest */}
      <g transform="translate(2, 3)">
        <polygon
          points="35,2 66,19 66,52 35,69 4,52 4,19"
          fill="#090D18"
          stroke="url(#crestRim)"
          strokeWidth="2.6"
        />
        <polygon
          points="35,7 60,21 60,50 35,64 10,50 10,21"
          fill="none"
          stroke="rgba(251, 191, 36, 0.28)"
          strokeWidth="1"
        />
        <circle cx="35" cy="35.5" r="20.5" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3.5" />
        {/* Cathedral Spear-Cross & Solar Diamond */}
        <path d="M35 8 L35 63 M14 35.5 L56 35.5" stroke="rgba(251, 191, 36, 0.45)" strokeWidth="1.4" />
        <polygon
          points="35,11 50,35.5 35,60 20,35.5"
          fill="url(#solarWordGrad)"
          stroke="#070910"
          strokeWidth="2.4"
        />
        <polygon points="35,19 42.5,35.5 35,49 27.5,35.5" fill="#FEF9C3" />
      </g>

      {/* Engraved Cathedral Serif Wordmark */}
      <text
        x="84"
        y="47"
        fill="#070910"
        stroke="#070910"
        strokeWidth="8"
        strokeLinejoin="round"
        style={{
          fontFamily: "'Cinzel Variable', Georgia, serif",
          fontWeight: 800,
          fontSize: '42px',
          letterSpacing: '0.04em',
        }}
      >
        SOLARNAUTS
      </text>
      <text
        x="84"
        y="47"
        fill="url(#solarWordGrad)"
        style={{
          fontFamily: "'Cinzel Variable', Georgia, serif",
          fontWeight: 800,
          fontSize: '42px',
          letterSpacing: '0.04em',
        }}
      >
        SOLARNAUTS
      </text>

      {/* Hairline Gilded Rule + Clean Craft Subtitle */}
      <line x1="86" y1="55" x2="438" y2="55" stroke="url(#ruleGrad)" strokeWidth="1.2" />
      <text
        x="86"
        y="69"
        fill="#CBD5E1"
        style={{
          fontFamily: "'Plus Jakarta Sans Variable', sans-serif",
          fontWeight: 500,
          fontSize: '11.5px',
          letterSpacing: '0.24em',
        }}
      >
        Battle for the Cathedral
      </text>

      <defs>
        <linearGradient id="solarWordGrad" x1="84" y1="10" x2="84" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="crestRim" x1="4" y1="2" x2="66" y2="69" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="ruleGrad" x1="86" y1="55" x2="438" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SolarCrystalIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon points="12,2 21,12 12,22 3,12" fill="#F59E0B" stroke="#07090F" strokeWidth="2" />
      <polygon points="12,5.5 16.5,12 12,17 7.5,12" fill="#FEF08A" />
    </svg>
  );
}

const sigils: Partial<Record<AbilityMeta['icon'],string>> = {
  frost: 'M4 20L9 9L21 3L15 15L4 20ZM9 9L15 15M4 20L12 12',
  stillwater: 'M12 2V22M3 7L21 17M3 17L21 7M8 5L12 8L16 5M8 19L12 16L16 19M4 11L7 9L7 5M17 19V15L20 13',
  veil: 'M12 2L21 6V11Q20 18 12 22Q4 18 3 11V6ZM12 6V17M7 9L17 14M7 14L17 9',
  coal: 'M12 22C1 21 2 11 7 7L8 12Q14 9 11 2Q22 9 19 17Q17 21 12 22ZM12 21Q8 20 12 14Q17 18 12 21Z',
  kiln: 'M4 18Q7 16 7 10A5 5 0 0 1 17 10Q17 16 20 18ZM10 21H14M12 5V2M3 8L2 12M21 8L22 12',
  temper: 'M2 10H22L17 15H14V18L18 21H6L10 18V15H6ZM8 7L6 4M12 6V2M16 7L18 4',
  pearl: 'M19 10A7 7 0 1 1 5 10A7 7 0 1 1 19 10M9 10Q9 7 12 7M2 13Q4 21 12 21T22 13',
  undertow: 'M22 11Q19 1 8 5T6 20Q12 23 17 18T14 9Q7 8 8 13T13 14',
  choir: 'M2 16Q6 12 12 16T22 16M2 20Q6 16 12 20T22 20M9 12V4L17 2V10M5 12H9M13 10H17',
  piston: 'M2 8H8V16H2ZM8 11H14V13H8M14 5H19V19H14ZM22 8V16',
  ram: 'M2 5L10 12L2 19M10 5L18 12L10 19M22 3V21',
  gate: 'M3 21V5H7V8H10V3H14V8H17V5H21V21H15V15Q12 9 9 15V21Z',
  massShot: 'M2 9H11A6 6 0 1 1 11 15H2M6 12H14',
  invert: 'M4 19H20M12 16V3L6 9M12 3L18 9',
  horizon: 'M4 12A8 8 0 1 1 20 12A8 8 0 1 1 4 12M1 16L23 8',
  glassShot: 'M4 20L6 5L9 15L19 3L14 16L22 14Z',
  fold: 'M8 3L3 12L8 21M16 3L21 12L16 21M8 12H16L12 8',
  mirror: 'M12 2L19 12L12 22L5 12ZM12 2V22',
  worker: 'M6 9L2 5V13L6 15M18 9L22 5V13L18 15M6 12A6 6 0 1 0 18 12A6 6 0 1 0 6 12M11 12H13',
  hive: 'M8 3H16L20 10L16 17H8L4 10ZM8 17L5 22M16 17L19 22M9 10H15',
  restart: 'M12 2V12M7 5A9 9 0 1 0 17 5',
  quill: 'M3 21L21 3L18 13L10 14L13 16Z',
  cull: 'M3 3L12 12L21 3L17 15L12 21L7 15ZM3 20L21 20',
  vault: 'M2 17L12 3L22 17L12 11ZM7 21L12 16L17 21',
  tracer: 'M2 16L22 3L13 19L11 13ZM2 21L8 16M14 6L7 8',
  triangulate: 'M3 5L12 20L21 5ZM12 8L15 10L12 14L9 10ZM3 2V7M21 2V7M9 21H15',
  thrust: 'M12 3L22 12L12 21L15 12ZM10 7L4 12L10 17M1 12H4',
  alt_marrow: 'M3 4L17 18Q22 21 21 12M7 2L21 16M2 9L14 21',
  alt_seraph: 'M2 13L21 3L10 18L9 12ZM15 18H23M19 14V22',
  alt_korak: 'M12 2L16 11L12 16L8 11ZM2 8L5 12L3 17ZM22 8L19 12L21 17ZM12 16V22',
  alt_vorg: 'M11 22L3 3L11 9ZM13 22L21 3L13 9Z',
  alt_bastion: 'M3 17Q7 14 7 8A5 5 0 0 1 17 8Q17 14 21 17ZM10 20H14M2 6V11M22 6V11',
  alt_vexia: 'M2 12Q12 0 22 12Q12 24 2 12ZM12 2V9M12 15V22M9 12H15',
  alt_xylar: 'M3 3L9 6L20 21M21 3L15 6L4 21M3 3L5 9L17 18M21 3L19 9L7 18',
  alt_caldris: 'M5 14L3 8L7 3H17L21 8L19 14L16 15V20H8V15ZM7 9L10 11M17 9L14 11M12 18V21',
  alt_vespra: 'M3 4L8 12L7 5ZM21 4L16 12L17 5ZM12 11Q4 21 12 21Q20 21 12 11Z',
  alt_vale: 'M3 12H6M18 12H21M12 3V6M12 18V21M8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12M5 5L7 7M17 17L19 19',
  alt_ysra: 'M12 21L9 9L12 2L15 9ZM8 19L2 8L7 10ZM16 19L22 8L17 10Z',
  alt_ferren: 'M2 18Q4 6 10 6L8 11L20 3L16 12L22 9L17 18L10 21L12 16Z',
  alt_neris: 'M2 15Q6 4 14 5Q22 6 20 13Q17 7 12 12Q9 18 22 17M2 20Q7 16 12 20M5 3V9M2 6H8',
  alt_oren: 'M3 7H11V17H3ZM11 10H17V14H11ZM17 5H21V19H17Z',
  alt_keth: 'M2 18L21 3L9 20L8 14ZM2 12L9 7M15 17L21 9',
  alt_vhor: 'M3 3L9 9M3 9H9V3M21 3L15 9H21M15 9V3M3 21L9 15H3M9 15V21M21 21L15 15H21M15 15V21',
  alt_silex: 'M9 3L21 12L9 21L14 12ZM3 5L8 12L3 19',
  alt_mote: 'M2 7H8V17H2ZM8 12H14M14 12A4 4 0 1 0 22 12A4 4 0 1 0 14 12M18 10V14M16 12H20',
  alt_rasp: 'M21 3L4 7L9 10L21 3ZM19 10L4 14L9 17ZM17 17L5 21H11Z',
  grasp: 'M7 21L3 13Q2 9 5 11L8 14V5Q9 2 11 5V11V3Q13 1 14 3V11V5Q17 3 17 6V12V8Q20 6 20 9V15L17 21ZM10 17L14 13M10 13L14 17',
  censerLight: 'M5 13H19Q18 21 12 21Q6 21 5 13ZM7 13L12 7L17 13M12 7V2M3 6L6 8M21 6L18 8',
};

export function AbilitySvgIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: AbilityMeta['icon'];
  className?: string;
}) {
  if (sigils[icon]) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
      strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden="true">
      <path d={sigils[icon]} />
    </svg>;
  }
  switch (icon) {
    case 'hook':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20l9-9" />
          <path d="M13 11l3-6 5 1-3 5-5 0z" />
          <path d="M17 11l1 5-4 1" />
        </svg>
      );
    case 'rot':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M6 7c-2 2-2 8 0 10M18 7c2 2 2 8 0 10M8 4c2-1 6-1 8 0M8 20c2 1 6 1 8 0" />
        </svg>
      );
    case 'spear':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20L19 5" />
          <path d="M14 4l6 0 0 6-3-3-3-3z" />
        </svg>
      );
    case 'aegis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case 'vortex':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 3a9 9 0 0 1 8.5 6M21 12a9 9 0 0 1-6 8.5M12 21a9 9 0 0 1-8.5-6M3 12a9 9 0 0 1 6-8.5" />
        </svg>
      );
    case 'cloak':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
          <path d="M3 3l18 18" />
        </svg>
      );
    case 'orbital':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v14" />
          <path d="M8 6l4-4 4 4" />
          <ellipse cx="12" cy="18" rx="8" ry="3.5" />
        </svg>
      );
    case 'undead':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="6" />
          <path d="M9 15v4h6v-4" />
          <circle cx="10" cy="9" r="1" fill="currentColor" />
          <circle cx="14" cy="9" r="1" fill="currentColor" />
        </svg>
      );
    case 'gun':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10h13l4-2v5l-4-1H9l-2 6H4l1.5-5H3v-3z" />
          <circle cx="19" cy="10" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'dynamite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="10" width="12" height="7" rx="1.5" transform="rotate(-28 10 13.5)" />
          <path d="M15 8c2-2 4-2 5-4" />
          <path d="M19 3l1.5 1.5M20 7h2M17 2v2" />
        </svg>
      );
    case 'bull':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6c0 4 3 6 8 6s8-2 8-6" />
          <path d="M7 11l2 8h6l2-8" />
          <circle cx="10" cy="14" r="1" fill="currentColor" />
          <circle cx="14" cy="14" r="1" fill="currentColor" />
        </svg>
      );
    case 'burst':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h6M14 7l6 5-6 5M9 7l5 5-5 5" />
        </svg>
      );
    case 'dash':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      );
    case 'spin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8c4-3 12-3 16 0" />
          <path d="M6 13c3-2 9-2 12 0" />
          <path d="M9 18c2-1 4-1 6 0" />
          <path d="M12 4v16" opacity="0.45" />
        </svg>
      );
    case 'mortar':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="14" r="6" />
          <path d="M14.5 9.5L19 5" />
          <path d="M17 3h4v4" />
        </svg>
      );
    case 'bite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7l3 4 3-4 2 4 2-4 3 4 3-4" />
          <path d="M4 17l3-4 3 4 2-4 2 4 3-4 3 4" />
        </svg>
      );
    case 'meltdown':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" />
        </svg>
      );
    case 'beam':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h5" />
          <path d="M12 7a5 5 0 0 1 0 10" />
          <path d="M16 4a9 9 0 0 1 0 16" />
        </svg>
      );
    case 'totem':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="12" height="16" rx="3" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case 'drone':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <circle cx="5" cy="7" r="2.2" />
          <circle cx="19" cy="7" r="2.2" />
          <circle cx="12" cy="19" r="2.2" />
          <path d="M7 8.5l3 2M17 8.5l-3 2M12 15v2" />
        </svg>
      );
    case 'censer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h6M10 3v4l-5 8a4 4 0 0 0 3.4 6h7.2a4 4 0 0 0 3.4-6l-5-8V3" />
          <circle cx="10" cy="15" r="1.2" fill="currentColor" />
          <circle cx="14" cy="17" r="1" fill="currentColor" />
          <path d="M7 13h10" opacity="0.6" />
        </svg>
      );
    case 'contagion':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.6 3.6M15.5 15.5l3.6 3.6M19.1 4.9l-3.6 3.6M8.5 15.5l-3.6 3.6" />
          <circle cx="12" cy="3" r="1.3" fill="currentColor" />
          <circle cx="21" cy="12" r="1.3" fill="currentColor" />
          <circle cx="3" cy="12" r="1.3" fill="currentColor" />
        </svg>
      );
    case 'flare':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22M4.8 4.8l2.5 2.5M16.7 16.7l2.5 2.5M19.2 4.8l-2.5 2.5M7.3 16.7l-2.5 2.5" />
        </svg>
      );
    case 'blink':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 17l5-5-5-5" opacity="0.45" />
          <path d="M10 17l5-5-5-5" opacity="0.75" />
          <path d="M16 17l5-5-5-5" />
          <circle cx="19" cy="5" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function UpgradeSvgIcon({
  icon,
  className = 'w-4 h-4',
}: {
  icon: UpgradeNode['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'damage':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 17.5L3 6V3h3l11.5 11.5" />
          <path d="M13 19l6-6M16 16l4 4M19 21l2-2" />
        </svg>
      );
    case 'speed':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'burst':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9 12 2" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" />
        </svg>
      );
    case 'heal':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'solar':
      return <SolarCrystalIcon className={className} />;
    case 'cooldown':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'range':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      );
    case 'special':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3z" />
        </svg>
      );
  }
}
