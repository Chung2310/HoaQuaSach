'use client';

import type { ImageProps } from 'next/image';
import { ImageWithFallback } from '@/components/image-with-fallback';
import type { Product } from '@/lib/types';

const categoryPhotos: Record<string, string> = {
  'combo quà tặng': 'gift',
  'rau củ quả': 'vegetables',
  'thịt, cá, trứng, hải sản': 'protein',
};

type Props = Omit<ImageProps, 'src' | 'alt'> & {
  product: Pick<Product, 'imageUrl' | 'name' | 'category'>;
};

export function ProductImage({ product, ...props }: Props) {
  const { imageUrl, name, category } = product;
  const photo = categoryPhotos[category?.trim().toLowerCase()] || 'shop';
  const description = `Ảnh minh họa danh mục: ${category || name}`;

  return (
    <ImageWithFallback {...props} src={imageUrl} alt={name}
      fallbackSrc={`/product-fallback/${photo}.webp`} fallbackAlt={description} />
  );
}
