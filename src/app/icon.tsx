import { ImageResponse } from 'next/og';
import { activeTheme } from '@/config/theme';
import { siteConfig } from '@/config/site';

export const size = {
  width: 512,
  height: 512,
};

export const contentType = 'image/png';

export default function Icon() {
  const { bgPrimary, bgSecondary, highlight, accent } = activeTheme.colors;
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
          padding: 36,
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
            border: `4px solid ${accent}`,
            backgroundColor: bgPrimary,
          }}
        >
          <div
            style={{
              width: 396,
              height: 396,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: `2px solid ${bgSecondary}`,
            }}
          >
            <span
              style={{
                fontSize: 220,
                fontFamily: 'Georgia, serif',
                color: highlight,
                lineHeight: 1,
                fontWeight: 400,
              }}
            >
              {monogram}
            </span>
            <div
              style={{
                marginTop: 18,
                width: 96,
                height: 4,
                backgroundColor: accent,
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
