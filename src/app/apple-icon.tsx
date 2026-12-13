import { ImageResponse } from 'next/og';
import { activeTheme } from '@/config/theme';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  const { bgPrimary, highlight, accent } = activeTheme.colors;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: highlight,
          padding: 14,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `2px solid ${accent}`,
            backgroundColor: bgPrimary,
          }}
        >
          <svg width="118" height="118" viewBox="0 0 64 64" fill="none">
            <rect
              x="6"
              y="6"
              width="52"
              height="52"
              rx="10"
              stroke={accent}
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M32 13L45 26L32 39L19 26L32 13Z"
              stroke={accent}
              strokeWidth="2.2"
            />
            <circle cx="32" cy="26" r="5" fill={highlight} />
            <path
              d="M20 46H44"
              stroke={accent}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="32" cy="52" r="2" fill={highlight} />
          </svg>
        </div>
      </div>
    ),
    { ...size }
  );
}
