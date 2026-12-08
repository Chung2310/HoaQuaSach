'use client';
import { useResource } from '@/lib/api';
import { Suspense, useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from '@/components/admin/product-form';
import { ProductsTable } from '@/components/admin/products-table';
import { PlusCircle, ListFilter, ArrowUpDown, Search, ChevronLeft, ChevronRight, Upload, X, Download } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import * as XLSX from 'xlsx';

export default function ManageProductsPage() {
  return <Suspense><ProductSearchResults /></Suspense>;
}

function ProductSearchResults() {
  const query = useSearchParams().get('q') ?? '';
  return <ManageProducts initialQuery={query} />;
}

function normalizeSearch(value: string) {
  return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}

function ManageProducts({ initialQuery }: { initialQuery: string }) {
  const {data: products, loading} = useResource<Product[]>('products', []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortOrder, setSortOrder] = useState('newest');
  
  // Filter states
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const allCategories = Array.from(new Set(products.map(p => p.category).filter(Boolean)));
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [stockStatus, setStockStatus] = useState('all'); // 'all', 'in-stock', 'out-of-stock'

  const { toast } = useToast();

  useEffect(() => {
    setSearchQuery(initialQuery);
    setCurrentPage(1);
  }, [initialQuery]);

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  };
  
  const handleDelete = (product: Product) => {
    router.push(`/admin/products/${product.id}/delete`);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setSelectedProduct(null);
  }

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    const term = normalizeSearch(searchQuery);
    let tempProducts = products.filter(product =>
      normalizeSearch(product.name).includes(term) || normalizeSearch(String(product.sku ?? '')).includes(term)
    );

    // Category filter
    if (selectedCategories.length > 0) {
        tempProducts = tempProducts.filter(p => p.category && selectedCategories.includes(p.category));
    }

    // Stock status filter
    if (stockStatus !== 'all') {
        tempProducts = tempProducts.filter(p => {
            if (stockStatus === 'in-stock') return (p.stock ?? 0) > 0;
            if (stockStatus === 'out-of-stock') return (p.stock ?? 0) <= 0;
            return true;
        });
    }

    return tempProducts;
  }, [products, searchQuery, selectedCategories, stockStatus]);

  const activeFilterCount = selectedCategories.length + (stockStatus !== 'all' ? 1 : 0);

  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];
    switch (sortOrder) {
      case 'name-asc': return result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      case 'name-desc': return result.sort((a, b) => b.name.localeCompare(a.name, 'vi'));
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'stock-desc': return result.sort((a, b) => (b.stock ?? 0) - (a.stock ?? 0));
      case 'stock-asc': return result.sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0));
      default: return result;
    }
  }, [filteredProducts, sortOrder]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setStockStatus('all');
    setCurrentPage(1);
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleStockChange = (status: string) => {
    setStockStatus(status);
    setCurrentPage(1);
  }

  const handleExportToExcel = () => {
      const productsToExport = sortedProducts.map(p => ({
          'Tên sản phẩm': p.name,
          'Giá': p.price,
          'Đơn vị': p.unit,
          'Tồn kho': p.stock,
          'SKU': p.sku,
          'Danh mục': p.category,
          'Mô tả': p.description,
          'URL Hình ảnh': p.imageUrl,
          'Nguồn gốc': p.origin,
      }));
      const worksheet = XLSX.utils.json_to_sheet(productsToExport);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sản phẩm");
      XLSX.writeFile(workbook, "DanhSachSanPham.xlsx");
      toast({ title: 'Xuất thành công!', description: 'Tệp Excel đã được tải về.' });
  }

  // --- PAGINATION LOGIC ---
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);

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
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Sản phẩm</h1>
          <p className="text-muted-foreground">Danh sách các loại hoa quả hiện có tại cửa hàng</p>
        </div>
        <div className="flex items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        Excel
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                         <Link href="/admin/products/import" className="flex items-center cursor-pointer">
                            <Upload className="mr-2 h-4 w-4" />
                           <span>Nhập từ Excel</span>
                         </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleExportToExcel} className="cursor-pointer">
                        <Download className="mr-2 h-4 w-4" />
                        <span>Xuất ra Excel</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline"><ArrowUpDown className="mr-2 h-4 w-4" />Sắp xếp</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortOrder('newest')}>Mặc định</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('name-asc')}>Tên: A đến Z</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('name-desc')}>Tên: Z đến A</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('price-asc')}>Giá: thấp đến cao</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('price-desc')}>Giá: cao đến thấp</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('stock-desc')}>Tồn kho: nhiều nhất</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOrder('stock-asc')}>Tồn kho: ít nhất</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setSelectedProduct(null)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Thêm Sản phẩm
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{selectedProduct ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm mới'}</DialogTitle>
              </DialogHeader>
              <ProductForm product={selectedProduct} onFinished={closeForm} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

       <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
                <SheetTrigger asChild>
                    <Button variant="outline">
                        <ListFilter className="mr-2 h-4 w-4" />
                        Lọc {activeFilterCount > 0 && `(${activeFilterCount})`}
                    </Button>
                </SheetTrigger>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Bộ lọc sản phẩm</SheetTitle>
                    </SheetHeader>
                    <div className="py-4 grid gap-6">
                        <div>
                            <h4 className="font-medium text-sm mb-3">Tình trạng kho</h4>
                            <RadioGroup value={stockStatus} onValueChange={handleStockChange} className="space-y-2">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="all" id="r-all" />
                                    <Label htmlFor="r-all">Tất cả</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="in-stock" id="r-in-stock" />
                                    <Label htmlFor="r-in-stock">Còn hàng</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="out-of-stock" id="r-out-of-stock" />
                                    <Label htmlFor="r-out-of-stock">Hết hàng</Label>
                                </div>
                            </RadioGroup>
                        </div>
                        
                        <div>
                            <h4 className="font-medium text-sm mb-3">Danh mục</h4>
                             <div className="space-y-2">
                                {allCategories.map(category => (
                                    <div key={category} className="flex items-center space-x-2">
                                        <Checkbox 
                                            id={`cat-${category}`} 
                                            checked={selectedCategories.includes(category)}
                                            onCheckedChange={() => handleCategoryChange(category)}
                                        />
                                        <Label htmlFor={`cat-${category}`} className="font-normal">
                                            {category}
                                        </Label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <SheetFooter>
                        <Button variant="outline" onClick={clearFilters}>Xóa bộ lọc</Button>
                        <Button onClick={() => setIsFilterSheetOpen(false)}>Xem kết quả</Button>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Tìm tên hoặc mã sản phẩm..."
            className="pl-10 w-64 bg-card"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset to first page when searching
            }}
          />
        </div>
      </div>
      
        {activeFilterCount > 0 && (
            <div className="mb-4 flex items-center gap-2 text-sm">
                <span className="font-medium">Đang lọc bởi:</span>
                <div className="flex flex-wrap gap-1">
                    {selectedCategories.map(cat => (
                        <Badge key={cat} variant="secondary" className="font-normal rounded-md">
                            {cat}
                            <button onClick={() => handleCategoryChange(cat)} className="ml-1.5 opacity-50 hover:opacity-100"><X className="h-3 w-3"/></button>
                        </Badge>
                    ))}
                    {stockStatus !== 'all' && (
                        <Badge variant="secondary" className="font-normal rounded-md">
                            {stockStatus === 'in-stock' ? 'Còn hàng' : 'Hết hàng'}
                            <button onClick={() => handleStockChange('all')} className="ml-1.5 opacity-50 hover:opacity-100"><X className="h-3 w-3"/></button>
                        </Badge>
                    )}
                </div>
                <Button variant="link" size="sm" onClick={clearFilters} className="text-destructive hover:text-destructive h-auto p-0">
                    Xóa tất cả
                </Button>
            </div>
        )}

      <ProductsTable
        products={currentProducts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      {sortedProducts.length > 0 && (
        <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
            <div>Hiển thị {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedProducts.length)} trong {sortedProducts.length} sản phẩm</div>
            {totalPages > 1 && (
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
            )}
        </div>
      )}
    </div>
  );
}
