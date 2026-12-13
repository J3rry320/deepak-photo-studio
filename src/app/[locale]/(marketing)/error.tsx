'use client';

import React, { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { BrokenState } from '@/components/ui';

export default function MarketingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = useLocale();
  const isOr = locale === 'or';

  useEffect(() => {
    console.error('[MarketingError]', error);
  }, [error]);

  return (
    <div className="min-h-[70svh] bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-16 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <BrokenState
          title={
            isOr
              ? 'ପୃଷ୍ଠାଟି ଲୋଡ୍ ହେବାରେ ଅସୁବିଧା ହୋଇଛି'
              : 'Something Went Wrong Loading This Page'
          }
          description={
            isOr
              ? 'ସର୍ଭର୍ ସହ ଯୋଗାଯୋଗରେ ଅସ୍ଥାୟୀ ତ୍ରୁଟି ଦେଖାଦେଇଛି। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ସିଧା ଆମ ଷ୍ଟୁଡିଓ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
              : 'We encountered a temporary issue loading this page. Please try refreshing, or reach out directly to our Cuttack studio.'
          }
          onRetry={reset}
          retryLabel={isOr ? 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ' : 'Try Again'}
          contactHref="/contact"
          contactLabel={isOr ? 'ଯୋଗାଯୋଗ କରନ୍ତୁ' : 'Contact Studio'}
        />
      </div>
    </div>
  );
}
