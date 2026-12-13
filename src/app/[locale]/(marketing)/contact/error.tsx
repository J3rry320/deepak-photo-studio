'use client';

import React, { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { BrokenState } from '@/components/ui';
import { siteConfig } from '@/config/site';

export default function ContactError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = useLocale();
  const isOr = locale === 'or';

  useEffect(() => {
    console.error('[ContactError]', error);
  }, [error]);

  return (
    <div className="min-h-[70svh] bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-16 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-4">
        <BrokenState
          title={
            isOr
              ? 'ଯୋଗାଯୋଗ ଫର୍ମ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ'
              : 'Booking Form Temporarily Unavailable'
          }
          description={
            isOr
              ? `ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ସିଧା ${siteConfig.contact.phone} ରେ କଲ୍ / ହ୍ୱାଟ୍ସଆପ୍ କରନ୍ତୁ।`
              : `Please try reloading the form, or reach our studio directly at ${siteConfig.contact.phone} on phone or WhatsApp.`
          }
          onRetry={reset}
          retryLabel={isOr ? 'ଫର୍ମ ପୁଣି ଖୋଲନ୍ତୁ' : 'Reload Form'}
          contactHref={siteConfig.socials.whatsapp}
          contactLabel={isOr ? 'ହ୍ୱାଟ୍ସଆପ୍‌ରେ କଥା ହୁଅନ୍ତୁ' : 'Chat on WhatsApp'}
        />
      </div>
    </div>
  );
}
