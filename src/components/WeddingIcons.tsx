import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Audio & Vows Acoustic Fidelity Icon
 */
export function AudioVowsIcon({ className = 'w-5 h-5', size }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
      <line x1="8" x2="16" y1="22" y2="22" />
    </svg>
  );
}

/**
 * Luxury Handcrafted Wedding Album Icon
 */
export function ArchivalAlbumIcon({ className = 'w-5 h-5', size }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M6 6h10" />
      <path d="M6 10h10" />
      <path d="M6 14h6" />
      <path d="M16 2v7l-2-1.5L12 9V2" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

/**
 * 3-Artist Dedicated Team Icon
 */
export function StudioTrioIcon({ className = 'w-5 h-5', size }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="7" r="3" />
      <path d="M6.5 21v-2a5.5 5.5 0 0 1 11 0v2" />
      <circle cx="5" cy="9" r="2" />
      <path d="M2 20v-1a4 4 0 0 1 4-4" />
      <circle cx="19" cy="9" r="2" />
      <path d="M22 20v-1a4 4 0 0 0-4-4" />
    </svg>
  );
}
