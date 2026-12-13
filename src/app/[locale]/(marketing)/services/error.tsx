'use client';

import React, { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { BrokenState } from '@/components/ui';

export default function ServicesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = useLocale();
  const isOr = locale === 'or';

  useEffect(() => {
    console.error('[ServicesError]', error);
  }, [error]);

  return (
    <div className="min-h-[70svh] bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-16 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <BrokenState
          title={
            isOr
              ? 'ବାହାଘର ପ୍ୟାକେଜ୍ ଲୋଡ୍ ହୋଇପାରିଲା ନାହିଁ'
              : 'Unable to Load Wedding Packages'
          }
          description={
            isOr
              ? 'ଆମ ପ୍ୟାକେଜ୍ ତାଲିକା ଆଣିବାରେ ଅସ୍ଥାୟୀ ତ୍ରୁଟି ହୋଇଛି। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା କଷ୍ଟମ୍ କୋଟେସନ୍ ପାଇଁ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
              : 'We could not load our wedding package collections right now. Try reloading or reach out to our team for an instant custom quote.'
          }
          onRetry={reset}
          retryLabel={isOr ? 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ' : 'Reload Packages'}
          contactHref="/contact"
          contactLabel={isOr ? 'ତାରିଖ ବୁଝନ୍ତୁ' : 'Contact Studio'}
        />
      </div>
    </div>
  );
}
