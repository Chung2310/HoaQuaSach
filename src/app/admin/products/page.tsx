'use client';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, doc } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from '@/components/admin/product-form';
import { ProductsTable } from '@/components/admin/products-table';
import { PlusCircle, ListFilter, ArrowUpDown, Search, ChevronLeft, ChevronRight, Upload } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function ManageProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const firestore = useFirestore();
  const router = useRouter();

  const { toast } = useToast();

  const productsQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, 'products'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  useEffect(() => {
    if (!productsQuery) return;
    const unsubscribe = onSnapshot(productsQuery, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), createdAt: doc.data().createdAt?.toDate() } as Product));
      setProducts(prods);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [productsQuery]);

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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Quản lý Sản phẩm</h1>
          <p className="text-muted-foreground">Danh sách các loại hoa quả hiện có tại cửa hàng</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/admin/products/import">
              <Upload className="mr-2 h-4 w-4" />
              Nhập hàng loạt
            </Link>
          </Button>
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setSelectedProduct(null)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Thêm Sản phẩm
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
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
          <Button variant="outline"><ListFilter className="mr-2 h-4 w-4" />Lọc</Button>
          <Button variant="outline"><ArrowUpDown className="mr-2 h-4 w-4" />Sắp xếp</Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Tìm tên hoa quả..." className="pl-10 w-64 bg-card" />
        </div>
      </div>

      <ProductsTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      <div className="flex items-center justify-between mt-6 text-sm text-muted-foreground">
        <div>Hiển thị 1-10 trong {products.length} sản phẩm</div>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><ChevronLeft className="h-4 w-4" />Trước</Button>
            <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8 bg-primary/10 text-primary">1</Button>
                <Button variant="outline" size="icon" className="h-8 w-8">2</Button>
                <Button variant="outline" size="icon" className="h-8 w-8">3</Button>
            </div>
            <Button variant="outline" size="sm">Sau<ChevronRight className="h-4 w-4" /></Button>
        </div>
    </div>
    </div>
  );
}
