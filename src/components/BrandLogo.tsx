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
      <rect width="40" height="40" rx="10" fill="#2B5B84" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="8.5" stroke="#7DD3FC" strokeOpacity="0.28" />
      {/* 採購連結與 P 字首融合幾何標誌 */}
      <path
        d="M13 29V11H21.5C25.09 11 27.5 13.15 27.5 16.5C27.5 19.85 25.09 22 21.5 22H16.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="27" r="3" fill="#F8F7F4" />
      <path
        d="M18.5 22L24.5 25.8"
        stroke="#93C5FD"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
};
