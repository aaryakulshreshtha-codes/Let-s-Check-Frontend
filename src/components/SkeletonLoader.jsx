import React from 'react';

const SkeletonBar = ({ className = '' }) => (
  <div
    className={`rounded-lg bg-[#DBEAFE]/75 dark:bg-[#1E3A5F]/60 animate-pulse ${className}`}
  />
);

export const HistorySkeleton = () => (
  <div className="space-y-3" aria-busy="true" aria-label="Loading history">
    {[1, 2, 3, 4].map((idx) => (
      <div
        key={idx}
        className="macos-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-2.5 flex-1">
          <div className="flex items-center gap-2">
            <SkeletonBar className="h-5 w-16 rounded-md" />
            <SkeletonBar className="h-4 w-24" />
          </div>
          <SkeletonBar className="h-5 w-4/5" />
          <SkeletonBar className="h-3.5 w-48" />
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <SkeletonBar className="h-7 w-28 rounded-lg" />
          <SkeletonBar className="h-8 w-8 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

export const ResultsSkeleton = () => (
  <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-8" aria-busy="true" aria-label="Loading verification report">
    {/* Top Action Bar */}
    <div className="flex items-center justify-between">
      <SkeletonBar className="h-5 w-36" />
      <div className="flex gap-2">
        <SkeletonBar className="h-9 w-28 rounded-xl" />
        <SkeletonBar className="h-9 w-32 rounded-xl" />
      </div>
    </div>

    {/* Verdict Hero Card */}
    <div className="macos-card rounded-3xl p-6 sm:p-10 space-y-6">
      <div className="flex justify-between">
        <SkeletonBar className="h-4 w-36" />
        <SkeletonBar className="h-4 w-44" />
      </div>
      <SkeletonBar className="h-20 w-full rounded-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <SkeletonBar className="h-24 w-full rounded-2xl" />
        <SkeletonBar className="h-24 w-full rounded-2xl" />
      </div>
      <div className="space-y-2 pt-2">
        <SkeletonBar className="h-4 w-40" />
        <SkeletonBar className="h-4 w-full" />
        <SkeletonBar className="h-4 w-5/6" />
      </div>
    </div>

    {/* Consensus & Heatmap Skeleton */}
    <div className="macos-card rounded-3xl p-6 sm:p-10 space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-[#DBEAFE] dark:border-[#1E3A5F]">
        <div className="space-y-2">
          <SkeletonBar className="h-6 w-48 rounded-full" />
          <SkeletonBar className="h-8 w-72" />
        </div>
        <SkeletonBar className="h-12 w-24 rounded-xl" />
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="space-y-2">
            <div className="flex justify-between">
              <SkeletonBar className="h-4 w-40" />
              <SkeletonBar className="h-4 w-24" />
            </div>
            <SkeletonBar className="h-3 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const CheckerResultSkeleton = () => (
  <div className="space-y-3 pt-2" aria-busy="true" aria-label="Loading result preview">
    <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-[#131D33]/70 border border-[#DBEAFE] dark:border-[#1E3A5F] flex items-center gap-4">
      <SkeletonBar className="w-14 h-14 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="flex gap-2">
          <SkeletonBar className="h-4 w-20" />
          <SkeletonBar className="h-4 w-24" />
        </div>
        <SkeletonBar className="h-3.5 w-full" />
        <SkeletonBar className="h-3.5 w-2/3" />
      </div>
    </div>
    <div className="p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] space-y-2">
      <SkeletonBar className="h-3 w-40" />
      <SkeletonBar className="h-2 w-full rounded-full" />
      <SkeletonBar className="h-2 w-5/6 rounded-full" />
    </div>
  </div>
);

