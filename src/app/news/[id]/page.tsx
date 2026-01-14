'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore } from '@/firebase';
import type { NewsArticle } from '@/lib/types';

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [relatedNews, setRelatedNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const { id } = use(params);
  const firestore = useFirestore();

  useEffect(() => {
    if (!id || !firestore) return;

    const fetchArticle = async () => {
      setLoading(true);
      const articleRef = doc(firestore, 'news', id);
      const articleSnap = await getDoc(articleRef);

      if (articleSnap.exists()) {
        const articleData = {
          id: articleSnap.id,
          ...articleSnap.data(),
          createdAt: articleSnap.data().createdAt?.toDate(),
        } as NewsArticle;
        setArticle(articleData);

        const relatedQuery = query(
          collection(firestore, 'news'),
          where('__name__', '!=', articleData.id),
          limit(2)
        );
        const relatedSnap = await getDocs(relatedQuery);
        const related = relatedSnap.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
              createdAt: doc.data().createdAt?.toDate(),
            } as NewsArticle)
        );
        setRelatedNews(related);
      } else {
        console.error('No such document!');
      }
      setLoading(false);
    };

    fetchArticle();
  }, [id, firestore]);

  if (loading) {
    return (
      <div className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-10 w-3/4 mx-auto mb-4" />
            <Skeleton className="h-6 w-1/2 mx-auto mb-8" />
            <Skeleton className="w-full h-96 rounded-lg mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto text-center py-20">
        <p>Không tìm thấy bài viết.</p>
        <Button asChild variant="link" className="mt-4">
          <Link href="/news">Quay lại trang tin tức</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-secondary/30 py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
           <div className="mb-8">
            <Button asChild variant="ghost">
                <Link href="/news" className="flex items-center text-muted-foreground">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Trở về trang tin tức
                </Link>
            </Button>
        </div>
          <div className="mb-8">
            <h1 className="text-4xl font-bold font-headline text-center">
              {article.title}
            </h1>
            <div className="flex justify-center items-center gap-6 text-muted-foreground mt-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {article.createdAt ? format(new Date(article.createdAt as any), 'PPP', { locale: vi }) : '...'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
            </div>
          </div>

          <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg mb-8">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div
            className="prose prose-lg max-w-none bg-background p-8 rounded-lg shadow-sm"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {relatedNews.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold font-headline mb-6 text-center">
                Các bài viết khác
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedNews.map((item) => (
                  <Link
                    href={`/news/${item.id}`}
                    key={item.id}
                    className="block group"
                  >
                    <Card className="overflow-hidden h-full transition-shadow duration-300 group-hover:shadow-xl">
                      <CardContent className="p-0">
                        <div className="relative w-full h-48">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
