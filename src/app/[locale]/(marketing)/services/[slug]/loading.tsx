import React from 'react';
import { Skeleton, Loader } from '@/components/ui';

export default function ServiceDetailLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[var(--color-border)]">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-11 w-4/5" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-10 w-48" />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-56 w-full" />
          </div>
        </div>
        <Loader variant="grid" count={3} />
      </div>
    </div>
  );
}
