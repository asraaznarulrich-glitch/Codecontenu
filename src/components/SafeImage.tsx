import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  objectFit?: 'cover' | 'contain';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  objectFit = 'cover',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#EFE9DE] dark:bg-[#25221E] text-[#5A544B] dark:text-[#B3AB9C] px-6 text-center ${containerClassName}`}
      >
        <span className="font-serif italic text-lg">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFE9DE] dark:bg-[#25221E] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      />
    </div>
  );
}
