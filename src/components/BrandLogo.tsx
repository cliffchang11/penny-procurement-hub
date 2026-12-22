import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const dim = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dim} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hubLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#356C9E" />
          <stop offset="100%" stopColor="#1E3A5F" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#hubLogoGrad)" />
      <rect x="1" y="1" width="38" height="38" rx="10" stroke="#FFFFFF" strokeOpacity="0.18" />

      {/* 俐落圓潤的 P 字首，象徵 Penny & Procurement */}
      <path
        d="M14 29V11.5H21.2C24.7 11.5 27.2 13.7 27.2 17C27.2 20.3 24.7 22.5 21.2 22.5H14"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 右上角星芒亮點，象徵專業知識沉澱與職涯亮點 */}
      <path
        d="M30 8.5L30.8 10.7L33 11.5L30.8 12.3L30 14.5L29.2 12.3L27 11.5L29.2 10.7L30 8.5Z"
        fill="#FDE68A"
      />
    </svg>
  );
};
