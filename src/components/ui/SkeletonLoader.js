import React from 'react';

const SkeletonLoader = ({ rows = 3, className = '' }) => (
  <div className={`flex flex-col gap-4 ${className}`}>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="premium-card p-5 flex items-start gap-4">
        <div className="skeleton w-10 h-10 rounded-xl flex-shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="skeleton h-3 w-24 rounded-full" />
          <div className="skeleton h-4 w-full rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonLoader;
