export function BearSVG() {
  return (
    <svg viewBox="0 0 120 130" style={{ width: '100%', display: 'block' }}>
      <ellipse cx="60" cy="85" rx="38" ry="35" fill="#d9a76a" />
      <ellipse cx="60" cy="90" rx="26" ry="22" fill="#f0d4a8" />
      <circle cx="32" cy="38" r="13" fill="#d9a76a" />
      <circle cx="88" cy="38" r="13" fill="#d9a76a" />
      <circle cx="32" cy="38" r="7" fill="#f0d4a8" />
      <circle cx="88" cy="38" r="7" fill="#f0d4a8" />
      <circle cx="60" cy="50" r="28" fill="#d9a76a" />
      <ellipse cx="60" cy="58" rx="16" ry="13" fill="#f0d4a8" />
      <ellipse cx="50" cy="48" rx="2" ry="3" fill="#3d2410" />
      <ellipse cx="70" cy="48" rx="2" ry="3" fill="#3d2410" />
      <ellipse cx="60" cy="56" rx="3" ry="2.2" fill="#3d2410" />
      <path d="M56 60 Q60 63 64 60" stroke="#3d2410" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <circle cx="44" cy="56" r="3" fill="#e8a89a" opacity="0.6" />
      <circle cx="76" cy="56" r="3" fill="#e8a89a" opacity="0.6" />
      <ellipse cx="78" cy="100" rx="10" ry="9" fill="#a06a2c" />
      <ellipse cx="78" cy="94" rx="10" ry="3" fill="#7a4f1f" />
      <path d="M70 96 Q72 105 70 110" stroke="#e8c989" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function PeonyCluster() {
  return (
    <svg viewBox="0 0 100 100" style={{ width: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="pg1" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#fde4e0" />
          <stop offset="60%" stopColor="#e8b4b0" />
          <stop offset="100%" stopColor="#c87a76" />
        </radialGradient>
        <radialGradient id="pg2" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#fff0eb" />
          <stop offset="100%" stopColor="#e8b4b0" />
        </radialGradient>
      </defs>
      <ellipse cx="20" cy="65" rx="14" ry="6" fill="#a8b89a" opacity="0.7" transform="rotate(-30 20 65)" />
      <ellipse cx="78" cy="30" rx="12" ry="5" fill="#a8b89a" opacity="0.7" transform="rotate(40 78 30)" />
      <ellipse cx="65" cy="78" rx="10" ry="4" fill="#a8b89a" opacity="0.6" transform="rotate(20 65 78)" />
      <circle cx="40" cy="40" r="28" fill="url(#pg1)" opacity="0.95" />
      <circle cx="40" cy="40" r="20" fill="url(#pg2)" opacity="0.7" />
      <circle cx="40" cy="40" r="10" fill="#c87a76" opacity="0.4" />
      <ellipse cx="20" cy="30" rx="8" ry="6" fill="#e8b4b0" opacity="0.7" transform="rotate(-20 20 30)" />
      <ellipse cx="60" cy="22" rx="7" ry="5" fill="#f5cfc9" opacity="0.8" transform="rotate(30 60 22)" />
      <ellipse cx="65" cy="55" rx="9" ry="6" fill="#e8b4b0" opacity="0.75" transform="rotate(50 65 55)" />
      <ellipse cx="22" cy="58" rx="7" ry="5" fill="#f5cfc9" opacity="0.7" transform="rotate(-50 22 58)" />
      <circle cx="78" cy="65" r="10" fill="url(#pg1)" opacity="0.85" />
      <circle cx="78" cy="65" r="4" fill="#c87a76" opacity="0.5" />
    </svg>
  );
}
