'use client';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, doc } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from '@/components/admin/product-form';
import { ProductsTable } from '@/components/admin/products-table';
import { PlusCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Quản lý Sản phẩm</h1>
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
      <ProductsTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
}
