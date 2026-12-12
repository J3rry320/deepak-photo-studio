import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { activeTheme } from '@/config/theme';
import { siteConfig } from '@/config/site';

export const size = {
  width: 1200,
  height: 630,
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawTitle = searchParams.get('title')?.trim() || siteConfig.tagline;
  const rawEyebrow = searchParams.get('eyebrow')?.trim() || siteConfig.shortName;
  const rawSubtitle =
    searchParams.get('subtitle')?.trim() || siteConfig.contact.locationSummary;

  const title = rawTitle.slice(0, 90);
  const eyebrow = rawEyebrow.slice(0, 48).toUpperCase();
  const subtitle = rawSubtitle.slice(0, 110);

  const {
    bgPrimary,
    bgSecondary,
    bgTertiary,
    highlight,
    accent,
    textMuted,
    textFaint,
  } = activeTheme.colors;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: bgPrimary,
          padding: 36,
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Outer architectural border frame */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: `2px solid ${accent}`,
            backgroundColor: bgPrimary,
            padding: '48px 58px',
            position: 'relative',
          }}
        >
          {/* Inner subtle hairline */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              right: 10,
              bottom: 10,
              border: `1px solid ${bgTertiary}`,
              display: 'flex',
            }}
          />

          {/* Top Bar: Brand & Est. Year */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: `1px solid ${bgTertiary}`,
              paddingBottom: 22,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: highlight,
                  color: bgPrimary,
                  fontSize: 18,
                  border: `1px solid ${accent}`,
                }}
              >
                {siteConfig.shortName.charAt(0)}
              </div>
              <span
                style={{
                  fontSize: 18,
                  letterSpacing: '0.2em',
                  color: highlight,
                  fontFamily: 'sans-serif',
                  fontWeight: 600,
                }}
              >
                {siteConfig.name}
              </span>
            </div>

            <span
              style={{
                fontSize: 14,
                letterSpacing: '0.22em',
                color: accent,
                fontFamily: 'sans-serif',
                fontWeight: 600,
              }}
            >
              EST. {siteConfig.foundingYear} • {siteConfig.locations.headquarters.addressLocality.toUpperCase()}
            </span>
          </div>

          {/* Centerpiece Editorial Title */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              paddingTop: 12,
              paddingBottom: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 32,
                  height: 2,
                  backgroundColor: accent,
                }}
              />
              <span
                style={{
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: accent,
                  fontFamily: 'sans-serif',
                  fontWeight: 600,
                }}
              >
                {eyebrow}
              </span>
            </div>

            <div
              style={{
                fontSize: title.length > 52 ? 46 : 56,
                lineHeight: 1.15,
                color: highlight,
                fontWeight: 400,
              }}
            >
              {title}
            </div>

            <div
              style={{
                fontSize: 21,
                lineHeight: 1.45,
                color: textMuted,
                fontFamily: 'sans-serif',
                borderLeft: `3px solid ${accent}`,
                paddingLeft: 18,
                maxWidth: 940,
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Bottom Strip: Location & Canonical Domain */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: bgSecondary,
              borderTop: `1px solid ${bgTertiary}`,
              padding: '16px 24px',
            }}
          >
            <span
              style={{
                fontSize: 15,
                letterSpacing: '0.12em',
                color: textFaint,
                fontFamily: 'sans-serif',
              }}
            >
              {siteConfig.contact.locationSummary}
            </span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: '0.08em',
                color: highlight,
                fontFamily: 'sans-serif',
                fontWeight: 600,
              }}
            >
              {siteConfig.url.replace(/^https?:\/\//, '')}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      },
    }
  );
}
