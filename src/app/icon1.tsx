import { ImageResponse } from 'next/og';
import { activeTheme } from '@/config/theme';

export function generateImageMetadata() {
  return [
    {
      id: '32',
      contentType: 'image/png',
      size: { width: 32, height: 32 },
    },
    {
      id: '192',
      contentType: 'image/png',
      size: { width: 192, height: 192 },
    },
    {
      id: '512',
      contentType: 'image/png',
      size: { width: 512, height: 512 },
    },
    {
      id: 'maskable',
      contentType: 'image/png',
      size: { width: 512, height: 512 },
    },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const iconId = String(await id);
  const { bgPrimary, highlight, accent } = activeTheme.colors;

  const size = iconId === '32' ? 32 : iconId === '192' ? 192 : 512;
  const isMaskable = iconId === 'maskable';
  const padding = isMaskable ? Math.round(size * 0.14) : Math.round(size * 0.06);
  const innerSize = size - padding * 2;
  const svgSize = Math.round(innerSize * 0.78);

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
          padding,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: bgPrimary,
            border: `${Math.max(1, Math.round(size * 0.015))}px solid ${accent}`,
            borderRadius: isMaskable ? 0 : Math.round(size * 0.14),
          }}
        >
          <svg
            width={svgSize}
            height={svgSize}
            viewBox="0 0 64 64"
            fill="none"
          >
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
    {
      width: size,
      height: size,
    }
  );
}
