'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

type Props = Omit<ImageProps, 'src'> & {
  src: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
};

export function ImageWithFallback({
  src, alt, fallbackSrc = '/product-fallback/shop.webp', fallbackAlt = 'Ảnh minh họa', ...props
}: Props) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const fallback = !src || failedUrl === src;
  return (
    <>
      <Image {...props}
        src={fallback ? fallbackSrc : src}
        alt={fallback ? fallbackAlt : alt}
        title={fallback ? fallbackAlt : undefined}
        onError={fallback ? undefined : () => setFailedUrl(src)}
      />
      {fallback && props.fill && (
        <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
          Ảnh minh họa
        </span>
      )}
    </>
  );
}
