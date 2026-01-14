import Link from 'next/link';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import type { NewsArticle } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

// Mock data, to be replaced with Firebase data
const mockNews: Omit<NewsArticle, 'createdAt'>[] = [
  { id: '1', title: 'Lợi ích tuyệt vời của việc ăn trái cây mỗi ngày', content: '...', imageUrl: placeholderImages.find(p => p.id === 'news1')!.imageUrl, author: 'Bác sĩ Dinh dưỡng' },
  { id: '2', title: 'Mùa nào thức nấy: Khám phá trái cây theo mùa ở Việt Nam', content: '...', imageUrl: placeholderImages.find(p => p.id === 'news2')!.imageUrl, author: 'Chuyên gia Nông nghiệp' },
  { id: '3', title: 'Cách chọn sầu riêng ngon không phải ai cũng biết', content: '...', imageUrl: placeholderImages.find(p => p.id === 'product4')!.imageUrl, author: 'Người bán hàng' },
  { id: '4', title: 'Dâu tây Đà Lạt: Món quà từ thiên nhiên', content: '...', imageUrl: placeholderImages.find(p => p.id === 'product5')!.imageUrl, author: 'Người nông dân' },
];

const newsArticles = mockNews.map(article => ({
    ...article,
    createdAt: new Date()
}));


export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Tin tức & Sự kiện</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Cập nhật những thông tin mới nhất về thế giới trái cây, dinh dưỡng và các mẹo vặt hữu ích.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map((article) => (
          <Card key={article.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-0 flex flex-col flex-grow">
              <div className="relative w-full h-52">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm text-muted-foreground mb-2">
                  {format(article.createdAt, "PPP", { locale: vi })}
                </p>
                <h2 className="text-xl font-bold font-headline flex-grow">{article.title}</h2>
                <Button asChild className="mt-4 w-full" variant="outline">
                  <Link href={`/news/${article.id}`}>Đọc thêm</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
