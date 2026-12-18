import React from 'react';

/**
 * Official Creekwood Pharmaceuticals LLC logo mark & wordmark
 * Recreated in crisp vector form from Creekwood's official FDA label artwork
 * (aspect ratio matching original website_logo.png 2021x371 = 5.45:1)
 */
export const CreekwoodLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 436 80"
    className={className}
    role="img"
    aria-label="Creekwood Pharmaceuticals LLC"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Interlocking Squircle Emblem */}
    <g transform="translate(4, 7)">
      {/* Upper-right solid orange rounded square */}
      <rect x="33" y="2" width="38" height="38" rx="12" fill="#E77721" />
      {/* Lower-left steel-blue squircle ring */}
      <path
        d="M 34 19 H 24 C 14.5 19 8 25.5 8 35 V 48 C 8 57.5 14.5 64 24 64 H 38 C 47.5 64 54 57.5 54 48 V 39"
        fill="none"
        stroke="#236193"
        strokeWidth="9.5"
        strokeLinecap="butt"
      />
      {/* White interlocking arc passing through the orange rounded square */}
      <path
        d="M 34 19 H 38 C 47.5 19 54 25.5 54 35 V 39"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9.5"
        strokeLinecap="butt"
      />
    </g>

    {/* CREEKWOOD Wordmark */}
    <text
      x="88"
      y="54"
      fill="#236193"
      className="cw-logo-wordmark"
      fontSize="41"
      fontWeight="800"
      letterSpacing="2.2"
    >
      CREEKWOOD
    </text>
  </svg>
);

/**
 * Vision Icon (matches original bout-us-page-6-11.png 130x110 slot)
 */
export const VisionIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 130 110"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="65" cy="55" r="46" fill="#EDF4FA" />
    <path
      d="M21 55C30 37 46 28 65 28C84 28 100 37 109 55C100 73 84 82 65 82C46 82 30 73 21 55Z"
      stroke="#236193"
      strokeWidth="4.5"
      strokeLinejoin="round"
      fill="#FFFFFF"
    />
    <circle cx="65" cy="55" r="16" stroke="#236193" strokeWidth="4" fill="#EDF4FA" />
    <circle cx="65" cy="55" r="7" fill="#E77721" />
    <path d="M65 14V21M65 89V96M35 22L40 28M95 22L90 28" stroke="#E77721" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

/**
 * Mission Icon (matches original m.png 112x114 slot)
 */
export const MissionIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 112 114"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="54" cy="59" r="42" fill="#EDF4FA" />
    <circle cx="54" cy="59" r="34" stroke="#236193" strokeWidth="4" fill="#FFFFFF" />
    <circle cx="54" cy="59" r="21" stroke="#236193" strokeWidth="3.5" fill="#EDF4FA" />
    <circle cx="54" cy="59" r="9" fill="#E77721" />
    <path d="M54 59L88 25" stroke="#236193" strokeWidth="4" strokeLinecap="round" />
    <path d="M80 21L92 21L92 33" stroke="#E77721" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Core Values Icons (102x101 slots on About Us page)
 */
export const IntegrityIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 102 101" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="51" cy="50.5" r="44" fill="#EDF4FA" />
    <path
      d="M51 17L77 27V49C77 65.5 65.8 79.4 51 84C36.2 79.4 25 65.5 25 49V27L51 17Z"
      fill="#FFFFFF"
      stroke="#236193"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M39 50.5L47.5 59L64 41.5"
      stroke="#E77721"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RespectIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 102 101" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="51" cy="50.5" r="44" fill="#EDF4FA" />
    <path
      d="M51 77C51 77 23 59.5 23 40.5C23 31.5 30 24.5 38.5 24.5C44.2 24.5 48.8 27.6 51 32C53.2 27.6 57.8 24.5 63.5 24.5C72 24.5 79 31.5 79 40.5C79 59.5 51 77 51 77Z"
      fill="#FFFFFF"
      stroke="#236193"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M51 40V60M41 50H61"
      stroke="#E77721"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const InnovationIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 102 101" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="51" cy="50.5" r="44" fill="#EDF4FA" />
    <path
      d="M51 20C38.8 20 29 29.6 29 41.5C29 49.5 33.4 56.5 40 60.2V69H62V60.2C68.6 56.5 73 49.5 73 41.5C73 29.6 63.2 20 51 20Z"
      fill="#FFFFFF"
      stroke="#236193"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M42 75H60M45 81H57" stroke="#236193" strokeWidth="4" strokeLinecap="round" />
    <path d="M51 33V48M43.5 40.5H58.5" stroke="#E77721" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const CustomerCentricityIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 102 101" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="51" cy="50.5" r="44" fill="#EDF4FA" />
    <circle cx="51" cy="39" r="12" fill="#FFFFFF" stroke="#236193" strokeWidth="4" />
    <path
      d="M28 76C28 63.8 38.3 55 51 55C63.7 55 74 63.8 74 76"
      fill="#FFFFFF"
      stroke="#236193"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <circle cx="74" cy="31" r="7" fill="#E77721" />
    <circle cx="28" cy="31" r="5" fill="#E77721" fillOpacity="0.65" />
  </svg>
);

export const CollaborationIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 102 101" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="51" cy="50.5" r="44" fill="#EDF4FA" />
    <circle cx="36" cy="37" r="9" fill="#FFFFFF" stroke="#236193" strokeWidth="3.8" />
    <circle cx="66" cy="37" r="9" fill="#FFFFFF" stroke="#236193" strokeWidth="3.8" />
    <circle cx="51" cy="31" r="10" fill="#FFFFFF" stroke="#E77721" strokeWidth="3.8" />
    <path
      d="M21 71C21 61.6 27.7 55 36 55C40.5 55 44.5 56.9 47.2 60M81 71C81 61.6 74.3 55 66 55C61.5 55 57.5 56.9 54.8 60"
      stroke="#236193"
      strokeWidth="3.8"
      strokeLinecap="round"
    />
    <path
      d="M34 74C34 63.5 41.6 56 51 56C60.4 56 68 63.5 68 74"
      fill="#FFFFFF"
      stroke="#236193"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);
