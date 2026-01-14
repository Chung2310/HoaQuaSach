'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import { Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';

const allProducts: Product[] = [
  { id: '1', name: 'Táo Gala', price: 50000, description: 'Táo Gala tươi ngon từ New Zealand, giòn ngọt và nhiều nước. Thích hợp để ăn trực tiếp hoặc làm salad, nước ép.', category: 'Trái cây nhập khẩu', imageUrl: placeholderImages.find(p => p.id === 'product1')!.imageUrl },
  { id: '2', name: 'Xoài Cát Hòa Lộc', price: 70000, description: 'Xoài cát Hoà Lộc ngọt lịm, đặc sản Việt Nam.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product2')!.imageUrl },
];


export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  
  const product = allProducts.find(p => p.id === params.id) || allProducts[0];
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id);

  const handleAddToCart = () => {
    toast({
      title: 'Đã thêm vào giỏ hàng',
      description: `${quantity}kg ${product.name} đã được thêm vào giỏ hàng của bạn.`,
    });
  };

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
            <Button asChild variant="ghost">
                <Link href="/products" className="flex items-center text-muted-foreground">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Trở về danh sách sản phẩm
                </Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative w-full aspect-square rounded-lg overflow-hidden shadow-lg">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <span className="text-sm font-semibold text-primary">{product.category}</span>
            <h1 className="text-4xl font-bold font-headline mt-2">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mt-4">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}/kg
            </p>
            <p className="text-muted-foreground mt-6 leading-relaxed">{product.description}</p>
            
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center border rounded-md">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button size="lg" className="flex-grow bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Thêm vào giỏ hàng
              </Button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-center mb-10 font-headline">Sản phẩm liên quan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(related => (
                <Card key={related.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="relative w-full h-52">
                      <Image
                        src={related.imageUrl}
                        alt={related.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold font-headline">{related.name}</h3>
                      <p className="text-md font-semibold text-primary mt-2">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(related.price)}/kg
                      </p>
                      <Button asChild className="mt-4 w-full" variant="outline">
                        <Link href={`/products/${related.id}`}>Xem chi tiết</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
