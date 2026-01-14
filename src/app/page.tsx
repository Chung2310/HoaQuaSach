import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

// Mock data, to be replaced with Firebase data
const featuredProducts: Product[] = [
  { id: '1', name: 'Táo Gala', price: 50000, description: 'Táo Gala tươi ngon từ New Zealand.', category: 'Trái cây nhập khẩu', imageUrl: placeholderImages.find(p => p.id === 'product1')!.imageUrl },
  { id: '2', name: 'Xoài Cát Hòa Lộc', price: 70000, description: 'Xoài cát Hoà Lộc ngọt lịm, đặc sản Việt Nam.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product2')!.imageUrl },
  { id: '3', name: 'Nho Mỹ', price: 120000, description: 'Nho không hạt nhập khẩu từ Mỹ.', category: 'Trái cây nhập khẩu', imageUrl: placeholderImages.find(p => p.id === 'product3')!.imageUrl },
  { id: '4', name: 'Sầu Riêng Ri6', price: 150000, description: 'Sầu riêng Ri6 cơm vàng, hạt lép.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product4')!.imageUrl },
  { id: '5', name: 'Dâu Tây Đà Lạt', price: 90000, description: 'Dâu tây tươi, mọng nước từ Đà Lạt.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product5')!.imageUrl },
  { id: '6', name: 'Cam Sành', price: 40000, description: 'Cam sành Bến Tre, nhiều nước và vitamin C.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product6')!.imageUrl },
];

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero1');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg">
            Chào mừng đến với Vườn Trái Cây Việt!
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
            Nơi cung cấp những loại trái cây tươi ngon, an toàn và chất lượng nhất cho gia đình bạn.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/products">
              Khám phá ngay <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 font-headline">Sản phẩm nổi bật</h2>
          <p className="text-center text-muted-foreground mb-10">Những lựa chọn tươi ngon nhất từ vườn của chúng tôi.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="relative w-full h-60">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold font-headline">{product.name}</h3>
                    <p className="text-lg font-semibold text-primary mt-2">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}/kg
                    </p>
                    <p className="text-muted-foreground mt-2 h-10 overflow-hidden">{product.description}</p>
                    <Button asChild className="mt-4 w-full" variant="outline">
                      <Link href={`/products/${product.id}`}>Xem chi tiết</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="secondary">
              <Link href="/products">Xem tất cả sản phẩm</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center">
                    <h3 className="text-2xl font-bold mb-4 font-headline">Khám phá Sản phẩm</h3>
                    <p className="text-muted-foreground mb-4">Duyệt qua bộ sưu tập trái cây tươi ngon của chúng tôi.</p>
                    <Button asChild variant="link" className="text-primary">
                        <Link href="/products">Đi tới Sản phẩm <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </div>
                <div className="flex flex-col items-center">
                    <h3 className="text-2xl font-bold mb-4 font-headline">Về Chúng tôi</h3>
                    <p className="text-muted-foreground mb-4">Tìm hiểu về câu chuyện và sứ mệnh của Vườn Trái Cây Việt.</p>
                     <Button asChild variant="link" className="text-primary">
                        <Link href="/about">Tìm hiểu thêm <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </div>
                <div className="flex flex-col items-center">
                    <h3 className="text-2xl font-bold mb-4 font-headline">Tin tức & Cập nhật</h3>
                    <p className="text-muted-foreground mb-4">Đọc các bài viết mới nhất về dinh dưỡng và mùa vụ trái cây.</p>
                     <Button asChild variant="link" className="text-primary">
                        <Link href="/news">Đọc tin tức <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
