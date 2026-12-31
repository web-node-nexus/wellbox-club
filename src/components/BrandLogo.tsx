import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export default function BrandLogo({ size = 44, className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const goldFace = `jbGoldFace-${uid}`;
  const goldInner = `jbGoldInner-${uid}`;
  const jewel = `jbJewel-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={goldFace} x1="8" y1="4" x2="64" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF6C8" />
          <stop offset="38%" stopColor="#F0C75E" />
          <stop offset="72%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#8A6410" />
        </linearGradient>
        <linearGradient id={goldInner} x1="20" y1="16" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE9A3" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <radialGradient id={jewel} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#F8E39A" />
          <stop offset="100%" stopColor="#C9A227" />
        </radialGradient>
      </defs>

      <circle cx="36" cy="36" r="35" fill={`url(#${goldFace})`} />
      <circle cx="36" cy="36" r="31.2" fill="#1A140C" />
      <circle cx="36" cy="36" r="28.6" fill="none" stroke={`url(#${goldInner})`} strokeWidth="1.15" />

      <path
        d="M36 10.8 L38.6 16 L44.2 16.7 L40.1 20.5 L41.3 26 L36 23.2 L30.7 26 L31.9 20.5 L27.8 16.7 L33.4 16 Z"
        fill={`url(#${jewel})`}
      />

      <path
        d="M19.2 33.8 H52.8 L50.1 55.2 H21.9 Z"
        fill="#241C12"
        stroke={`url(#${goldInner})`}
        strokeWidth="1.45"
      />
      <path
        d="M19.2 33.8 L36 24.2 L52.8 33.8"
        fill="#2C2216"
        stroke={`url(#${goldInner})`}
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M36 24.2 V55.2" stroke={`url(#${goldInner})`} strokeWidth="1.15" />
      <path d="M24.2 41 H47.8" stroke="#F0C75E" strokeWidth="0.85" opacity="0.9" />
      <path d="M26.4 36.6 L36 31.2 L45.6 36.6" fill="none" stroke="#F8E39A" strokeWidth="0.7" opacity="0.7" />

      <circle cx="36" cy="44.2" r="3.25" fill={`url(#${jewel})`} />
      <circle cx="34.7" cy="43" r="0.85" fill="#FFFFFF" />
    </svg>
  );
}
