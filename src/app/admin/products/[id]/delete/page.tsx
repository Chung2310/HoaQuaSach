'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { getStorage, ref, deleteObject } from 'firebase/storage';
import { useFirestore } from '@/firebase';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

export default function DeleteProductPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const firestore = useFirestore();
  const storage = getStorage();
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!firestore || !id) return;
    const fetchProduct = async () => {
      try {
        const docRef = doc(firestore, 'products', id as string);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        } else {
          toast({ title: 'Lỗi', description: 'Không tìm thấy sản phẩm.', variant: 'destructive' });
          router.push('/admin/products');
        }
      } catch (error) {
         toast({ title: 'Lỗi', description: 'Không thể tải thông tin sản phẩm.', variant: 'destructive' });
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [firestore, id, router, toast]);

  const handleDelete = async () => {
    if (!product || !firestore) return;
    setIsDeleting(true);
    try {
      // Delete document from Firestore
      await deleteDoc(doc(firestore, 'products', product.id));

      // Delete image from Storage only if it's a Firebase Storage URL
      if (product.imageUrl && product.imageUrl.includes('firebasestorage.googleapis.com')) {
        const imageRef = ref(storage, product.imageUrl);
        await deleteObject(imageRef).catch((err) => {
          // It's okay if the object doesn't exist, but log other errors.
          if (err.code !== 'storage/object-not-found') {
            console.warn('Could not delete image from storage:', err);
          }
        });
      }

      toast({ title: 'Thành công', description: `Sản phẩm "${product.name}" đã được xóa.` });
      router.push('/admin/products');
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({ title: 'Lỗi', description: 'Không thể xóa sản phẩm.', variant: 'destructive' });
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-full">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Xác nhận Xóa Sản phẩm</CardTitle>
          <CardDescription>Bạn có chắc chắn muốn xóa vĩnh viễn sản phẩm này không? Hành động này không thể được hoàn tác.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-24 w-24" />
            </div>
          ) : product ? (
            <div className="flex items-center space-x-4">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={80}
                height={80}
                className="rounded-lg object-cover"
              />
              <div>
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <p className="text-sm font-medium">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>
        <CardFooter className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => router.back()} disabled={isDeleting}>
            Hủy
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isDeleting || loading}>
            {isDeleting ? 'Đang xóa...' : 'Xóa vĩnh viễn'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
