import React from 'react';
import { Skeleton, Loader } from '@/components/ui';

export default function ServicesLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 pb-10 border-b border-[var(--color-border)] max-w-3xl">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-5 w-full" />
        </div>
        <Loader variant="grid" count={4} className="lg:grid-cols-2" />
      </div>
    </div>
  );
}
