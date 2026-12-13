import React from 'react';
import { Skeleton, Loader } from '@/components/ui';

export default function MarketingLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[var(--color-border)]">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-11 w-40" />
              <Skeleton className="h-11 w-40" />
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Skeleton className="h-60 w-60 rounded-full" />
          </div>
        </div>

        <Loader variant="grid" count={3} />
      </div>
    </div>
  );
}
