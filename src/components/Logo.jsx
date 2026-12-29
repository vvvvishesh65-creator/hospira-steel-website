import React from 'react';

export function HsaLogo({ size = 46 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Hospira Steel & Alloy Logo"
    >
      <polygon
        points="32,4 57,18 57,46 32,60 7,46 7,18"
        fill="#0d0f54"
        stroke="#dca63c"
        strokeWidth="3.5"
      />
      <polygon
        points="32,12 49,22 49,42 32,52 15,42 15,22"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      <path
        d="M21 22V42M21 32H31M31 22V42"
        stroke="#dca63c"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 24.5C42.5 22.8 39.5 22.4 37.5 23.8C35.7 25.1 35.8 27.9 38.2 29.2L41.8 31.1C44.5 32.5 44.8 36 42.3 37.9C40.1 39.5 36.8 39 35.2 37"
        stroke="#ffffff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
