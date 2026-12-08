'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/cn';

export default function SafePhoto({
  src,
  alt,
  className,
  fallbackClassName,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'bg-[radial-gradient(1200px_600px_at_80%_20%,rgba(132,204,22,0.22),transparent_55%),linear-gradient(115deg,#052e16_0%,#14532d_42%,#365314_100%)]',
          fallbackClassName || className
        )}
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
