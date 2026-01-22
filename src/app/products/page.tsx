'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Product } from '@/lib/types';
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  ShoppingCart,
  X,
  Minus,
  Plus,
} from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { OrderModal } from '@/components/products/order-modal';

const allCategories = [
  'Trái cây nhập khẩu',
  'Trái cây địa phương',
  'Combo quà tặng',
  'Rau củ hữu cơ',
];
const allOrigins = ['Việt Nam', 'Mỹ', 'Hàn Quốc', 'New Zealand', 'Úc'];
const priceRanges = {
  all: 'Tất cả',
  '<100k': 'Dưới 100.000đ',
  '100k-300k': '100.000đ - 300.000đ',
  '300k-500k': '300.000đ - 500.000đ',
  '>500k': 'Trên 500.000đ',
};

const FilterSidebar = ({
  selectedCategories,
  setSelectedCategories,
  selectedPriceRange,
  setSelectedPriceRange,
  selectedOrigins,
  setSelectedOrigins,
}: {
  selectedCategories: string[];
  setSelectedCategories: (cats: string[]) => void;
  selectedPriceRange: string;
  setSelectedPriceRange: (range: string) => void;
  selectedOrigins: string[];
  setSelectedOrigins: (origins: string[]) => void;
}) => {

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(
      selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category]
    );
  };
  
  const handleOriginChange = (origin: string) => {
      setSelectedOrigins(
        selectedOrigins.includes(origin)
          ? selectedOrigins.filter((o) => o !== origin)
          : [...selectedOrigins, origin]
      );
  };


  return (
  <aside className="w-full lg:w-64 lg:shrink-0 space-y-8 lg:pt-2">
    <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Danh mục
      </h3>
      <div className="space-y-3 pl-1">
        {allCategories.map((category) => (
          <Label
            key={category}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Checkbox
              checked={selectedCategories.includes(category)}
              onCheckedChange={() => handleCategoryChange(category)}
              className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20"
            />
            <span className="text-sm font-medium text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">
              {category}
            </span>
          </Label>
        ))}
      </div>
    </div>
    <hr className="border-border-color dark:border-white/10" />
    <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Khoảng giá
      </h3>
      <RadioGroup value={selectedPriceRange} onValueChange={setSelectedPriceRange} className="space-y-3 pl-1">
        {Object.entries(priceRanges).map(([value, label]) => (
           <Label key={value} className="flex items-center gap-3 cursor-pointer group">
             <RadioGroupItem
               value={value}
               className="h-5 w-5 border-gray-300 text-primary focus:ring-primary bg-white dark:bg-white/5 dark:border-white/20"
             />
             <span className="text-sm text-text-main/80 dark:text-white/80 group-hover:text-primary transition-colors">
               {label}
             </span>
           </Label>
        ))}
      </RadioGroup>
    </div>
    <hr className="border-border-color dark:border-white/10" />
    <div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-text-main dark:text-white mb-4">
        Xuất xứ
      </h3>
       <div className="flex flex-wrap gap-2">
        {allOrigins.map((origin) => (
          <div
            key={origin}
            onClick={() => handleOriginChange(origin)}
            className={cn(
                "flex items-center justify-center rounded-lg border p-2 text-center cursor-pointer hover:border-primary transition-colors",
                selectedOrigins.includes(origin) ? "border-primary bg-primary/10" : "border-border-color bg-white dark:bg-white/5 dark:border-white/10"
            )}
          >
            <span className="text-sm font-medium">{origin}</span>
          </div>
        ))}
      </div>
    </div>
  </aside>
)};

const ProductCard = ({ product, onBuyNowClick }: { product: Product, onBuyNowClick: (quantity: number) => void }) => {
  const [quantity, setQuantity] = useState(1);
  
  return (
    <Card
      key={product.id}
      className="group flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-border-color dark:border-white/10 overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300"
    >
      <CardContent className="p-0 flex flex-col flex-1">
        <Link
          href={`/products/${product.id}`}
          className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-white/5"
        >
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
           {product.isNew && (
            <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
              Mới
            </div>
          )}
          {product.discount && (
             <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </div>
          )}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <div className="bg-white text-text-main p-2 rounded-full hover:bg-primary hover:text-white shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              <Search className="h-5 w-5" />
            </div>
          </div>
        </Link>
        <div className="p-4 flex flex-col flex-1">
          {product.origin && (
            <div className="mb-1 text-xs font-medium text-text-sub">
              {product.origin}
            </div>
          )}
          <h3 className="text-base font-bold text-text-main dark:text-white line-clamp-1 mb-2 flex-grow">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-lg font-extrabold text-primary">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
              }).format(product.price)}
            </span>
            {product.unit && <span className="text-sm font-normal text-muted-foreground">/ {product.unit}</span>}
          </div>
          <div className="mt-auto flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Số lượng:</span>
                <div className="flex items-center rounded-lg border">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => Math.max(1, q-1))}><Minus className="h-4 w-4" /></Button>
                    <span className="w-8 text-center font-medium text-sm">{quantity}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => q+1)}><Plus className="h-4 w-4" /></Button>
                </div>
            </div>
            <Button onClick={() => onBuyNowClick(quantity)} className="w-full" variant="default">
                Mua ngay
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const ProductSkeletonCard = () => (
  <Card className="group flex flex-col bg-white dark:bg-white/5 rounded-2xl border border-border-color dark:border-white/10 overflow-hidden">
    <CardContent className="p-0 flex flex-col flex-1">
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-white/5">
        <Skeleton className="w-full h-full" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <Skeleton className="h-4 w-1/4 mb-2" />
        <Skeleton className="h-6 w-3/4 mb-2" />
        <div className="flex items-end gap-2 mb-4">
          <Skeleton className="h-7 w-1/2" />
        </div>
        <Skeleton className="h-10 w-full mt-auto" />
      </div>
    </CardContent>
  </Card>
);

function ProductsPageContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('popular');
  const firestore = useFirestore();
  const searchParams = useSearchParams();

  // Filter state
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  // Order Modal state
  const [orderState, setOrderState] = useState<{product: Product, quantity: number} | null>(null);

  useEffect(() => {
    const queryParam = searchParams.get('q');
    if (queryParam) {
      setSearchQuery(queryParam);
    }
  }, [searchParams]);

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'products'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  useEffect(() => {
    if (!productsQuery) return;

    const unsubscribe = onSnapshot(productsQuery, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate()
      } as Product));
      setProducts(prods);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [productsQuery]);

  const filteredProducts = useMemo(() => {
    let tempProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (selectedCategories.length > 0) {
      tempProducts = tempProducts.filter(p => p.category && selectedCategories.includes(p.category));
    }

    if (selectedOrigins.length > 0) {
        tempProducts = tempProducts.filter(p => p.origin && selectedOrigins.includes(p.origin));
    }
    
    if (selectedPriceRange !== 'all') {
      tempProducts = tempProducts.filter(p => {
        switch (selectedPriceRange) {
          case '<100k': return p.price < 100000;
          case '100k-300k': return p.price >= 100000 && p.price <= 300000;
          case '300k-500k': return p.price > 300000 && p.price <= 500000;
          case '>500k': return p.price > 500000;
          default: return true;
        }
      });
    }
    
    switch (sortOrder) {
        case 'price-asc':
            tempProducts.sort((a,b) => a.price - b.price);
            break;
        case 'price-desc':
            tempProducts.sort((a,b) => b.price - a.price);
            break;
        case 'newest':
            tempProducts.sort((a,b) => (b.createdAt as any) - (a.createdAt as any));
            break;
        default: // 'popular'
            // Add popularity logic if available, otherwise default sort
            break;
    }


    return tempProducts;
  }, [searchQuery, products, selectedCategories, selectedPriceRange, selectedOrigins, sortOrder]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange('all');
    setSelectedOrigins([]);
  }
  
  const handleBuyNow = (product: Product, quantity: number) => {
    setOrderState({ product, quantity });
  };


  const activeFilters = [
      ...selectedCategories,
      ...selectedOrigins,
      ...(selectedPriceRange !== 'all' ? [priceRanges[selectedPriceRange as keyof typeof priceRanges]] : [])
  ];

  return (
    <>
      <div className="relative w-full bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-[#0d1b12] relative min-h-[180px] sm:min-h-[220px] flex items-center">
            <div className="absolute inset-0 z-0">
              <Image
                alt="Fresh assorted fruits background pattern"
                className="w-full h-full object-cover opacity-60"
                src="https://images.unsplash.com/photo-1599130422177-347591c21a44?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                fill
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
            </div>
            <div className="relative z-10 px-8 sm:px-12 max-w-2xl">
              <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-text-main bg-primary rounded-full uppercase">
                Mùa hè sôi động
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-2">
                Hoa quả tươi <br />
                mỗi ngày
              </h1>
              <p className="text-white/80 text-sm sm:text-base mb-6">
                Nhập khẩu trực tiếp, đảm bảo vệ sinh an toàn thực phẩm.
              </p>
            </div>
          </div>
        </div>
      </div>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="hidden lg:block">
            <FilterSidebar 
              selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories}
              selectedPriceRange={selectedPriceRange} setSelectedPriceRange={setSelectedPriceRange}
              selectedOrigins={selectedOrigins} setSelectedOrigins={setSelectedOrigins}
             />
          </div>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pt-2">
              <p className="text-text-main dark:text-white font-medium">
                Hiển thị <span className="font-bold">{filteredProducts.length}</span>{' '}
                trên <span className="font-bold">{products.length}</span> sản phẩm
              </p>
              <div className="flex items-center gap-3">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                         <Button
                          variant="outline"
                          className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white dark:bg-white/10 border border-border-color dark:border-white/10 rounded-lg text-sm font-medium shadow-sm"
                        >
                          <Filter className="h-4 w-4" />
                          Bộ lọc
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-full max-w-sm overflow-y-auto p-6">
                       <FilterSidebar 
                          selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories}
                          selectedPriceRange={selectedPriceRange} setSelectedPriceRange={setSelectedPriceRange}
                          selectedOrigins={selectedOrigins} setSelectedOrigins={setSelectedOrigins}
                       />
                       <Button onClick={() => setIsSheetOpen(false)} className="w-full mt-6">Xem kết quả</Button>
                    </SheetContent>
                </Sheet>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-text-sub hidden sm:inline">
                    Sắp xếp:
                  </span>
                  <Select value={sortOrder} onValueChange={setSortOrder}>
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
            {activeFilters.length > 0 && <div className="flex flex-wrap gap-2 mb-6">
              {activeFilters.map((filter) => (
                  <div key={filter} className="flex items-center gap-1 pl-3 pr-2 py-1 bg-primary/20 text-text-main dark:text-white rounded-full text-xs font-medium">
                    {filter}
                </div>
              ))}
              <button onClick={clearFilters} className="text-xs text-text-sub hover:text-red-500 font-medium ml-2 underline decoration-dashed">
                Xóa tất cả
              </button>
            </div>}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductSkeletonCard key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onBuyNowClick={(quantity) => handleBuyNow(product, quantity)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">
                  Không tìm thấy sản phẩm nào.
                </p>
              </div>
            )}
            <div className="mt-12 flex items-center justify-center gap-2">
              <Button variant="outline" size="icon" className="h-10 w-10">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button className="h-10 w-10" variant="default">
                1
              </Button>
              <Button className="h-10 w-10" variant="outline">
                2
              </Button>
              <Button className="h-10 w-10" variant="outline">
                3
              </Button>
              <span className="flex h-10 w-10 items-center justify-center text-text-sub">
                ...
              </span>
              <Button className="h-10 w-10" variant="outline">
                8
              </Button>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <OrderModal 
        product={orderState?.product ?? null}
        quantity={orderState?.quantity ?? 1}
        isOpen={!!orderState}
        onOpenChange={(open) => !open && setOrderState(null)}
      />
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPageContent />
    </Suspense>
  )
}
