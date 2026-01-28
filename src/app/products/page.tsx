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
import { useCart } from '@/lib/cart';
import { placeholderImages } from '@/lib/placeholder-images';

const allCategories = [
  'Combo quà tặng',
  'Trái cây tươi',
  'Rau củ quả',
  'Mỳ, miến, hat, gia vi',
  'Thịt, cá, trứng, hải sản',
  'Sữa, nước, thực phẩm chức năng',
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

const ProductCard = ({ product }: { product: Product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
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
            <Button onClick={() => addToCart(product, quantity)} className="w-full" variant="default">
                Thêm vào giỏ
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
  
  const productsBannerImage = placeholderImages.find(p => p.id === 'products_hero_banner');

  // New pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);

  useEffect(() => {
    const queryParam = searchParams.get('q');
    if (queryParam) {
      setSearchQuery(queryParam);
    }
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories([categoryParam]);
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

  const activeFilters = [
      ...selectedCategories,
      ...selectedOrigins,
      ...(selectedPriceRange !== 'all' ? [priceRanges[selectedPriceRange as keyof typeof priceRanges]] : [])
  ];

  // --- PAGINATION LOGIC ---
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
      if (page >= 1 && page <= totalPages) {
          setCurrentPage(page);
      }
  }

  const getPageNumbers = (): (number | string)[] => {
      if (totalPages <= 1) return [];
      if (totalPages <= 7) {
          return Array.from({ length: totalPages }, (_, i) => i + 1);
      }
      if (currentPage <= 4) {
          return [1, 2, 3, 4, 5, '...', totalPages];
      }
      if (currentPage > totalPages - 4) {
          return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      }
      return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };
  // --- END PAGINATION LOGIC ---


  return (
    <>
      <div className="relative w-full bg-background dark:bg-background-dark">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-[#0d1b12] relative min-h-[180px] sm:min-h-[220px] flex items-center">
            <div className="absolute inset-0 z-0">
               {productsBannerImage && <Image
                alt={productsBannerImage.description}
                className="w-full h-full object-cover opacity-60"
                src={productsBannerImage.imageUrl}
                fill
                data-ai-hint={productsBannerImage.imageHint}
              />}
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
                Hiển thị <span className="font-bold">{filteredProducts.length > 0 ? indexOfFirstItem + 1 : 0}-{Math.min(indexOfLastItem, filteredProducts.length)}</span>{' '}
                trên <span className="font-bold">{filteredProducts.length}</span> sản phẩm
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
                {Array.from({ length: 12 }).map((_, i) => (
                  <ProductSkeletonCard key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex items-center justify-center mt-12">
                      <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}><ChevronLeft className="h-4 w-4" />Trước</Button>
                          <div className="flex items-center gap-1">
                              {getPageNumbers().map((page, index) => 
                                  typeof page === 'number' ? (
                                      <Button
                                          key={index}
                                          variant={currentPage === page ? "default" : "outline"}
                                          size="icon"
                                          className="h-8 w-8"
                                          onClick={() => handlePageChange(page)}
                                      >
                                          {page}
                                      </Button>
                                  ) : (
                                    <span key={index} className="h-8 w-8 flex items-center justify-center">...</span>
                                  )
                              )}
                          </div>
                          <Button variant="outline" size="sm" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Sau<ChevronRight className="h-4 w-4" /></Button>
                      </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">
                  Không tìm thấy sản phẩm nào.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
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
