'use client';
import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { getStorage, deleteObject, ref } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from '@/components/admin/product-form';
import { ProductsTable } from '@/components/admin/products-table';
import { PlusCircle } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function ManageProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const firestore = useFirestore();
  const storage = getStorage();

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

  const handleDelete = async () => {
    if (!productToDelete) return;

    try {
      await deleteDoc(doc(firestore, 'products', productToDelete.id));

      if (productToDelete.imageUrl) {
        const imageRef = ref(storage, productToDelete.imageUrl);
        await deleteObject(imageRef).catch(err => {
            // It's okay if the image doesn't exist, maybe it was already deleted.
            if(err.code !== 'storage/object-not-found') {
                throw err;
            }
        });
      }

      toast({ title: 'Thành công', description: 'Sản phẩm đã được xóa.' });
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({ title: 'Lỗi', description: 'Không thể xóa sản phẩm.', variant: 'destructive' });
    } finally {
        setProductToDelete(null);
    }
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
        onDelete={(product) => setProductToDelete(product)}
        loading={loading}
      />
       <AlertDialog open={!!productToDelete} onOpenChange={() => setProductToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể được hoàn tác. Thao tác này sẽ xóa vĩnh viễn sản phẩm
              "{productToDelete?.name}" và xóa hình ảnh của nó khỏi bộ nhớ.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
