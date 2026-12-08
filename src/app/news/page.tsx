'use client';
import { useResource } from '@/lib/api';

import Link from 'next/link';
import { ImageWithFallback } from '@/components/image-with-fallback';
import type { NewsArticle } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export default function NewsPage() {
  const {data: newsArticles, loading} = useResource<NewsArticle[]>('news', []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Tin tức & Sự kiện</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Cập nhật những thông tin mới nhất về thế giới trái cây, dinh dưỡng và
          các mẹo vặt hữu ích.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="flex flex-col overflow-hidden">
              <CardContent className="p-0 flex flex-col flex-grow">
                <Skeleton className="w-full h-52" />
                <div className="p-6 flex flex-col flex-grow">
                  <Skeleton className="h-4 w-2/3 mb-2" />
                  <Skeleton className="h-8 w-full mb-4" />
                  <Skeleton className="h-10 w-full mt-auto" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <Card
              key={article.id}
              className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-0 flex flex-col flex-grow">
                <div className="relative w-full h-52">
                  <ImageWithFallback
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-muted-foreground mb-2">
                    {article.createdAt ? format(new Date(article.createdAt as any), 'PPP', { locale: vi }) : '...'}
                  </p>
                  <h2 className="text-xl font-bold font-headline flex-grow">
                    {article.title}
                  </h2>
                  <Button asChild className="mt-4 w-full" variant="outline">
                    <Link href={`/news/${article.id}`}>Đọc thêm</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
