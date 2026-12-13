import React from 'react';
import { Skeleton } from '@/components/ui';

export default function ContactLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4 pb-10 border-b border-[var(--color-border)] max-w-3xl">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-5 w-full" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Skeleton className="h-36 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
          <div className="lg:col-span-7">
            <Skeleton className="h-[420px] w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
