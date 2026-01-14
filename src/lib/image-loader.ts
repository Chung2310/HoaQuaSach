// See: https://nextjs.org/docs/app/api-reference/components/image#loaderfile

interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set('w', width.toString());
  if (quality) {
    url.searchParams.set('q', quality.toString());
  }
  return url.href;
}
