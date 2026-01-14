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
import { ChevronLeft, ChevronRight, Filter, Search } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const allProducts: Product[] = [
  { id: '1', name: 'Táo Envy Mỹ Size Lớn', price: 212500, description: 'Táo Envy tươi ngon từ Mỹ.', category: 'Trái cây nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZWQlMjBlbnZ5JTIwYXBwbGVzfGVufDB8fHx8MTc2ODQwMzg4OXww&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Mỹ' },
  { id: '2', name: 'Nho Mẫu Đơn Premium', price: 1200000, description: 'Nho mẫu đơn không hạt nhập khẩu từ Hàn Quốc.', category: 'Trái cây nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1596399469599-a6e5791c8f49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxncmVlbiUyMHNoaW5lJTIwbXVzY2F0JTIwZ3JhcGVzfGVufDB8fHx8MTc2ODQwMzg4OXww&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Hàn Quốc' },
  { id: '3', name: 'Cam Vàng Navel Úc', price: 120000, description: 'Cam vàng Navel ngọt và mọng nước.', category: 'Trái cây nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1611080541579-5c91a788915e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxuYXZlbCUyMG9yYW5nZXN8ZW58MHx8fHwxNzY4MzU2ODU1fDA&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Úc' },
  { id: '4', name: 'Dâu Tây Đà Lạt Vietgap', price: 350000, description: 'Dâu tây tươi, mọng nước từ Đà Lạt.', category: 'Trái cây địa phương', imageUrl: placeholderImages.find(p => p.id === 'product5')!.imageUrl, origin: 'Việt Nam' },
  { id: '5', name: 'Kiwi Vàng Zespri', price: 180000, description: 'Kiwi vàng Zespri từ New Zealand.', category: 'Trái cây nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1585058225503-4c555541c48c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBraXdpfGVufDB8fHx8MTc2ODQwMzg5MHww&ixlib=rb-4.1.0&q=80&w=1080', origin: 'New Zealand' },
  { id: '6', name: 'Lê Nâu Hàn Quốc', price: 140000, description: 'Lê nâu giòn, ngọt từ Hàn Quốc.', category: 'Trái cây nhập khẩu', imageUrl: 'https://images.unsplash.com/photo-1592657053534-793b84a91901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxrb3JlYW4lMjBwZWFyc3xlbnwwfHx8fDE3NjgzNTY5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Hàn Quốc' },
  { id: '7', name: 'Xoài Cát Chu Cao Lãnh', price: 65000, description: 'Xoài cát chu ngọt lịm, đặc sản Cao Lãnh.', category: 'Trái cây địa phương', imageUrl: 'https://images.unsplash.com/photo-1605645731304-6c337a4e6958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxyipeJTIwbWFuZ29lc3xlbnwwfHx8fDE3NjgzNTY2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Việt Nam' },
  { id: '8', name: 'Dưa Lưới Taki Hữu Cơ', price: 90000, description: 'Dưa lưới Taki canh tác hữu cơ.', category: 'Trái cây địa phương', imageUrl: 'https://images.unsplash.com/photo-1571575373737-02b6a95057a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYW50YWxvdXBlJTIwbWVsb258ZW58MHx8fHwxNzY4NDAzODkwfDA&ixlib=rb-4.1.0&q=80&w=1080', origin: 'Việt Nam' },
];

const categories = ['Tất cả', 'Trái cây nhập khẩu', 'Trái cây địa phương', 'Combo quà tặng', 'Rau củ hữu cơ'];
const origins = ['Việt Nam', 'Mỹ', 'Hàn Quốc', 'New Zealand'];

const FilterSidebar = () => (
  <aside className="hidden lg:block w-64 shrink-0 space-y-8 pt-2">
    <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Danh mục
      </h3>
      <div className="space-y-3 pl-1">
        {categories.map((category) => (
          <Label key={category} className="flex items-center gap-3 cursor-pointer group">
            <Checkbox defaultChecked={category === 'Tất cả'} className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
            <span className="text-sm font-medium text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">{category}</span>
          </Label>
        ))}
      </div>
    </div>
    <hr className="border-border-color dark:border-white/10"/>
    <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Khoảng giá
      </h3>
      <RadioGroup defaultValue="all" className="space-y-3 pl-1">
        <Label className="flex items-center gap-3 cursor-pointer group">
          <RadioGroupItem value="all" className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
          <span className="text-sm font-medium text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">Tất cả</span>
        </Label>
        <Label className="flex items-center gap-3 cursor-pointer group">
          <RadioGroupItem value="<100k" className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
          <span className="text-sm text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">Dưới 100.000đ</span>
        </Label>
        <Label className="flex items-center gap-3 cursor-pointer group">
          <RadioGroupItem value="100k-300k" className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
          <span className="text-sm text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">100.000đ - 300.000đ</span>
        </Label>
        <Label className="flex items-center gap-3 cursor-pointer group">
          <RadioGroupItem value="300k-500k" className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
          <span className="text-sm text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">300.000đ - 500.000đ</span>
        </Label>
        <Label className="flex items-center gap-3 cursor-pointer group">
          <RadioGroupItem value=">500k" className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20" />
          <span className="text-sm text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">Trên 500.000đ</span>
        </Label>
      </RadioGroup>
    </div>
    <hr className="border-border-color dark:border-white/10"/>
     <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Xuất xứ
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {origins.map((origin) => (
          <div key={origin} className="flex items-center justify-center rounded-lg border border-border-color bg-white dark:bg-white/5 dark:border-white/10 p-2 text-center cursor-pointer hover:border-primary transition-colors">
            <span className="text-sm font-medium">{origin}</span>
          </div>
        ))}
      </div>
    </div>
  </aside>
);

const ProductCard = ({ product }: { product: Product }) => (
  <Card key={product.id} className="group flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-border-color dark:border-white/10 overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300">
    <CardContent className="p-0 flex flex-col flex-1">
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-white/5">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <div className="bg-white text-text-main p-2 rounded-full hover:bg-primary hover:text-white shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <Search className="h-5 w-5"/>
            </div>
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        {product.origin && <div className="mb-1 text-xs font-medium text-text-secondary">{product.origin}</div>}
        <h3 className="text-base font-bold text-text-main dark:text-white line-clamp-1 mb-2 flex-grow">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="flex items-end gap-2 mb-4">
          <span className="text-lg font-extrabold text-primary">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</span>
          <span className="text-xs text-text-secondary mb-1">/kg</span>
        </div>
        <Button asChild className="mt-auto w-full" variant="outline">
            <Link href="/contact">Liên hệ mua</Link>
        </Button>
      </div>
    </CardContent>
  </Card>
);


export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <>
      <div className="relative w-full bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl bg-[#0d1b12] relative min-h-[180px] sm:min-h-[220px] flex items-center">
            <div className="absolute inset-0 z-0">
                <Image alt="Fresh assorted fruits background pattern" className="w-full h-full object-cover opacity-60" src="https://images.unsplash.com/photo-1599130422177-347591c21a44?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" fill />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
            </div>
            <div className="relative z-10 px-8 sm:px-12 max-w-2xl">
                <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-text-main bg-primary rounded-full uppercase">Mùa hè sôi động</span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-2">Hoa quả tươi <br/>mỗi ngày</h1>
                <p className="text-white/80 text-sm sm:text-base mb-6">Nhập khẩu trực tiếp, đảm bảo vệ sinh an toàn thực phẩm.</p>
            </div>
            </div>
        </div>
      </div>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <FilterSidebar />
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pt-2">
                <p className="text-text-main dark:text-white font-medium">Hiển thị <span className="font-bold">{filteredProducts.length}</span> trên <span className="font-bold">{allProducts.length}</span> sản phẩm</p>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white dark:bg-white/10 border border-border-color dark:border-white/10 rounded-lg text-sm font-medium shadow-sm">
                        <Filter className="h-4 w-4" />
                        Bộ lọc
                    </Button>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-text-sub hidden sm:inline">Sắp xếp:</span>
                        <Select defaultValue="popular">
                            <SelectTrigger className="w-auto border-none bg-[#e7f3eb] dark:bg-white/10 rounded-lg text-sm font-medium py-2 pl-3 pr-8 focus:ring-0 cursor-pointer">
                                <SelectValue placeholder="Sắp xếp" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="popular">Phổ biến nhất</SelectItem>
                                <SelectItem value="price-asc">Giá tăng dần</SelectItem>
                                <SelectItem value="price-desc">Giá giảm dần</SelectItem>
                                <SelectItem value="newest">Mới nhất</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
             <div className="flex flex-wrap gap-2 mb-6">
                <div className="flex items-center gap-1 pl-3 pr-2 py-1 bg-primary/20 text-text-main dark:text-white rounded-full text-xs font-medium group cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                    Trái cây nhập khẩu
                    <span className="material-symbols-outlined text-[16px] group-hover:text-red-500">close</span>
                </div>
                <div className="flex items-center gap-1 pl-3 pr-2 py-1 bg-primary/20 text-text-main dark:text-white rounded-full text-xs font-medium group cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                    Mỹ
                    <span className="material-symbols-outlined text-[16px] group-hover:text-red-500">close</span>
                </div>
                <button className="text-xs text-text-sub hover:text-red-500 font-medium ml-2 underline decoration-dashed">Xóa tất cả</button>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">Không tìm thấy sản phẩm nào.</p>
              </div>
            )}
             <div className="mt-12 flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" className="h-10 w-10">
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button className="h-10 w-10" variant="default">1</Button>
                <Button className="h-10 w-10" variant="outline">2</Button>
                <Button className="h-10 w-10" variant="outline">3</Button>
                <span className="flex h-10 w-10 items-center justify-center text-text-sub">...</span>
                <Button className="h-10 w-10" variant="outline">8</Button>
                <Button variant="outline" size="icon" className="h-10 w-10">
                    <ChevronRight className="h-5 w-5" />
                </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
