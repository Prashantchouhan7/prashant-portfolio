import React from 'react';

interface GoogleDriveIconProps {
  className?: string;
  size?: number;
}

export const GoogleDriveIcon: React.FC<GoogleDriveIconProps> = ({
  className = 'w-4 h-4',
  size = 18,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    {/* Left blue quad */}
    <path
      d="M2.5 14.5L7.5 5.8L12.5 14.5L7.5 23.2L2.5 14.5Z"
      fill="#4285F4"
      transform="matrix(0.85 0 0 0.85 2 1)"
    />
    {/* Top green quad */}
    <path
      d="M8.2 4.6L13.2 4.6L22.2 20.2L17.2 20.2L8.2 4.6Z"
      fill="#0F9D58"
      transform="matrix(0.85 0 0 0.85 2 1)"
    />
    {/* Bottom yellow quad */}
    <path
      d="M16.5 20.2L1.8 20.2L6.8 11.5L21.5 11.5L16.5 20.2Z"
      fill="#FFBB00"
      transform="matrix(0.85 0 0 0.85 2 1)"
    />
  </svg>
);
