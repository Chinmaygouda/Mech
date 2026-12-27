import React, { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

export interface SkeletonImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'loading'> {
  aspectRatio?: string;
  priority?: boolean;
  wrapperClassName?: string;
  objectFit?: 'cover' | 'contain';
}

export function SkeletonImage({
  src,
  alt,
  aspectRatio = '16/10',
  priority = false,
  className = '',
  wrapperClassName = '',
  objectFit = 'cover',
  onLoad,
  onError,
  ...rest
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setLoaded(true);
    onLoad?.(e);
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setErrored(true);
    onError?.(e);
  };

  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div
      className={`relative overflow-hidden bg-surface ${wrapperClassName}`}
      style={aspectRatio && aspectRatio !== 'auto' ? { aspectRatio } : undefined}
    >
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0"
        />
      )}

      {errored ? (
        <div
          role="img"
          aria-label={alt || 'Engineering visual'}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-border p-4 text-center text-ink-muted"
        >
          <ImageOff className="h-6 w-6 text-accent" aria-hidden="true" />
          <span className="max-w-[22ch] text-xs font-medium leading-snug">
            {alt || 'Image asset loading'}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={handleLoad}
          onError={handleError}
          className={`h-full w-full ${fitClass} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
          {...rest}
        />
      )}
    </div>
  );
}
