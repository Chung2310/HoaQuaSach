'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { placeholderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import { Search } from 'lucide-react';

const allProducts: Product[] = [
  { id: '1', name: 'Táo Gala', price: 50000, description: 'Táo Gala tươi ngon từ New Zealand.', category: 'Trái cây nhập khẩu', imageUrl: placeholderImages.find(p => p.id === 'product1')!.imageUrl },
  { id: '2', name: 'Xoài Cát Hòa Lộc', price: 70000, description: 'Xoài cát Hoà Lộc ngọt lịm, đặc sản Việt Nam.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product2')!.imageUrl },
  { id: '3', name: 'Nho Mỹ', price: 120000, description: 'Nho không hạt nhập khẩu từ Mỹ.', category: 'Trái cây nhập khẩu', imageUrl: placeholderImages.find(p => p.id === 'product3')!.imageUrl },
  { id: '4', name: 'Sầu Riêng Ri6', price: 150000, description: 'Sầu riêng Ri6 cơm vàng, hạt lép.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product4')!.imageUrl },
  { id: '5', name: 'Dâu Tây Đà Lạt', price: 90000, description: 'Dâu tây tươi, mọng nước từ Đà Lạt.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product5')!.imageUrl },
  { id: '6', name: 'Cam Sành', price: 40000, description: 'Cam sành Bến Tre, nhiều nước và vitamin C.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product6')!.imageUrl },
];

const categories = ['Tất cả', 'Trái cây nhập khẩu', 'Trái cây địa phương'];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Tất cả sản phẩm</h1>
        <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
          Khám phá bộ sưu tập trái cây tươi ngon và đa dạng của chúng tôi.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Tìm kiếm theo tên sản phẩm..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Lọc theo danh mục" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <CardContent className="p-0 flex flex-col flex-grow">
                <div className="relative w-full h-52">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold font-headline flex-grow">{product.name}</h3>
                  <p className="text-md font-semibold text-primary mt-2">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}/kg
                  </p>
                  <Button asChild className="mt-4 w-full" variant="outline">
                    <Link href={`/products/${product.id}`}>Xem chi tiết</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">Không tìm thấy sản phẩm nào.</p>
        </div>
      )}
    </div>
  );
}
