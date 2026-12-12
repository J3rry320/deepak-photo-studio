import { ImageResponse } from 'next/og';
import { activeTheme } from '@/config/theme';
import { siteConfig } from '@/config/site';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  const { bgPrimary, highlight, accent } = activeTheme.colors;
  const monogram = siteConfig.shortName.charAt(0).toUpperCase();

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
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: `2px solid ${accent}`,
            backgroundColor: bgPrimary,
          }}
        >
          <span
            style={{
              fontSize: 84,
              fontFamily: 'Georgia, serif',
              color: highlight,
              lineHeight: 1,
            }}
          >
            {monogram}
          </span>
          <div
            style={{
              marginTop: 8,
              width: 36,
              height: 2,
              backgroundColor: accent,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
